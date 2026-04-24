import mongoose from "mongoose";

const connectionCandidates = [
  { name: "MONGODB_URI", uri: process.env.MONGODB_URI },
  { name: "MONGODB_URI_ALT", uri: process.env.MONGODB_URI_ALT },
].filter((item) => Boolean(item.uri));

let cached = globalThis.mongoose22301461;
if (!cached) {
  cached = globalThis.mongoose22301461 = { conn: null, promise: null };
}

async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = (async () => {
      const errors = [];

      for (const candidate of connectionCandidates) {
        try {
          return await mongoose.connect(candidate.uri, {
            serverSelectionTimeoutMS: 8000,
            connectTimeoutMS: 8000,
          });
        } catch (error) {
          errors.push(`${candidate.name}: ${error.message}`);
          try {
            await mongoose.disconnect();
          } catch {}
        }
      }

      throw new Error(
        errors.length
          ? errors.join(" | ")
          : "No MongoDB connection candidates were configured."
      );
    })();
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw new Error(`MongoDB connection failed: ${error.message}`);
  }

  return cached.conn;
}

export default connectToDatabase;
