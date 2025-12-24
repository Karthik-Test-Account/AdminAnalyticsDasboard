const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true }); // This adds createdAt and updatedAt fields automatically

module.exports = mongoose.model('User', UserSchema);