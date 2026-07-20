const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/tododb';

  try {
    await mongoose.connect(uri);
    console.log(`[db] MongoDB connected -> ${uri}`);
  } catch (err) {
    console.error('[db] MongoDB connection error:', err.message);
    // Exit so container orchestrators (Docker/K8s) can restart the process
    process.exit(1);
  }
};

module.exports = connectDB;
