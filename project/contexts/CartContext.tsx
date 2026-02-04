'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { CartItem, Product } from '@/types';

interface CartContextType {
  cart: CartItem[];
  loading: boolean;
  cartCount: number;
  cartTotal: number;
  addToCart: (productId: string, variantId?: string, quantity?: number) => Promise<any>;
  updateCartQuantity: (cartId: string, quantity: number) => Promise<any>;
  removeFromCart: (cartId: string) => Promise<any>;
  clearCart: () => Promise<any>;
  refetchCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType>({} as CartContextType);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!user) {
      setCart([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/cart');
      if (response.ok) {
        const data = await response.json();
        setCart(data);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const addToCart = async (productId: string, variantId?: string, quantity = 1) => {
    if (!user) {
      return { error: { message: 'Please login to add items to cart' } };
    }

    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, variantId, quantity }),
      });
      
      const result = await response.json();
      if (response.ok) {
        await fetchCart();
      }
      return { data: result, error: response.ok ? null : result };
    } catch (error) {
      return { error };
    }
  };

  const updateCartQuantity = async (cartId: string, quantity: number) => {
    if (quantity <= 0) {
      return removeFromCart(cartId);
    }

    try {
      const response = await fetch(`/api/cart/${cartId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      
      if (response.ok) {
        await fetchCart();
      }
      return { error: response.ok ? null : await response.json() };
    } catch (error) {
      return { error };
    }
  };

  const removeFromCart = async (cartId: string) => {
    try {
      const response = await fetch(`/api/cart/${cartId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        await fetchCart();
      }
      return { error: response.ok ? null : await response.json() };
    } catch (error) {
      return { error };
    }
  };

  const clearCart = async () => {
    if (!user) return;

    try {
      const response = await fetch('/api/cart', {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setCart([]);
      }
      return { error: response.ok ? null : await response.json() };
    } catch (error) {
      return { error };
    }
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.quantity * 100), 0); // Simplified calculation

  const value: CartContextType = {
    cart,
    loading,
    cartCount,
    cartTotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    refetchCart: fetchCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    return {
      cart: [],
      loading: false,
      cartCount: 0,
      cartTotal: 0,
      addToCart: async () => ({ error: 'Cart not available' }),
      updateCartQuantity: async () => ({ error: 'Cart not available' }),
      removeFromCart: async () => ({ error: 'Cart not available' }),
      clearCart: async () => ({ error: 'Cart not available' }),
      refetchCart: async () => {},
    };
  }
  return context;
};
