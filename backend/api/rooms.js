const express = require('express');
const Room = require('../models/Room');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const rooms = await Room.find({ active: true }).sort({ name: 1 });
    return res.json(rooms);
  } catch (error) { return res.status(500).json({ message: 'ไม่สามารถดึงข้อมูลห้องได้', error: error.message }); }
});

module.exports = router;
