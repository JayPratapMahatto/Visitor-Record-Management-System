import UserRole from "../models/userRole.js";
import Role from "../models/role.js";

export const assignRoleToUser = async (userId, roleCode) => {
  const role = await Role.findOne({ code: roleCode });
  if (!role) throw new Error("Role not found");

  // Create role assignment, ignore duplicates
  try {
    return await UserRole.create({ user: userId, role: role._id });
  } catch (err) {
    if (err.code === 11000) {
      throw new Error(`User already has role ${roleCode}`);
    }
    throw err;
  }
};

export const getUserRoles = async (userId) => {
  return await UserRole.find({ user: userId }).populate("role", "name code");
};