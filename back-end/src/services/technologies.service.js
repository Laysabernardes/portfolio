import Technologies from "../models/Technologies.js";

export const createService = (body) => Technologies.create(body);
export const findAllService = () => Technologies.find().sort({ category: 1, name: 1 });
export const findByName = (name) => Technologies.find({ name: name.toLowerCase() });
export const findByCategory = (category) =>
    Technologies.find({ category: category.toLowerCase() }).sort({ name: 1 });
export const deleteService = (name) =>
    Technologies.findOneAndDelete({ name: name.toLowerCase() });
export const deleteByIdService = (id) => Technologies.findOneAndDelete({ _id: id });
export const updateService = (id, dataToUpdate) =>
    Technologies.findOneAndUpdate(
        { _id: id },
        { $set: dataToUpdate },
        { new: true, runValidators: true }
    );
