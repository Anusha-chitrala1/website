import { Schema, model, models } from 'mongoose';
import { Order } from '@/types';

const OrderSchema = new Schema<Order>({
  orderNumber: { type: String, required: true, unique: true },
  userId: { type: String, required: true, ref: 'User' },
  addressId: { type: String, required: true, ref: 'Address' },
  subtotal: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  gst: { type: Number, required: true },
  shippingCharges: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'],
    default: 'PENDING'
  },
  paymentMethod: { type: String, enum: ['ONLINE', 'COD'] },
  paymentStatus: { 
    type: String, 
    enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED'],
    default: 'PENDING'
  },
  notes: { type: String },
}, {
  timestamps: true,
});

OrderSchema.index({ userId: 1 });
OrderSchema.index({ orderNumber: 1 });
OrderSchema.index({ status: 1 });

export default models.Order || model<Order>('Order', OrderSchema);