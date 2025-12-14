// src/controllers/api/itemController.js
const prisma = require('../../utils/prismaClient');

// Create (with Image Upload)
const createItem = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    // req.user comes from the auth middleware
    const userId = req.user.id; 
    const image = req.file ? req.file.path : null;

    const newItem = await prisma.item.create({
      data: {
        name,
        description,
        image,
        userId: parseInt(userId)
      }
    });

    res.status(201).json({ message: 'Item created', data: newItem });
  } catch (error) {
    next(error);
  }
};

// Read All
const getAllItems = async (req, res, next) => {
  try {
    const items = await prisma.item.findMany({
      include: { user: { select: { name: true, email: true } } }
    });
    res.status(200).json({ data: items });
  } catch (error) {
    next(error);
  }
};

// Read Single
const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await prisma.item.findUnique({
      where: { id: parseInt(id) },
      include: { user: { select: { name: true } } }
    });

    if (!item) return res.status(404).json({ message: 'Item not found' });

    res.status(200).json({ data: item });
  } catch (error) {
    next(error);
  }
};

// Update
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const image = req.file ? req.file.path : undefined;

    // Check ownership
    const existingItem = await prisma.item.findUnique({ where: { id: parseInt(id) } });
    
    if (!existingItem) return res.status(404).json({ message: 'Item not found' });
    
    // Ensure the user updating the item is the one who created it
    if (existingItem.userId !== req.user.id) {
        return res.status(403).json({ message: 'Unauthorized' });
    }

    const updatedItem = await prisma.item.update({
      where: { id: parseInt(id) },
      data: {
        name,
        description,
        ...(image && { image }) // Only update image if a new one is provided
      }
    });

    res.status(200).json({ message: 'Item updated', data: updatedItem });
  } catch (error) {
    next(error);
  }
};

// Delete
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    const existingItem = await prisma.item.findUnique({ where: { id: parseInt(id) } });
    if (!existingItem) return res.status(404).json({ message: 'Item not found' });
    
    if (existingItem.userId !== req.user.id) {
        return res.status(403).json({ message: 'Unauthorized' });
    }

    await prisma.item.delete({ where: { id: parseInt(id) } });

    res.status(200).json({ message: 'Item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createItem, getAllItems, getItemById, updateItem, deleteItem };