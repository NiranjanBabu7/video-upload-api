const Video = require('../models/Video');

/**
 * Create a new video record
 */
exports.createVideo = async (req, res, next) => {
  try {
    const { title, description, url, duration, tags } = req.body;
    const video = new Video({
      title,
      description,
      url,
      duration,
      tags
    });

    const saved = await video.save();
    return res.status(201).json({ success: true, data: saved });
  } catch (err) {
    // Mongoose validation errors
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ success: false, errors });
    }
    next(err);
  }
};

/**
 * Get all videos (with optional query: tag, limit, skip, q for title search)
 */
exports.getVideos = async (req, res, next) => {
  try {
    const { tag, q, limit = 50, skip = 0 } = req.query;
    const filter = {};

    if (tag) filter.tags = tag;
    if (q) filter.title = { $regex: q, $options: 'i' };

    const videos = await Video.find(filter)
      .sort({ uploadedAt: -1 })
      .skip(parseInt(skip))
      .limit(Math.min(100, parseInt(limit)));

    return res.json({ success: true, count: videos.length, data: videos });
  } catch (err) {
    next(err);
  }
};

/**
 * Get single video by id
 */
exports.getVideoById = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ success: false, message: 'Video not found' });
    return res.json({ success: true, data: video });
  } catch (err) {
    next(err);
  }
};

/**
 * Update a video by id
 */
exports.updateVideo = async (req, res, next) => {
  try {
    const updates = req.body;
    const opts = { new: true, runValidators: true };
    const updated = await Video.findByIdAndUpdate(req.params.id, updates, opts);
    if (!updated) return res.status(404).json({ success: false, message: 'Video not found' });
    return res.json({ success: true, data: updated });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ success: false, errors });
    }
    next(err);
  }
};

/**
 * Delete a video by id
 */
exports.deleteVideo = async (req, res, next) => {
  try {
    const rem = await Video.findByIdAndDelete(req.params.id);
    if (!rem) return res.status(404).json({ success: false, message: 'Video not found' });
    return res.json({ success: true, message: 'Video deleted' });
  } catch (err) {
    next(err);
  }
};
