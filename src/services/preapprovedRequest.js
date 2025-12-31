import PreapprovedRequest from "../models/preapprovedRequest.js";

export const create = async (data) => {
  const { visitor, validFrom, validTo } = data;

  const existing = await PreapprovedRequest.findOne({
    visitor,
    $or: [
      {
        validFrom: { $lte: new Date(validTo) },
        validTo: { $gte: new Date(validFrom) },
      },
    ],
  });

  if (existing) {
    throw new Error(
      "A preapproved request for this visitor already exists in the given time range."
    );
  }

  return PreapprovedRequest.create(data);
};

export const getAll = () => {
  return PreapprovedRequest.find()
    .populate("visitor", "first_name last_name phone")
    .populate("department", "name_en name_np")
    .sort({ createdAt: -1 });
};

export const getById = (id) => {
  return PreapprovedRequest.findById(id)
    .populate("visitor", "first_name last_name phone")
    .populate("department", "name_en name_np");
};

export const updateStatus = (id, status, remarks) => {
  return PreapprovedRequest.findByIdAndUpdate(
    id,
    { status, remarks },
    { new: true }
  )
    .populate("visitor", "first_name last_name phone")
    .populate("department", "name_en name_np");
};

export const deleteById = (id) => PreapprovedRequest.findByIdAndDelete(id);
