import { Router } from "express";
import jwt from "jsonwebtoken";
import { body } from "express-validator";
import {
  JWT_SECRET,
  JWT_REFRESH_SECRET,
  JWT_ACCESS_EXPIRES_IN,
  JWT_REFRESH_EXPIRES_IN,
} from "../constants/env.js";
import {
  findUserByUsernameOrEmail,
  verifyPassword,
  getUserRoles,
} from "../services/user.service.js";
import validate from "../middlewares/data-validation-middleware.js";

const router = Router();

const generateTokens = (userId, username, roles, departmentId) => {
  const basePayload = {
    sub: String(userId),
    username,
    roles,
    departmentId: departmentId ? String(departmentId) : null,
  };

  const accessToken = jwt.sign(basePayload, JWT_SECRET, {
    expiresIn: JWT_ACCESS_EXPIRES_IN,
  });

  const refreshToken = jwt.sign(
    { sub: basePayload.sub },
    JWT_REFRESH_SECRET,
    {
      expiresIn: JWT_REFRESH_EXPIRES_IN,
    }
  );

  return { accessToken, refreshToken };
};

const setAuthCookies = (res, accessToken, refreshToken) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    sameSite: "strict",
    secure: isProduction,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "strict",
    secure: isProduction,
  });
};

router.post(
  "/login",
  [
    body("username")
      .isString()
      .trim()
      .notEmpty()
      .withMessage("Username or email is required."),
    body("password")
      .isString()
      .notEmpty()
      .withMessage("Password is required."),
    validate,
  ],
  async (req, res, next) => {
    try {
      const { username, password } = req.body;

      const user = await findUserByUsernameOrEmail(username);

      if (!user || !user.isActive) {
        return res.status(401).json({
          status: "error",
          message: "Invalid credentials",
        });
      }

      const isValidPassword = await verifyPassword(
        password,
        user.passwordHash
      );

      if (!isValidPassword) {
        return res.status(401).json({
          status: "error",
          message: "Invalid credentials",
        });
      }

      const roles = await getUserRoles(user._id);

      const { accessToken, refreshToken } = generateTokens(
        user._id,
        user.username,
        roles,
        user.department?._id
      );

      setAuthCookies(res, accessToken, refreshToken);

      return res.status(200).json({
        status: "success",
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          username: user.username,
          roles,
        },
      });
    } catch (error) {
      return next(error);
    }
  }
);

router.post(
  "/refresh",
  async (req, res) => {
    try {
      const token =
        (req.cookies && req.cookies.refreshToken) ||
        (req.headers.authorization &&
          req.headers.authorization.startsWith("Bearer ") &&
          req.headers.authorization.substring(7));

      if (!token) {
        return res.status(401).json({
          status: "error",
          message: "Refresh token missing",
        });
      }

      const payload = jwt.verify(token, JWT_REFRESH_SECRET);

      const userId = payload.sub;

      const roles = await getUserRoles(userId);

      const { accessToken, refreshToken } = generateTokens(
        userId,
        payload.username,
        roles,
        payload.departmentId
      );

      setAuthCookies(res, accessToken, refreshToken);

      return res.status(200).json({
        status: "success",
        message: "Token refreshed",
      });
    } catch (error) {
      return res.status(401).json({
        status: "error",
        message: "Invalid or expired refresh token",
      });
    }
  }
);

router.post("/logout", (req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  return res.status(200).json({
    status: "success",
    message: "Logged out successfully",
  });
});

export default router;

