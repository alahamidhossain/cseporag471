const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

async function test() {
  const uri = process.env.MONGODB_URI;
  console.log('Testing connection to:', uri.split('@')[1]); // Hide credentials
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('SUCCESS: Connected to MongoDB');
    process.exit(0);
  } catch (err) {
    console.error('ERROR: Failed to connect:', err.message);
    process.exit(1);
  }
}

test();
