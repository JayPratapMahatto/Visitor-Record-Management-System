import mongoose from "mongoose";
import User from "../models/user.js";
import UserRole from "../models/userRole.js";
import Role from "../models/role.js";
import { generateToken } from "../middlewares/auth.js";


export const createUser = async (data) => {
  const user = new User(data);
  await user.save();

  const visitorRole = await Role.findOne({ code: "VISITOR" });
  if (visitorRole) {
    const userRole = new UserRole({
      user: user._id,
      role: visitorRole._id,
    });
    await userRole.save();
  }

  const userObj = user.toObject();
  delete userObj.password;

  return userObj;
};

export const getUserById = async (id) => {
  const user = await User.findById(id)
    .select("-password")
    .populate("department", "name_en name_np");
  if (!user) return null;

  const userRoles = await UserRole.find({ user: id }).populate("role", "name code");
  const roles = userRoles.map((ur) => ur.role);

  const userObj = user.toObject();
  userObj.roles = roles;
  return userObj;
};


export const getAllUsers = async () => {
  const users = await User.find().select("-password").populate("department", "name_en name_np");

  const usersWithRoles = await Promise.all(
    users.map(async (user) => {
      const userRoles = await UserRole.find({ user: user._id }).populate("role", "name code");
      const roles = userRoles.map((ur) => ur.role);
      const userObj = user.toObject();
      userObj.roles = roles;
      return userObj;
    })
  );

  return usersWithRoles;
};


export const deleteUserById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid user ID");
  }

  const user = await User.findByIdAndDelete(id);
  return user;
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).populate("department", "name_en name_np");
  if (!user) return null;

  const isMatch = await user.comparePassword(password);
  if (!isMatch) return null;

  const userRoles = await UserRole.find({ user: user._id }).populate("role", "name code");
  const roles = userRoles.map((ur) => ur.role);

  const userObj = user.toObject();
  userObj.roles = roles;

  
  const token = generateToken(userObj);

  return { ...userObj, token };
};