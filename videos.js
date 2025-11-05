const express = require('express');
const { body, param, validationResult } = require('express-validator');
const router = express.Router();
const videosController = require('../controllers/videosController');

// validation helper
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const mapped = errors.array().map(e => `${e.param}: ${e.msg}`);
    return res.status(400).json({ success: false, errors: mapped });
  }
  next();
};

/**
 * POST /api/videos
 * Create a new video metadata record
 */
router.post(
  '/',
  [
    body('title').exists().withMessage('title is required').isString().trim().isLength({ min: 2 }),
    body('url').exists().withMessage('url is required').isURL({ require_tld: false, protocols: ['http', 'https'] }),
    body('description').optional().isString(),
    body('duration').optional().isNumeric().toFloat().custom(v => v >= 0),
    body('tags').optional().isArray().withMessage('tags must be an array of strings')
  ],
  handleValidation,
  videosController.createVideo
);

/**
 * GET /api/videos
 * Query params: tag, q (title search), limit, skip
 */
router.get('/', videosController.getVideos);

/**
 * GET /api/videos/:id
 */
router.get(
  '/:id',
  [ param('id').isMongoId().withMessage('Invalid video id') ],
  handleValidation,
  videosController.getVideoById
);

/**
 * PUT /api/videos/:id
 */
router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid video id'),
    body('title').optional().isString().trim().isLength({ min: 2 }),
    body('url').optional().isURL({ require_tld: false, protocols: ['http', 'https'] }),
    body('description').optional().isString(),
    body('duration').optional().isNumeric().toFloat().custom(v => v >= 0),
    body('tags').optional().isArray()
  ],
  handleValidation,
  videosController.updateVideo
);

/**
 * DELETE /api/videos/:id
 */
router.delete(
  '/:id',
  [ param('id').isMongoId().withMessage('Invalid video id') ],
  handleValidation,
  videosController.deleteVideo
);

module.exports = router;
