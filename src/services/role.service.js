import Role from "../models/role.js";

export const createRole = async (data) => {
  return Role.create(data);
};

export const getAllRoles = async () => {
  return Role.find();
};

export const getRoleByCode = async (code) => {
  return Role.findOne({ code });
};