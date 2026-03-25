const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/user_journey');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.error('⚠️  TIP: If using Atlas, make sure your IP is whitelisted at https://cloud.mongodb.com');
    console.error('⚠️  The server will continue running but database features will not work.');
    // Don't crash the server, let it stay up
  }
};

module.exports = connectDB;
