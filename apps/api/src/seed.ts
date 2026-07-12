import "dotenv/config";

import mongoose from "mongoose";

import { Category } from "./modules/products/models/Category.js";
import { Product } from "./modules/products/models/Product.js";

const MONGODB_URI = process.env["MONGODB_URI"] ?? "mongodb://localhost:27017/nexora";

const categories = [
  { name: "Sofas", slug: "sofas", description: "Comfortable seating for your living space" },
  { name: "Armchairs", slug: "armchairs", description: "Individual seating with character" },
  { name: "Dining Tables", slug: "dining-tables", description: "Tables that bring people together" },
  { name: "Dining Chairs", slug: "dining-chairs", description: "Seating for every occasion" },
  { name: "Beds", slug: "beds", description: "Rest and recharge in style" },
  { name: "Wardrobes", slug: "wardrobes", description: "Storage that looks as good as it works" },
  { name: "Desks", slug: "desks", description: "Workspace for focused productivity" },
  { name: "Bookshelves", slug: "bookshelves", description: "Display and organisation" },
];

const products = [
  {
    name: "Haven Modular Sofa",
    slug: "haven-modular-sofa",
    categorySlug: "sofas",
    description:
      "A deeply comfortable modular sofa with feather-down cushions and solid oak legs. Configure in 2-seater, 3-seater, or L-shape to fit your space.",
    material: "Oak / Boucle Fabric",
    dimensions: { widthCm: 240, heightCm: 82, depthCm: 95 },
    pricePence: 249900,
    images: [
      { url: "/images/products/haven-sofa-1.jpg", alt: "Haven Modular Sofa in natural boucle" },
    ],
    variants: [
      { sku: "HAV-2S-NAT", label: "2-Seater / Natural", priceModifierPence: 0, stock: 12 },
      { sku: "HAV-3S-NAT", label: "3-Seater / Natural", priceModifierPence: 40000, stock: 8 },
      { sku: "HAV-L-NAT", label: "L-Shape / Natural", priceModifierPence: 80000, stock: 5 },
    ],
    leadTimeDays: 14,
  },
  {
    name: "Fjord Lounge Chair",
    slug: "fjord-lounge-chair",
    categorySlug: "armchairs",
    description:
      "Scandinavian-inspired lounge chair with a curved backrest and solid walnut frame. Upholstered in premium wool blend.",
    material: "Walnut / Wool Blend",
    dimensions: { widthCm: 78, heightCm: 84, depthCm: 82 },
    pricePence: 89900,
    images: [
      { url: "/images/products/fjord-chair-1.jpg", alt: "Fjord Lounge Chair in charcoal wool" },
    ],
    variants: [
      { sku: "FJD-CH-WAL", label: "Charcoal / Walnut", priceModifierPence: 0, stock: 15 },
      { sku: "FJD-OG-WAL", label: "Oatmeal / Walnut", priceModifierPence: 0, stock: 10 },
    ],
    leadTimeDays: 10,
  },
  {
    name: "Ashdown Dining Table",
    slug: "ashdown-dining-table",
    categorySlug: "dining-tables",
    description:
      "Solid ash dining table with a live-edge detail and tapered legs. Seats 6 comfortably, 8 with extension leaf.",
    material: "Solid Ash",
    dimensions: { widthCm: 180, heightCm: 75, depthCm: 90 },
    pricePence: 129900,
    images: [
      { url: "/images/products/ashdown-table-1.jpg", alt: "Ashdown Dining Table natural finish" },
    ],
    variants: [
      { sku: "ASH-180-NAT", label: "180cm / Natural", priceModifierPence: 0, stock: 6 },
      { sku: "ASH-220-NAT", label: "220cm / Natural", priceModifierPence: 30000, stock: 4 },
    ],
    leadTimeDays: 21,
  },
  {
    name: "Lynton Dining Chair",
    slug: "lynton-dining-chair",
    categorySlug: "dining-chairs",
    description:
      "Elegant dining chair with a curved backrest and upholstered seat. Solid beech frame with a choice of fabric finishes.",
    material: "Beech / Linen",
    dimensions: { widthCm: 52, heightCm: 82, depthCm: 56 },
    pricePence: 24900,
    images: [
      { url: "/images/products/lynton-chair-1.jpg", alt: "Lynton Dining Chair in stone linen" },
    ],
    variants: [
      { sku: "LYN-STO-LIN", label: "Stone / Linen", priceModifierPence: 0, stock: 24 },
      { sku: "LYN-CLK-LIN", label: "Charcoal / Linen", priceModifierPence: 0, stock: 18 },
    ],
    leadTimeDays: 7,
  },
  {
    name: "Riviera Platform Bed",
    slug: "riviera-platform-bed",
    categorySlug: "beds",
    description:
      "Low-profile platform bed with a solid oak frame and slatted headboard. Clean lines, generous proportions.",
    material: "Solid Oak",
    dimensions: { widthCm: 165, heightCm: 95, depthCm: 215 },
    pricePence: 149900,
    images: [
      { url: "/images/products/riviera-bed-1.jpg", alt: "Riviera Platform Bed in oak" },
    ],
    variants: [
      { sku: "RIV-K-OAK", label: "King / Oak", priceModifierPence: 0, stock: 7 },
      { sku: "RIV-SK-OAK", label: "Super King / Oak", priceModifierPence: 40000, stock: 3 },
    ],
    leadTimeDays: 14,
  },
  {
    name: "Meridian Wardrobe",
    slug: "meridian-wardrobe",
    categorySlug: "wardrobes",
    description:
      "Generous 3-door wardrobe with soft-close hinges and a full-length mirror on the centre door. Solid oak construction.",
    material: "Solid Oak",
    dimensions: { widthCm: 150, heightCm: 200, depthCm: 58 },
    pricePence: 119900,
    images: [
      { url: "/images/products/meridian-wardrobe-1.jpg", alt: "Meridian Wardrobe oak finish" },
    ],
    variants: [
      { sku: "MER-3D-OAK", label: "3-Door / Oak", priceModifierPence: 0, stock: 5 },
    ],
    leadTimeDays: 21,
  },
  {
    name: "Studio Writing Desk",
    slug: "studio-writing-desk",
    categorySlug: "desks",
    description:
      "Minimalist writing desk with a slim profile and hidden cable management. Solid walnut top with powder-coated steel legs.",
    material: "Walnut / Steel",
    dimensions: { widthCm: 120, heightCm: 75, depthCm: 60 },
    pricePence: 59900,
    images: [
      { url: "/images/products/studio-desk-1.jpg", alt: "Studio Writing Desk walnut and steel" },
    ],
    variants: [
      { sku: "STD-120-WAL", label: "120cm / Walnut", priceModifierPence: 0, stock: 10 },
      { sku: "STD-150-WAL", label: "150cm / Walnut", priceModifierPence: 20000, stock: 6 },
    ],
    leadTimeDays: 10,
  },
  {
    name: "Chapter Bookshelf",
    slug: "chapter-bookshelf",
    categorySlug: "bookshelves",
    description:
      "Open-frame bookshelf with 5 tiers. Solid ash shelves on a black steel frame. Works as a room divider.",
    material: "Ash / Steel",
    dimensions: { widthCm: 90, heightCm: 200, depthCm: 35 },
    pricePence: 44900,
    images: [
      { url: "/images/products/chapter-shelf-1.jpg", alt: "Chapter Bookshelf ash and steel" },
    ],
    variants: [
      { sku: "CHP-5T-ASH", label: "5-Tier / Ash", priceModifierPence: 0, stock: 14 },
    ],
    leadTimeDays: 7,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log("Cleared existing data");

    const createdCategories = await Category.insertMany(
      categories.map((c) => ({ ...c, parentCategoryId: null })),
    );
    console.log(`Created ${createdCategories.length} categories`);

    const categoryMap = new Map(createdCategories.map((c) => [c.slug, c._id]));

    const productsToInsert = products.map((p) => ({
      ...p,
      categoryId: categoryMap.get(p.categorySlug)!,
      isActive: true,
    }));

    const createdProducts = await Product.insertMany(productsToInsert);
    console.log(`Created ${createdProducts.length} products`);

    console.log("Seed complete!");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
}

seed();
