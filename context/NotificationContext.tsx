import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Notification } from '../types';
import { MOCK_NOTIFICATIONS } from '../constants';
import { useAuth } from './AuthContext';

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children?: ReactNode }) => {
  const { currentUser } = useAuth();
  const [allNotifications, setAllNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  // Filter notifications for the current user
  const userNotifications = currentUser 
    ? allNotifications
        .filter(n => n.userId === currentUser.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    : [];

  const unreadCount = userNotifications.filter(n => !n.read).length;

  const addNotification = (data: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
    const newNotification: Notification = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      read: false,
    };
    setAllNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setAllNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    if (!currentUser) return;
    setAllNotifications(prev => prev.map(n => n.userId === currentUser.id ? { ...n, read: true } : n));
  };

  const clearAll = () => {
      if (!currentUser) return;
      setAllNotifications(prev => prev.filter(n => n.userId !== currentUser.id));
  }

  return (
    <NotificationContext.Provider value={{
      notifications: userNotifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      clearAll
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within a NotificationProvider');
  return context;
};