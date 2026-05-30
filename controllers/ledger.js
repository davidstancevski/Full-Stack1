const mockDataStore = require('../utils/mockData');

exports.getLedger = async (req, res) => {
  const ledgerEntries = mockDataStore.ledger.findByUserId(req.user.id);

  res.status(200).json({
    success: true,
    data: ledgerEntries,
  });
};