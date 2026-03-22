import rateLimit from "express-rate-limit";
import {
  RATE_LIMIT_WINDOW_MS,
  RATE_LIMIT_MAX,
  AUTH_RATE_LIMIT_MAX,
} from "./env.js";

export const rateLimitOptions = {
  windowMs: RATE_LIMIT_WINDOW_MS,
  max: RATE_LIMIT_MAX,
  message: {
    status: "error",
    message: "Too many requests, try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
};

export const authRateLimitOptions = {
  windowMs: RATE_LIMIT_WINDOW_MS,
  max: AUTH_RATE_LIMIT_MAX,
  message: {
    status: "error",
    message: "Too many requests, try again later.",
  },
};

export const generalLimiter = rateLimit(rateLimitOptions);
export const authLimiter = rateLimit(authRateLimitOptions);
