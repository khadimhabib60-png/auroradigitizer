import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { EmailNotification } from '../types';
import { api } from '../services/api';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'email';
  title: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
  duration?: number;
}

interface NotificationContextType {
  toasts: ToastMessage[];
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  emails: EmailNotification[];
  unreadEmailCount: number;
  isEmailModalOpen: boolean;
  selectedEmail: EmailNotification | null;
  setIsEmailModalOpen: (open: boolean) => void;
  openEmailDetail: (email: EmailNotification) => void;
  refreshEmails: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [emails, setEmails] = useState<EmailNotification[]>([]);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<EmailNotification | null>(null);

  const fetchEmails = useCallback(async () => {
    try {
      const list = await api.getEmails();
      setEmails(list);
    } catch (err) {
      console.error('Failed to fetch emails', err);
    }
  }, []);

  useEffect(() => {
    fetchEmails();
    const interval = setInterval(fetchEmails, 8000);
    return () => clearInterval(interval);
  }, [fetchEmails]);

  const showToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    const newToast: ToastMessage = { ...toast, id };
    setToasts(prev => [...prev, newToast]);

    const duration = toast.duration || (toast.type === 'email' ? 6000 : 4000);
    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const openEmailDetail = (email: EmailNotification) => {
    setSelectedEmail(email);
    setIsEmailModalOpen(true);
    if (!email.read) {
      api.markEmailRead(email.id).then(() => fetchEmails());
    }
  };

  const unreadEmailCount = emails.filter(e => !e.read).length;

  return (
    <NotificationContext.Provider
      value={{
        toasts,
        showToast,
        removeToast,
        emails,
        unreadEmailCount,
        isEmailModalOpen,
        selectedEmail,
        setIsEmailModalOpen,
        openEmailDetail,
        refreshEmails: fetchEmails
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within a NotificationProvider');
  return context;
};
