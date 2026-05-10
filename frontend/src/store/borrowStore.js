import { create } from 'zustand';
import client from '../api/client';

export const useBorrowStore = create((set) => ({
  records: [],
  total: 0,
  isLoading: false,

  getBorrowHistory: async (params = {}) => {
    set({ isLoading: true });
    try {
      const res = await client.get('/borrow/history', { params });
      if (res.code === 200) {
        set({ records: res.data.list, total: res.data.total });
      }
      return res;
    } finally {
      set({ isLoading: false });
    }
  },

  borrowBook: async (book_id) => {
    return client.post('/borrow', { book_id });
  },

  returnBook: async (borrow_id) => {
    return client.post('/borrow/return', { borrow_id });
  },

  renewBook: async (borrow_id) => {
    return client.post('/borrow/renew', { borrow_id });
  },

  createReservation: async (book_id) => {
    return client.post('/reservation', { book_id });
  },

  getReservations: async (params = {}) => {
    return client.get('/reservation/my', { params });
  },

  cancelReservation: async (reservation_id) => {
    return client.post('/reservation/cancel', { reservation_id });
  },

  getNotifications: async (params = {}) => {
    return client.get('/notification', { params });
  },

  markNotificationRead: async (notification_id) => {
    return client.put('/notification/read', { notification_id });
  },

  markAllNotificationsRead: async () => {
    return client.put('/notification/read-all');
  },
}));
