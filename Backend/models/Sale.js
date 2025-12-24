const mongoose = require('mongoose');

const SaleSchema = new mongoose.Schema({
  amount: Number,
  date: { type: Date, default: Date.now },
  category: String
});

module.exports = mongoose.model('Sale', SaleSchema);