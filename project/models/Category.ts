import { Schema, model, models } from 'mongoose';
import { Category } from '@/types';

const CategorySchema = new Schema<Category>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  imageUrl: { type: String },
  isActive: { type: Boolean, default: true },
  displayOrder: { type: Number, default: 0 },
}, {
  timestamps: true,
});

CategorySchema.index({ slug: 1 });
CategorySchema.index({ isActive: 1, displayOrder: 1 });

export default models.Category || model<Category>('Category', CategorySchema);