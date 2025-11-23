import mongoose from "mongoose";
import { MONGODB_URI, NODE_ENV } from "../constants/env.js";

// Connection state tracking
let isConnected = false;
let connectionAttempts = 0;
const MAX_RETRY_ATTEMPTS = 5;
const RETRY_DELAY_MS = 5000;

/**
 * MongoDB connection options for security and performance
 */
const connectionOptions = {
  bufferCommands: false,
  maxPoolSize: 10,
  minPoolSize: 2,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  family: 4,
  authSource: "admin",
  retryWrites: true,
  w: "majority",
  connectTimeoutMS: 10000,
  heartbeatFrequencyMS: 10000,
};

/**
 * Handle connection events
 */
const setupConnectionHandlers = () => {
  mongoose.connection.on("connected", () => {
    isConnected = true;
    connectionAttempts = 0;
    console.log(`MongoDB connected successfully (${NODE_ENV})`);
  });

  mongoose.connection.on("error", (err) => {
    isConnected = false;
    console.error("MongoDB connection error:", err.message);
    if (NODE_ENV === "development") {
      console.error("Full error:", err);
    }
  });

  mongoose.connection.on("disconnected", () => {
    isConnected = false;
    console.warn("MongoDB disconnected");
  });

  mongoose.connection.on("reconnected", () => {
    isConnected = true;
    console.log("MongoDB reconnected");
  });

  // Handle application termination
  process.on("SIGINT", gracefulShutdown);
  process.on("SIGTERM", gracefulShutdown);
};

/**
 * Gracefully close MongoDB connection
 */
const gracefulShutdown = async () => {
  if (mongoose.connection.readyState !== 0) {
    console.log("Closing MongoDB connection...");
    try {
      await mongoose.connection.close();
      console.log("MongoDB connection closed gracefully");
      process.exit(0);
    } catch (error) {
      console.error("Error closing MongoDB connection:", error);
      process.exit(1);
    }
  }
};

/**
 * Connect to MongoDB with retry logic
 */
const connectWithRetry = async () => {
  if (isConnected) {
    return mongoose.connection;
  }

  try {
    connectionAttempts++;
    console.log(
      `Attempting to connect to MongoDB... (Attempt ${connectionAttempts}/${MAX_RETRY_ATTEMPTS})`
    );

    await mongoose.connect(MONGODB_URI, connectionOptions);

    // Verify connection
    if (mongoose.connection.readyState === 1) {
      isConnected = true;
      return mongoose.connection;
    } else {
      throw new Error("Connection established but readyState is not 1");
    }
  } catch (error) {
    isConnected = false;
    console.error(
      `MongoDB connection failed (Attempt ${connectionAttempts}):`,
      error.message
    );

    if (connectionAttempts < MAX_RETRY_ATTEMPTS) {
      console.log(`Retrying in ${RETRY_DELAY_MS / 1000} seconds...`);
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      return connectWithRetry();
    } else {
      console.error("Maximum retry attempts reached. Exiting...");
      throw new Error(
        `Failed to connect to MongoDB after ${MAX_RETRY_ATTEMPTS} attempts: ${error.message}`
      );
    }
  }
};

/**
 * Initialize database connection
 * @returns {Promise<mongoose.Connection>} MongoDB connection instance
 */
export const connectDatabase = async () => {
  // Prevent duplicate connections
  if (isConnected && mongoose.connection.readyState === 1) {
    console.log("MongoDB already connected");
    return mongoose.connection;
  }

  // Validate MongoDB URI
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is not set");
  }

  // Validate URI format (basic check)
  if (
    !MONGODB_URI.startsWith("mongodb://") &&
    !MONGODB_URI.startsWith("mongodb+srv://")
  ) {
    throw new Error(
      "Invalid MONGODB_URI format. Must start with mongodb:// or mongodb+srv://"
    );
  }

  // Setup event handlers
  setupConnectionHandlers();

  // Connect with retry logic
  return await connectWithRetry();
};

/**
 * Get current connection status
 * @returns {Object} Connection status information
 */
export const getConnectionStatus = () => {
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  return {
    isConnected,
    readyState: mongoose.connection.readyState,
    state: states[mongoose.connection.readyState] || "unknown",
    host: mongoose.connection.host,
    port: mongoose.connection.port,
    name: mongoose.connection.name,
  };
};

/**
 * Check if database is connected
 * @returns {boolean} True if connected, false otherwise
 */
export const isDatabaseConnected = () => {
  return isConnected && mongoose.connection.readyState === 1;
};

// Export mongoose for use in models
export { mongoose };
export default connectDatabase;
