const express = require('express');
const router = express.Router();
const itemController = require('../../controllers/api/itemController');
const authenticateToken = require('../../middlewares/auth');
const upload = require('../../middlewares/upload');

// Public Routes
router.get('/', itemController.getAllItems);
router.get('/:id', itemController.getItemById);

// Protected Routes (Require Login)
router.post('/', authenticateToken, upload.single('image'), itemController.createItem);
router.put('/:id', authenticateToken, upload.single('image'), itemController.updateItem);
router.delete('/:id', authenticateToken, itemController.deleteItem);

module.exports = router;