import mongoose from "mongoose";

const MetricSchema = new mongoose.Schema(
    {
        value: { type: String, trim: true, required: true },
        label: { type: String, trim: true, required: true },
    },
    { _id: false }
);

const PillarSchema = new mongoose.Schema(
    {
        code: { type: String, trim: true, default: "" },
        title: { type: String, trim: true, required: true },
        description: { type: String, trim: true, required: true },
    },
    { _id: false }
);

const ExperienceSchema = new mongoose.Schema(
    {
        role: { type: String, trim: true, required: true },
        company: { type: String, trim: true, required: true },
        period: { type: String, trim: true, required: true },
        mode: { type: String, trim: true, default: "" },
        highlight: { type: String, trim: true, default: "" },
        summary: { type: String, trim: true, default: "" },
        bullets: [{ type: String, trim: true }],
    },
    { _id: false }
);

const EducationSchema = new mongoose.Schema(
    {
        degree: { type: String, trim: true, required: true },
        institution: { type: String, trim: true, required: true },
        period: { type: String, trim: true, required: true },
        status: { type: String, trim: true, default: "Concluído" },
        details: { type: String, trim: true, default: "" },
        tags: [{ type: String, trim: true }],
    },
    { _id: false }
);

const CertificationSchema = new mongoose.Schema(
    {
        title: { type: String, trim: true, required: true },
        issuer: { type: String, trim: true, required: true },
        date: { type: String, trim: true, default: "" },
        credentialURL: { type: String, trim: true, default: "" },
    },
    { _id: false }
);

const CommunitySchema = new mongoose.Schema(
    {
        role: { type: String, trim: true, required: true },
        event: { type: String, trim: true, required: true },
        org: { type: String, trim: true, default: "" },
        period: { type: String, trim: true, default: "" },
    },
    { _id: false }
);

const SectionHeaderSchema = new mongoose.Schema(
    {
        eyebrow: { type: String, trim: true, default: "" },
        title: { type: String, trim: true, default: "" },
        subtitle: { type: String, trim: true, default: "" },
    },
    { _id: false }
);

const PortfolioContentSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            unique: true,
            default: "main",
        },
        sectionHeaders: {
            about: { type: SectionHeaderSchema, default: () => ({}) },
            experience: { type: SectionHeaderSchema, default: () => ({}) },
            skills: { type: SectionHeaderSchema, default: () => ({}) },
            projects: { type: SectionHeaderSchema, default: () => ({}) },
            education: { type: SectionHeaderSchema, default: () => ({}) },
            contact: { type: SectionHeaderSchema, default: () => ({}) },
        },
        profile: {
            name: { type: String, trim: true, default: "" },
            shortName: { type: String, trim: true, default: "" },
            headerSubtitle: { type: String, trim: true, default: "Dados & Analytics" },
            role: { type: String, trim: true, default: "" },
            headline: { type: String, trim: true, default: "" },
            location: { type: String, trim: true, default: "" },
            availability: { type: String, trim: true, default: "" },
            summary: { type: String, trim: true, default: "" },
            shortBio: { type: String, trim: true, default: "" },
            linkedin: { type: String, trim: true, default: "" },
            github: { type: String, trim: true, default: "" },
            email: { type: String, trim: true, default: "" },
            emailLink: { type: String, trim: true, default: "" },
            resumeURL: { type: String, trim: true, default: "" },
            photoLightURL: { type: String, trim: true, default: "" },
            photoDarkURL: { type: String, trim: true, default: "" },
            heroTags: [{ type: String, trim: true }],
            marqueeSpeed: { type: Number, default: 38, min: 10, max: 120 },
        },
        heroMetrics: [MetricSchema],
        pillars: [PillarSchema],
        experiences: [ExperienceSchema],
        education: [EducationSchema],
        certifications: [CertificationSchema],
        community: [CommunitySchema],
    },
    { timestamps: true }
);

const PortfolioContent = mongoose.model("PortfolioContent", PortfolioContentSchema);

export default PortfolioContent;
