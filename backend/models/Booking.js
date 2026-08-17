const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  people: { type: Number, required: true, min: 1 },
  purpose: { type: String, required: true, trim: true },
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' }
}, { timestamps: true });

bookingSchema.index({ room: 1, date: 1, time: 1, status: 1 });
module.exports = mongoose.model('Booking', bookingSchema);
