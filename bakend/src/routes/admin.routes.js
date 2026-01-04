const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/admin.controller');

// Admin Auth Routes
router.post('/login', AdminController.login);
router.post('/create-first-admin', AdminController.createAdmin);

module.exports = router;
