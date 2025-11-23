export const PORT = process.env.PORT || 3000;
export const NODE_ENV = process.env.NODE_ENV || "development";
export const ORIGIN = process.env.ORIGIN || "http://localhost:5173";
export const COOKIE_SECRET = process.env.COOKIE_SECRET || "secret";
export const RATE_LIMIT_WINDOW_MS = parseInt(
  process.env.RATE_LIMIT_WINDOW_MS,
  10
);
export const RATE_LIMIT_MAX = parseInt(process.env.RATE_LIMIT_MAX, 10);
export const AUTH_RATE_LIMIT_MAX = parseInt(
  process.env.AUTH_RATE_LIMIT_MAX,
  10
);
export const BODY_PARSER_LIMIT = parseInt(process.env.BODY_PARSER_LIMIT, 10);
export const MONGODB_URI = process.env.MONGODB_URI;
