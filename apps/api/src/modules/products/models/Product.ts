import mongoose, { type Document, Schema } from "mongoose";

export interface IProductVariant {
  sku: string;
  label: string;
  priceModifierPence: number;
  stock: number;
}

export interface IProductImage {
  url: string;
  alt: string;
}

export interface IProductDimensions {
  widthCm: number;
  heightCm: number;
  depthCm: number;
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  categoryId: mongoose.Types.ObjectId;
  description?: string;
  material?: string;
  dimensions?: IProductDimensions;
  pricePence: number;
  images: IProductImage[];
  variants: IProductVariant[];
  leadTimeDays: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productVariantSchema = new Schema<IProductVariant>(
  {
    sku: { type: String, required: true, maxlength: 50 },
    label: { type: String, required: true, maxlength: 100 },
    priceModifierPence: { type: Number, required: true, default: 0, min: 0 },
    stock: { type: Number, required: true, default: 0, min: 0 },
  },
  { _id: false },
);

const productImageSchema = new Schema<IProductImage>(
  {
    url: { type: String, required: true },
    alt: { type: String, required: true, maxlength: 200 },
  },
  { _id: false },
);

const productDimensionsSchema = new Schema<IProductDimensions>(
  {
    widthCm: { type: Number, required: true, min: 0 },
    heightCm: { type: Number, required: true, min: 0 },
    depthCm: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, maxlength: 200, lowercase: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    description: { type: String, maxlength: 2000 },
    material: { type: String, maxlength: 100 },
    dimensions: productDimensionsSchema,
    pricePence: { type: Number, required: true, min: 0 },
    images: { type: [productImageSchema], default: [] },
    variants: { type: [productVariantSchema], default: [] },
    leadTimeDays: { type: Number, required: true, default: 7, min: 0 },
    isActive: { type: Boolean, required: true, default: true },
  },
  { timestamps: true },
);

productSchema.index({ slug: 1 });
productSchema.index({ categoryId: 1 });
productSchema.index({ name: "text", description: "text" });
productSchema.index({ pricePence: 1 });
productSchema.index({ material: 1 });
productSchema.index({ isActive: 1 });

export const Product = mongoose.model<IProduct>("Product", productSchema);
