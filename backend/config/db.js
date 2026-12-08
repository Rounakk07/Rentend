const mongoose = require('mongoose');

let mongoMemoryServer = null;

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (mongoUri) {
      console.log(`Connecting to MongoDB at provided URI...`);
      await mongoose.connect(mongoUri);
      console.log('MongoDB Connected Successfully to remote/custom instance');
      return;
    }

    if (process.env.NODE_ENV === 'production') {
      throw new Error('FATAL: MONGO_URI environment variable is required in production.');
    }

    // Try connecting to default local MongoDB instance first
    try {
      console.log('Attempting to connect to local MongoDB (mongodb://127.0.0.1:27017/rentease)...');
      await mongoose.connect('mongodb://127.0.0.1:27017/rentease', {
        serverSelectionTimeoutMS: 2000
      });
      console.log('Connected to local MongoDB service successfully');
      return;
    } catch (localErr) {
      console.log('Local MongoDB not found, initializing embedded MongoMemoryServer for instant zero-config setup...');
    }

    // Fallback: Start embedded MongoMemoryServer
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongoMemoryServer = await MongoMemoryServer.create();
    const uri = mongoMemoryServer.getUri();
    await mongoose.connect(uri);
    console.log(`MongoDB Connected successfully via embedded MongoMemoryServer: ${uri}`);
  } catch (error) {
    console.error('Database Connection Error:', error.message);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongoMemoryServer) {
    await mongoMemoryServer.stop();
  }
};

module.exports = { connectDB, disconnectDB };
