import mongoose, { type Document, Schema } from "mongoose";

export interface ICategory extends Document {
  name: string;
  slug: string;
  description?: string;
  parentCategoryId?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, maxlength: 100 },
    slug: { type: String, required: true, unique: true, maxlength: 100, lowercase: true },
    description: { type: String, maxlength: 500 },
    parentCategoryId: { type: Schema.Types.ObjectId, ref: "Category", default: null },
  },
  { timestamps: true },
);

categorySchema.index({ slug: 1 });
categorySchema.index({ parentCategoryId: 1 });

export const Category = mongoose.model<ICategory>("Category", categorySchema);
