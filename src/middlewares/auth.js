import jwt from "jsonwebtoken";
import User from "../models/user.js";
import UserRole from "../models/userRole.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";


export const authenticateJWT = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }


    const userRoles = await UserRole.find({ user: user._id }).populate("role", "name code");
    user.roles = userRoles.map((ur) => ur.role);
    req.user = user;

    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};


export const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    JWT_SECRET,
    { expiresIn: "1d" } 
  );
};