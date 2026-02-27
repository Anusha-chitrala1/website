import mongoose, { Schema, model, models, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

interface IUser extends Document {
  email: string;
  password: string;
  fullName: string;
  phoneNumber?: string;
  phoneVerified: boolean;
  role: 'USER' | 'ADMIN';
  avatarUrl?: string;
}

const UserSchema = new Schema<IUser>({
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

export default models.User || model<IUser>('User', UserSchema);