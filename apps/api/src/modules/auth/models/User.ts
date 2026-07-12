import bcrypt from "bcrypt";
import mongoose, { type Document, Schema, type Types } from "mongoose";

export interface IAddress {
  _id?: Types.ObjectId;
  label: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  country: string;
  isDefault: boolean;
}

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  role: "customer" | "admin";
  addresses: mongoose.Types.DocumentArray<IAddress>;
  wishlist: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
}

const addressSchema = new Schema<IAddress>(
  {
    label: { type: String, required: true, maxlength: 50 },
    name: { type: String, required: true, maxlength: 100 },
    line1: { type: String, required: true, maxlength: 200 },
    line2: { type: String, maxlength: 200 },
    city: { type: String, required: true, maxlength: 100 },
    postcode: { type: String, required: true, maxlength: 20 },
    country: { type: String, required: true, maxlength: 2, default: "GB" },
    isDefault: { type: Boolean, default: false },
  },
  { _id: true },
);

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, maxlength: 200 },
    password: { type: String, required: true, select: false },
    name: { type: String, required: true, maxlength: 100 },
    role: { type: String, required: true, enum: ["customer", "admin"], default: "customer" },
    addresses: { type: [addressSchema], default: [] },
    wishlist: { type: [Schema.Types.ObjectId], ref: "Product", default: [] },
  },
  { timestamps: true },
);

userSchema.index({ email: 1 });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods["comparePassword"] = async function (candidate: string): Promise<boolean> {
  return bcrypt.compare(candidate, this["password"]);
};

export const User = mongoose.model<IUser>("User", userSchema);
