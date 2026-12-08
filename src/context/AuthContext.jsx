import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Demo credentials for each role
const DEMO_ACCOUNTS = {
  'admin@cabuyao.gov.ph':    { password: 'admin123',   role: 'admin',       name: 'Maria Santos',   id: 1 },
  'encoder1@cabuyao.gov.ph': { password: 'encoder123', role: 'encoder',     name: 'Juan dela Cruz', id: 2 },
  'donor1@gmail.com':        { password: 'donor123',   role: 'donor',       name: 'Pedro Lim',      id: 4 },
  'hh001@gmail.com':         { password: 'hh123',      role: 'beneficiary', name: 'Ramon Cruz',     id: 6, householdId: 'HH-0001' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const account = DEMO_ACCOUNTS[email.toLowerCase()];
    if (account && account.password === password) {
      const { password: _, ...userData } = account;
      setUser({ email, ...userData });
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password.' };
  };

  const logout = () => setUser(null);

  const register = (data) => {
    // UI-only: simulate registration success
    setUser({
      email: data.email,
      name: data.name,
      role: data.role || 'beneficiary',
      id: Date.now(),
    });
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
