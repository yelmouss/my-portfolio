import mongoose from "mongoose";

const ArticleBlockSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: ["heading", "paragraph", "image"], required: true },
    text: { type: String, default: "" },
    level: { type: Number, enum: [2, 3], default: 2 },
    src: { type: String, default: "" },
    alt: { type: String, default: "" },
    caption: { type: String, default: "" },
  },
  { _id: false },
);

const ArticleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    locale: { type: String, required: true, enum: ["fr", "en", "it"] },
    title: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, required: true, trim: true, maxlength: 320 },
    category: { type: String, required: true, trim: true, maxlength: 80 },
    coverImage: { type: String, default: "" },
    blocks: { type: [ArticleBlockSchema], default: [] },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

ArticleSchema.index({ slug: 1, locale: 1 }, { unique: true });
ArticleSchema.index({ locale: 1, status: 1, publishedAt: -1 });

export default mongoose.models.Article || mongoose.model("Article", ArticleSchema);
