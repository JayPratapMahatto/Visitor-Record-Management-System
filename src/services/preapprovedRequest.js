import PreapprovedRequest from "../models/preapprovedRequest.js";

export const create = (data) => {
  return PreapprovedRequest.create(data);
};

export const getAll = () => {
  return PreapprovedRequest.find()
    .populate("department", "name_en name_np")
    .sort({ createdAt: -1 });
};

export const getById = (id) => {
  return PreapprovedRequest.findById(id).populate("department" ,"name_en name_np");
};

export const updateStatus = (id, status, remarks) => {
  return PreapprovedRequest.findByIdAndUpdate(
    id,
    { status, remarks },
    { new: true }
  );
};
