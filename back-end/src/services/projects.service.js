import Projects from "../models/Projects.js";

const POPULATE_FIELDS = "name icon nivel category";

export const createService = (body) => Projects.create(body);

export const findAllService = () =>
    Projects.find()
        .populate("technologies", POPULATE_FIELDS)
        .sort({ value: 1, createdAt: -1 })
        .exec();

export const findByIdService = (id) =>
    Projects.findById(id).populate("technologies", POPULATE_FIELDS).exec();

export const findByCategory = (category) =>
    Projects.find({ category: category.toLowerCase() })
        .populate("technologies", POPULATE_FIELDS)
        .sort({ value: 1, createdAt: -1 })
        .exec();

export const deleteService = (id) => Projects.findOneAndDelete({ _id: id });

export const updateService = (id, dataToUpdate) =>
    Projects.findOneAndUpdate(
        { _id: id },
        { $set: dataToUpdate },
        { new: true, runValidators: true }
    )
        .populate("technologies", POPULATE_FIELDS)
        .exec();

export const clearOtherFeaturedService = (excludeId) =>
    Projects.updateMany(
        excludeId ? { _id: { $ne: excludeId } } : {},
        { $set: { featured: false } }
    );
