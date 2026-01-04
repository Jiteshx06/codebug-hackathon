const express = require('express');
const router = express.Router();
const websiteDataRoutes = require('./websiteData.routes');
const teamRoutes = require('./team.routes');
const adminRoutes = require('./admin.routes');

// Mount routes
router.use('/website-data', websiteDataRoutes);
router.use('/team', teamRoutes);
router.use('/admin', adminRoutes);

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'API is running',
    timestamp: new Date()
  });
});

module.exports = router;
