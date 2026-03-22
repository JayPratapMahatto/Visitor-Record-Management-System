const NODE_ENV = process.env.NODE_ENV || "development";

const requireEnv = (name, { allowFallbackInDev = false, fallback } = {}) => {
  const value = process.env[name];

  if (value == null || value === "") {
    if (fallback !== undefined) {
      if (NODE_ENV !== "production" && allowFallbackInDev) {
        console.warn(
          `[env] Using fallback value for ${name}. Set this environment variable for better security.`
        );
        return fallback;
      }
      if (NODE_ENV === "production") {
        throw new Error(
          `[env] Required environment variable ${name} is missing in production.`
        );
      }
      return fallback;
    }

    throw new Error(`[env] Required environment variable ${name} is missing.`);
  }

  return value;
};

const parseNumber = (value, defaultValue) => {
  const parsed = Number(value);
  // eslint-disable-next-line no-restricted-globals
  if (Number.isNaN(parsed) || !isFinite(parsed)) {
    return defaultValue;
  }
  return parsed;
};

export const PORT = parseNumber(process.env.PORT, 3000);
export { NODE_ENV };

export const ORIGIN =
  process.env.ORIGIN && process.env.ORIGIN.trim().length > 0
    ? process.env.ORIGIN.trim()
    : "http://localhost:5173";

export const COOKIE_SECRET = requireEnv("COOKIE_SECRET", {
  allowFallbackInDev: true,
  fallback: "change-me-in-env",
});

export const JWT_SECRET = requireEnv("JWT_SECRET", {
  allowFallbackInDev: true,
  fallback: "change-this-jwt-secret",
});

export const JWT_REFRESH_SECRET = requireEnv("JWT_REFRESH_SECRET", {
  allowFallbackInDev: true,
  fallback: "change-this-refresh-secret",
});

export const JWT_ACCESS_EXPIRES_IN =
  process.env.JWT_ACCESS_EXPIRES_IN || "15m";

export const JWT_REFRESH_EXPIRES_IN =
  process.env.JWT_REFRESH_EXPIRES_IN || "7d";

export const RATE_LIMIT_WINDOW_MS = parseNumber(
  process.env.RATE_LIMIT_WINDOW_MS,
  15 * 60 * 1000
);

export const RATE_LIMIT_MAX = parseNumber(process.env.RATE_LIMIT_MAX, 100);

export const AUTH_RATE_LIMIT_MAX = parseNumber(
  process.env.AUTH_RATE_LIMIT_MAX,
  20
);

export const BODY_PARSER_LIMIT =
  process.env.BODY_PARSER_LIMIT && process.env.BODY_PARSER_LIMIT.trim().length
    ? process.env.BODY_PARSER_LIMIT.trim()
    : "1mb";

export const MONGODB_URI = requireEnv("MONGODB_URI");