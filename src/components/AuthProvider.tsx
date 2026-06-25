import React, { createContext, useContext, useState, useEffect } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  score: number;
  rank: number;
  avatar: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, name?: string, isRegister?: boolean) => void;
  logout: () => void;
  updateAvatar: (url: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('physo-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email: string, name?: string, isRegister?: boolean) => {
    let usersMap = JSON.parse(localStorage.getItem('physo-users-map') || '{}');
    
    let loggedInUser = usersMap[email];
    
    if (!loggedInUser || isRegister) {
      if (!loggedInUser) {
        loggedInUser = {
          id: Math.random().toString(36).substr(2, 9),
          name: name || email.split('@')[0],
          email: email,
          score: 0,
          rank: 999, // default rank for new
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
        };
        usersMap[email] = loggedInUser;
        localStorage.setItem('physo-users-map', JSON.stringify(usersMap));
      }
    }
    
    setUser(loggedInUser);
    localStorage.setItem('physo-user', JSON.stringify(loggedInUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('physo-user');
  };

  const updateAvatar = (url: string) => {
    if (user) {
      const updatedUser = { ...user, avatar: url };
      setUser(updatedUser);
      localStorage.setItem('physo-user', JSON.stringify(updatedUser));
      
      let usersMap = JSON.parse(localStorage.getItem('physo-users-map') || '{}');
      usersMap[user.email] = updatedUser;
      localStorage.setItem('physo-users-map', JSON.stringify(usersMap));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateAvatar }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
