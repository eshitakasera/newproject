import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tecdia_user');
    return saved ? JSON.parse(saved) : {
      name: 'Guest User',
      email: '',
      initials: 'GU'
    };
  });

  useEffect(() => {
    localStorage.setItem('tecdia_user', JSON.stringify(user));
  }, [user]);

  const login = (userData) => {
    const initials = userData.name
      ? userData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      : '??';
    
    setUser({
      ...userData,
      initials
    });
  };

  const logout = () => {
    setUser({ name: 'Guest User', email: '', initials: 'GU' });
    localStorage.removeItem('tecdia_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
