
import { createContext, useContext, useState, ReactNode } from 'react';

// This is mock data. In a real app, you'd get this from an API.
const mockUser = {
  username: 'adventure_seeker',
  displayName: 'Jake Morrison',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  status: 'creator'
};

interface AuthContextType {
  user: typeof mockUser | null;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // For demonstration, we'll start with a logged-in user.
  const [user, setUser] = useState<typeof mockUser | null>(mockUser);

  const login = () => {
    // In a real app, you'd perform an API call.
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const value = { user, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
