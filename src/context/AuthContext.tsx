import { createContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AuthState, User } from '../types';
import * as dm from '../lib/data-manager';
import { generateId } from '../lib/id';
import { xpForLevel } from '../lib/xp';

type AuthAction =
  | { type: 'LOGIN'; payload: { username: string; password: string } }
  | { type: 'SIGNUP'; payload: { username: string; displayName: string; password: string; avatar: string } }
  | { type: 'LOGOUT' };

export interface AuthContextValue {
  auth: AuthState;
  login: (username: string, password: string) => boolean;
  signup: (username: string, displayName: string, password: string, avatar: string) => boolean;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN': {
      const users = dm.getUsers();
      const user = users.find(
        (u) => u.username.toLowerCase() === action.payload.username.toLowerCase() && u.password === action.payload.password
      );
      if (!user) return state;
      return { isAuthenticated: true, currentUserId: user.id };
    }
    case 'SIGNUP': {
      const users = dm.getUsers();
      const exists = users.some(
        (u) => u.username.toLowerCase() === action.payload.username.toLowerCase()
      );
      if (exists) return state;
      const newUser: User = {
        id: generateId(),
        username: action.payload.username.startsWith('@') ? action.payload.username : `@${action.payload.username}`,
        displayName: action.payload.displayName,
        avatar: action.payload.avatar,
        password: action.payload.password,
        level: 1,
        xp: 0,
        xpToNextLevel: xpForLevel(1),
        streak: 0,
        points: 0,
        badges: [],
        createdAt: new Date().toISOString(),
      };
      dm.saveUsers([...users, newUser]);
      return { isAuthenticated: true, currentUserId: newUser.id };
    }
    case 'LOGOUT':
      return { isAuthenticated: false, currentUserId: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // Seed default data before any login attempt
  dm.initializeIfEmpty();

  const [auth, dispatch] = useReducer(authReducer, dm.getAuth());

  useEffect(() => {
    dm.saveAuth(auth);
  }, [auth]);

  const login = (username: string, password: string): boolean => {
    dispatch({ type: 'LOGIN', payload: { username, password } });
    // Check if login succeeded by looking at users directly
    const users = dm.getUsers();
    const user = users.find(
      (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
    );
    return !!user;
  };

  const signup = (username: string, displayName: string, password: string, avatar: string): boolean => {
    const users = dm.getUsers();
    const exists = users.some((u) => u.username.toLowerCase() === username.toLowerCase());
    if (exists) return false;
    dispatch({ type: 'SIGNUP', payload: { username, displayName, password, avatar } });
    return true;
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ auth, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
