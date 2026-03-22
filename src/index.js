import express from "express";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import hpp from "hpp";
import { corsOptions } from "./constants/cors.js";
import {
NODE_ENV,
BODY_PARSER_LIMIT,
COOKIE_SECRET,
PORT,
} from "./constants/env.js";
import { rateLimitOptions } from "./constants/rate-limit.js";
import { authRateLimitOptions } from "./constants/rate-limit.js";
import { connectDatabase } from "./config/database.js";
import errorHandlerMiddleware from "./middlewares/error-handler-middleware.js";
import routes from "./handlers/index.js";


const SERVER = express();

SERVER.set("trust proxy", 1);
SERVER.disable("x-powered-by");

// security headers
SERVER.use(
helmet({
contentSecurityPolicy: NODE_ENV === "production" ? undefined : false,
})
);

// CORS
SERVER.use(cors(corsOptions));

// rate limiting
SERVER.use(rateLimit(rateLimitOptions));
SERVER.use("/api/auth", rateLimit(authRateLimitOptions));

// NoSQL injection & HTTP parameter pollution protection
SERVER.use(
  mongoSanitize({
    replaceWith: "_",
  })
);
SERVER.use(
  hpp({
    checkBody: true,
    checkQuery: true,
    whitelist: [],
  })
);

// body parser
SERVER.use(express.json({ limit: BODY_PARSER_LIMIT }));
SERVER.use(express.urlencoded({ extended: true, limit: BODY_PARSER_LIMIT }));

// cookie parser
SERVER.use(cookieParser(COOKIE_SECRET));

// compression
SERVER.use(compression());

// routes
SERVER.use("/api", routes);

// error handler
SERVER.use(errorHandlerMiddleware);

const startServer = async () => {
try {
await connectDatabase();

SERVER.listen(PORT, () => {  
  console.log(`Server is running on port ${PORT}`);  
});

} catch (error) {
console.error("Failed to start server:", error.message);
process.exit(1);
}
};

startServer();