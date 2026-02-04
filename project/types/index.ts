export interface User {
  _id: string;
  email: string;
  password: string;
  fullName: string;
  phoneNumber?: string;
  phoneVerified: boolean;
  role: 'USER' | 'ADMIN';
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  _id: string;
  categoryId: string;
  name: string;
  slug: string;
  description?: string;
  basePrice: number;
  discountPercentage: number;
  finalPrice: number;
  gstPercentage: number;
  totalStock: number;
  isActive: boolean;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  _id: string;
  productId: string;
  variantType: 'size' | 'color' | 'fabric' | 'weight';
  variantValue: string;
  priceAdjustment: number;
  stock: number;
  sku: string;
  createdAt: Date;
}

export interface CartItem {
  _id: string;
  userId: string;
  productId: string;
  variantId?: string;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface WishlistItem {
  _id: string;
  userId: string;
  productId: string;
  createdAt: Date;
}

export interface Address {
  _id: string;
  userId: string;
  fullName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
  createdAt: Date;
}

export interface Order {
  _id: string;
  orderNumber: string;
  userId: string;
  addressId: string;
  subtotal: number;
  discount: number;
  gst: number;
  shippingCharges: number;
  totalAmount: number;
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
  paymentMethod: 'ONLINE' | 'COD';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  _id: string;
  orderId: string;
  productId: string;
  variantId?: string;
  productName: string;
  variantDetails: Record<string, any>;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  createdAt: Date;
}

export interface Review {
  _id: string;
  productId: string;
  userId: string;
  orderId?: string;
  rating: number;
  reviewText?: string;
  images: string[];
  isVerifiedPurchase: boolean;
  createdAt: Date;
}

export interface Banner {
  _id: string;
  title: string;
  imageUrl: string;
  linkUrl?: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
}