import bcrypt from "bcryptjs";
import User from "../models/users.js";
import Role from "../models/roles.js";
import UserRole from "../models/userRole.js";

export const findUserByUsernameOrEmail = async (identifier) => {
  const query = {
    $or: [{ username: identifier.toLowerCase() }, { email: identifier.toLowerCase() }],
  };

  return User.findOne(query).populate("department");
};

export const verifyPassword = async (plainPassword, passwordHash) => {
  return bcrypt.compare(plainPassword, passwordHash);
};

export const getUserRoles = async (userId) => {
  const userRoles = await UserRole.find({ user: userId }).populate("role");
  return userRoles.map((ur) => ur.role.code);
};

export const createUser = async (data) => {
  const { password, ...rest } = data;
  const saltRounds = 12;
  const passwordHash = await bcrypt.hash(password, saltRounds);

  const user = await User.create({
    ...rest,
    passwordHash,
  });

  return user;
};

export const assignRolesToUser = async (userId, roleCodes = []) => {
  if (!roleCodes.length) return [];

  const roles = await Role.find({ code: { $in: roleCodes } });
  const roleMap = new Map(roles.map((r) => [r.code, r]));

  const docsToInsert = roleCodes
    .filter((code) => roleMap.has(code))
    .map((code) => ({
      user: userId,
      role: roleMap.get(code)._id,
    }));

  if (!docsToInsert.length) return [];

  await UserRole.insertMany(docsToInsert, { ordered: false });

  return getUserRoles(userId);
};

