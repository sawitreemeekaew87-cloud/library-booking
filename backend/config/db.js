const mongoose = require('mongoose');

async function connectDB() {
  if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('<username>')) {
    throw new Error('กรุณากำหนด MONGODB_URI จริงในไฟล์ .env ก่อนเริ่มเซิร์ฟเวอร์');
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
}

module.exports = connectDB;
