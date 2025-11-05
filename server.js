const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');

const videosRouter = require('./routes/videos');
const { errorHandler, notFound } = require('./utils/errorHandler');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/video_db';

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json()); // parse JSON bodies
app.use(morgan('dev'));

// Routes
app.get('/', (req, res) => res.send('Video Upload API is running.'));
app.use('/api/videos', videosRouter);

// Not found + error handler
app.use(notFound);
app.use(errorHandler);

// Connect to MongoDB and start server
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });

module.exports = app;
