import mongoose, { type Document, Schema } from "mongoose";

export type BlockType = "hero" | "grid" | "editorial" | "banner";

export interface IHeroBlock {
  type: "hero";
  heading: string;
  subheading?: string;
  imageUrl: string;
  ctaText?: string;
  ctaUrl?: string;
}

export interface IGridBlock {
  type: "grid";
  columns: 2 | 3 | 4;
  items: Array<{
    imageUrl: string;
    title: string;
    description?: string;
    linkUrl?: string;
  }>;
}

export interface IEditorialBlock {
  type: "editorial";
  heading?: string;
  body: string;
  imageUrl?: string;
  imagePosition: "left" | "right";
}

export interface IBannerBlock {
  type: "banner";
  text: string;
  bgColor?: string;
  textColor?: string;
  linkUrl?: string;
}

export type ContentBlock = IHeroBlock | IGridBlock | IEditorialBlock | IBannerBlock;

export interface IPage extends Document {
  title: string;
  slug: string;
  blocks: ContentBlock[];
  isPublished: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const pageSchema = new Schema<IPage>(
  {
    title: { type: String, required: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, maxlength: 200, lowercase: true },
    blocks: {
      type: [{ type: Schema.Types.Mixed }],
      default: [],
    },
    isPublished: { type: Boolean, default: false },
    publishedAt: Date,
  },
  { timestamps: true },
);

pageSchema.index({ slug: 1 });
pageSchema.index({ isPublished: 1 });

export const Page = mongoose.model<IPage>("Page", pageSchema);
