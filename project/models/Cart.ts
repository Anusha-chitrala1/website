import { Schema, model, models } from 'mongoose';
import { CartItem } from '@/types';

const CartSchema = new Schema<CartItem>({
  userId: { type: String, required: true, ref: 'User' },
  productId: { type: String, required: true, ref: 'Product' },
  variantId: { type: String, ref: 'ProductVariant' },
  quantity: { type: Number, required: true, default: 1 },
}, {
  timestamps: true,
});

CartSchema.index({ userId: 1 });
CartSchema.index({ userId: 1, productId: 1, variantId: 1 }, { unique: true });

export default models.Cart || model<CartItem>('Cart', CartSchema);