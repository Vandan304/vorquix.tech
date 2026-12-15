import mongoose from 'mongoose';

const PLACEHOLDER_TOKENS = ['<username>', '<password>', '<cluster-url>'];

export function isPlaceholderUri(uri = '') {
  return PLACEHOLDER_TOKENS.some((token) => uri.includes(token));
}

export function getDbStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri || isPlaceholderUri(uri)) {
    console.warn(
      '[DB] MONGODB_URI is not configured with a live Atlas connection string in backend/.env. ' +
        'Server will run, but /api/contact will return 503 until a valid MONGODB_URI is set.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 6000,
    });
    console.log(`[DB] MongoDB Atlas connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`[DB] MongoDB connection error: ${error.message}`);
    return false;
  }
}
