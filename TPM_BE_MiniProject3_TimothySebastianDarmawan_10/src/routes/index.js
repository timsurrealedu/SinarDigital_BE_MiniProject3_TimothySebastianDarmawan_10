const express = require('express');
const router = express.Router();
const authRoutes = require('./auth/authRoutes');
const itemRoutes = require('./api/itemRoutes'); // We will create this next

// Route Grouping [cite: 26]
router.use('/api/auth', authRoutes);
router.use('/api/items', itemRoutes); 

module.exports = router;