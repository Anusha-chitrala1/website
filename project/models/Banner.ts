import { Schema, model, models } from 'mongoose';
import { Banner } from '@/types';

const BannerSchema = new Schema<Banner>({
  title: { type: String, required: true },
  imageUrl: { type: String, required: true },
  linkUrl: { type: String },
  displayOrder: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, {
  timestamps: true,
});

BannerSchema.index({ isActive: 1, displayOrder: 1 });

export default models.Banner || model<Banner>('Banner', BannerSchema);