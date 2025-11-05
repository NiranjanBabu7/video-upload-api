exports.notFound = (req, res, next) => {
  res.status(404).json({ success: false, message: 'Not Found' });
};

exports.errorHandler = (err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
};
