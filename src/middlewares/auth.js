import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../constants/env.js";

const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    let token = null;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    } else if (req.cookies && req.cookies.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "Authentication required",
      });
    }

    const payload = jwt.verify(token, JWT_SECRET);

    req.user = {
      id: payload.sub,
      roles: payload.roles || [],
      departmentId: payload.departmentId || null,
      username: payload.username,
    };

    return next();
  } catch (error) {
    return res.status(401).json({
      status: "error",
      message: "Invalid or expired token",
    });
  }
};

export default auth;

