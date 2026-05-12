import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  isOwner: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const OWNER_USERNAME = 'zews190';
const OWNER_PASSWORD = 'madafn13!';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    const savedAuth = localStorage.getItem('303_owner_auth');
    if (savedAuth === 'true') {
      setIsOwner(true);
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    if (username === OWNER_USERNAME && password === OWNER_PASSWORD) {
      setIsOwner(true);
      localStorage.setItem('303_owner_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsOwner(false);
    localStorage.removeItem('303_owner_auth');
  };

  return (
    <AuthContext.Provider value={{ isOwner, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
