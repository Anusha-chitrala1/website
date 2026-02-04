import { Schema, model, models } from 'mongoose';
import { Product } from '@/types';

const ProductSchema = new Schema<Product>({
  categoryId: { type: String, required: true, ref: 'Category' },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  basePrice: { type: Number, required: true },
  discountPercentage: { type: Number, default: 0 },
  finalPrice: { type: Number, required: true },
  gstPercentage: { type: Number, default: 0 },
  totalStock: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  images: [{ type: String }],
}, {
  timestamps: true,
});

ProductSchema.index({ categoryId: 1 });
ProductSchema.index({ isActive: 1 });

export default models.Product || model<Product>('Product', ProductSchema);