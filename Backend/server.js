  require('dotenv').config();
  const express = require('express');
  const mongoose = require('mongoose');
  const cors = require('cors');
  const bodyParser = require('body-parser');

  const authRoutes = require('./routes/auth');
  const analyticsRoutes = require('./routes/analytics');

  const app = express();

  // Middleware
  app.use(cors());
  app.use(bodyParser.json());

  // Database Connection
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

  // Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/analytics', analyticsRoutes);

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));