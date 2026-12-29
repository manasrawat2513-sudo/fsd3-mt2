const Item = require('../models/Item');

const createItem = async (req, res) => {
  const item = await Item.create({ ...req.body, status: 'Open' });
  res.status(201).json(item);
};

const getItems = async (req, res) => {
  const items = await Item.find().sort({ createdAt: -1 });
  res.json(items);
};

const getItemById = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Item report not found' });
  res.json(item);
};

const updateItem = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Item report not found' });

  const allowedUpdates = [
    'itemName', 'description', 'reportType', 'category', 'location',
    'reportDate', 'studentName', 'rollNumber', 'contactEmail', 'status',
  ];
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) item[field] = req.body[field];
  });
  await item.save();
  res.json(item);
};

const deleteItem = async (req, res) => {
  const item = await Item.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Item report not found' });
  res.status(204).send();
};

module.exports = { createItem, getItems, getItemById, updateItem, deleteItem };
