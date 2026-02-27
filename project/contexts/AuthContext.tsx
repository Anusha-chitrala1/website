'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useSession } from 'next-auth/react';
import { User } from '@/types';

interface AuthContextType {
  user: any | null;
  profile: User | null;
  loading: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: false,
  isAdmin: false,
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { data: session, status } = useSession();
  const loading = status === 'loading';

  const value: AuthContextType = {
    user: session?.user || null,
    profile: session?.user ? {
      _id: session.user.id || '',
      email: session.user.email || '',
      password: '',
      fullName: session.user.name || '',
      phoneVerified: false,
      role: (session.user.role as 'USER' | 'ADMIN') || 'USER',
      createdAt: new Date(),
      updatedAt: new Date(),
    } : null,
    loading,
    isAdmin: session?.user?.role === 'ADMIN',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    return {
      user: null,
      profile: null,
      loading: false,
      isAdmin: false,
    };
  }
  return context;
};
