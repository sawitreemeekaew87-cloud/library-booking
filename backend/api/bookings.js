const express = require('express');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const protect = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('room', 'name type capacity').sort({ date: 1, time: 1 });
    return res.json(bookings);
  } catch (error) { return res.status(500).json({ message: 'ไม่สามารถดึงรายการจองได้', error: error.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { roomId, date, time, people, purpose } = req.body;
    const room = await Room.findById(roomId);
    if (!room || !room.active) return res.status(404).json({ message: 'ไม่พบห้องที่เลือก' });
    if (!date || !time || !people || !purpose) return res.status(400).json({ message: 'กรุณากรอกรายละเอียดการจองให้ครบ' });
    if (Number(people) > room.capacity) return res.status(400).json({ message: `ห้องนี้รองรับได้ไม่เกิน ${room.capacity} คน` });
    const exists = await Booking.exists({ room: roomId, date, time, status: 'confirmed' });
    if (exists) return res.status(409).json({ message: 'ช่วงเวลานี้ถูกจองแล้ว' });
    const booking = await Booking.create({ user: req.user.id, room: roomId, date, time, people, purpose });
    await booking.populate('room', 'name type capacity');
    return res.status(201).json(booking);
  } catch (error) { return res.status(500).json({ message: 'ไม่สามารถสร้างรายการจองได้', error: error.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findOneAndUpdate({ _id: req.params.id, user: req.user.id, status: 'confirmed' }, { status: 'cancelled' }, { new: true });
    if (!booking) return res.status(404).json({ message: 'ไม่พบรายการจอง' });
    return res.json({ message: 'ยกเลิกรายการจองแล้ว', booking });
  } catch (error) { return res.status(500).json({ message: 'ไม่สามารถยกเลิกรายการจองได้', error: error.message }); }
});

module.exports = router;
