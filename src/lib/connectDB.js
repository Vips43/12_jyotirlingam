import mongoose from "mongoose";
import { ApiError } from "./errorHandler";

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) throw new ApiError(404, "no mongo url found");
let cached = global.mongoose;

if (!cached) cached = global.mongoose = { conn: null, promise: null };

async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    const opts = { bufferCommands: false };
    cached.promise = mongoose
      .connect(MONGO_URI, opts)
      .then((mongooseInstance) => {
        console.log("mongoose connected:", mongooseInstance.connection.host);
        return mongooseInstance;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    console.error("Mongodb connection error", error);
    throw error;
  }

  return cached.conn;
}

export default connectDB;
