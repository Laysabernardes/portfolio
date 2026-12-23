import PortfolioContent from "../models/PortfolioContent.js";

const CONTENT_KEY = "main";

export const getContentService = () =>
    PortfolioContent.findOne({ key: CONTENT_KEY }).lean();

export const upsertContentService = (dataToUpdate) =>
    PortfolioContent.findOneAndUpdate(
        { key: CONTENT_KEY },
        { $set: { ...dataToUpdate, key: CONTENT_KEY } },
        { upsert: true, new: true, runValidators: true }
    ).lean();
