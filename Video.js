const mongoose = require('mongoose');
const validator = require('validator');

const VideoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Video title is required'],
    trim: true,
    minlength: [2, 'Title must be at least 2 characters']
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  url: {
    type: String,
    required: [true, 'Video url is required'],
    validate: {
      validator: (v) => validator.isURL(v, { require_protocol: true }),
      message: 'Invalid URL. Include protocol (http:// or https://)'
    }
  },
  duration: {
    type: Number,
    min: [0, 'Duration cannot be negative'],
    default: 0 // duration in seconds
  },
  tags: {
    type: [String],
    default: []
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
}, {
  versionKey: false
});

module.exports = mongoose.model('Video', VideoSchema);
