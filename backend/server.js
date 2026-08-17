const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Room = require('./models/Room');
const authRoutes = require('./api/auth');
const roomRoutes = require('./api/rooms');
const bookingRoutes = require('./api/bookings');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Library Booking API is running' }));
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);

app.use((req, res) => res.status(404).json({ message: 'ไม่พบ API ที่ร้องขอ' }));

async function seedRooms() {
  const count = await Room.countDocuments();
  if (count) return;
  await Room.insertMany([
    { name: 'ห้องเงียบสงบ A', type: 'ห้องอ่านหนังสือ', capacity: 4, description: 'พื้นที่อ่านหนังสือเงียบสงบ' },
    { name: 'ห้องประชุม B', type: 'ห้องประชุมกลุ่ม', capacity: 10, description: 'เหมาะสำหรับประชุมและทำงานกลุ่ม' },
    { name: 'Creative Corner', type: 'พื้นที่สร้างสรรค์', capacity: 6, description: 'พื้นที่สำหรับระดมความคิด' },
    { name: 'ห้องศึกษากลุ่ม C', type: 'ห้องทำงานร่วมกัน', capacity: 8, description: 'พื้นที่ทำงานร่วมกัน' },
    { name: 'Digital Lab', type: 'ห้องคอมพิวเตอร์', capacity: 12, description: 'ห้องคอมพิวเตอร์สำหรับค้นคว้า' },
    { name: 'ห้องเงียบสงบ D', type: 'ห้องอ่านหนังสือ', capacity: 2, description: 'ห้องส่วนตัวสำหรับอ่านหนังสือ' }
  ]);
  console.log('Sample rooms created');
}

const PORT = process.env.PORT || 5000;
connectDB().then(async () => {
  await seedRooms();
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}).catch(error => {
  console.error(error.message);
  process.exit(1);
});
