import { create } from 'zustand';
import client from '../api/client';

export const useBookStore = create((set) => ({
  books: [],
  total: 0,
  currentBook: null,
  categories: [],
  isLoading: false,

  searchBooks: async (params = {}) => {
    set({ isLoading: true });
    try {
      const res = await client.get('/books/search', { params });
      if (res.code === 200) {
        set({ books: res.data.list, total: res.data.total });
      }
      return res;
    } finally {
      set({ isLoading: false });
    }
  },

  getBookDetail: async (id) => {
    const res = await client.get(`/books/${id}`);
    if (res.code === 200) {
      set({ currentBook: res.data });
    }
    return res;
  },

  getCategories: async () => {
    const res = await client.get('/books/categories');
    if (res.code === 200) {
      set({ categories: res.data });
    }
    return res;
  },
}));
