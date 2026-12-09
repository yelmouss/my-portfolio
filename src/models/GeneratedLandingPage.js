import mongoose from "mongoose";

const SectionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    paragraphs: {
      type: [{ type: String, required: true, trim: true, maxlength: 2000 }],
      required: true,
    },
  },
  { _id: false },
);

const FaqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true, maxlength: 240 },
    answer: { type: String, required: true, trim: true, maxlength: 1200 },
  },
  { _id: false },
);

const PhotoSchema = new mongoose.Schema(
  {
    src: { type: String, required: true },
    alt: { type: String, required: true, trim: true, maxlength: 180 },
  },
  { _id: false },
);

const ResourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    url: { type: String, required: true, trim: true, maxlength: 500 },
    description: { type: String, default: "", trim: true, maxlength: 320 },
  },
  { _id: false },
);

const GeneratedLandingPageSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    locale: { type: String, enum: ["fr", "en", "it"], default: "fr", required: true },
    pageType: { type: String, enum: ["service", "role", "article"], default: "service", required: true },
    keyword: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, default: "", trim: true, maxlength: 100 },
    title: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, required: true, trim: true, maxlength: 320 },
    heading: { type: String, required: true, trim: true, maxlength: 180 },
    intro: { type: String, required: true, trim: true, maxlength: 1200 },
    highlights: {
      type: [{ type: String, required: true, trim: true, maxlength: 240 }],
      default: [],
    },
    sections: { type: [SectionSchema], required: true },
    faqs: { type: [FaqSchema], required: true },
    photos: { type: [PhotoSchema], required: true },
    resources: { type: [ResourceSchema], default: [] },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

GeneratedLandingPageSchema.index({ slug: 1, locale: 1 }, { unique: true });
GeneratedLandingPageSchema.index({ locale: 1, status: 1, publishedAt: -1 });
GeneratedLandingPageSchema.index({ pageType: 1, locale: 1, status: 1, publishedAt: -1 });

export default mongoose.models.GeneratedLandingPage ||
  mongoose.model("GeneratedLandingPage", GeneratedLandingPageSchema);
