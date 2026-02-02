import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, UserRole, Permission } from '../types';
import { MOCK_USERS } from '../constants';

// RBAC Configuration
const PERMISSIONS: Record<UserRole, Permission[]> = {
  diaspora: [
    'access_dashboard',
    'save_projects',
    'join_campaigns',
    'rsvp_events'
  ],
  local: [
    'access_dashboard',
    'create_project',
    'manage_projects',
    'view_intents',
    'reply_intents'
  ],
  admin: [
    'access_admin',
    'verify_resources',
    'manage_campaigns'
  ]
};

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  role: UserRole | null;
  login: (role: UserRole) => void;
  logout: () => void;
  hasPermission: (permission: Permission) => boolean;
  updateUser: (data: Partial<User>) => void;
  allUsers: User[]; // Exposed for mock data lookup in AppContext
  setAllUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children?: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>(MOCK_USERS);

  const isAuthenticated = !!currentUser;
  const role = currentUser?.role || null;

  const login = (roleToLogin: UserRole) => {
    // In a real app, this would take credentials. 
    // Here we find the first mock user of that role.
    const user = allUsers.find(u => u.role === roleToLogin);
    if (user) {
      setCurrentUser(user);
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const hasPermission = (permission: Permission): boolean => {
    if (!role) return false;
    return PERMISSIONS[role].includes(permission);
  };

  const updateUser = (data: Partial<User>) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...data };
      setCurrentUser(updatedUser);
      // Also update the "database"
      setAllUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
    }
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated,
      role,
      login,
      logout,
      hasPermission,
      updateUser,
      allUsers,
      setAllUsers
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};