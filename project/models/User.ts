import mongoose, { Schema, model, models } from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '@/types';

const UserSchema = new Schema<User>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  phoneNumber: { type: String },
  phoneVerified: { type: Boolean, default: false },
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' },
  avatarUrl: { type: String },
}, {
  timestamps: true,
});

export default models.User || model<User>('User', UserSchema);