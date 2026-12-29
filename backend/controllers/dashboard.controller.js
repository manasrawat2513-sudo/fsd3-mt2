const Item = require('../models/Item');

const getDashboard = async (req, res) => {
  const [total, lost, found, open, returned] = await Promise.all([
    Item.countDocuments(),
    Item.countDocuments({ reportType: 'Lost' }),
    Item.countDocuments({ reportType: 'Found' }),
    Item.countDocuments({ status: 'Open' }),
    Item.countDocuments({ status: 'Returned' }),
  ]);
  res.json({ total, lost, found, open, returned });
};

module.exports = { getDashboard };
