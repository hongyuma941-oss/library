import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import client from '../api/client';

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isLoading: true,
  isLoggedIn: false,

  login: async (student_id, password) => {
    const res = await client.post('/auth/login', { student_id, password });
    if (res.code === 200) {
      const { token, user } = res.data;
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      set({ user, token, isLoggedIn: true });
    }
    return res;
  },

  loadStoredAuth: async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userStr = await AsyncStorage.getItem('user');
      if (token && userStr) {
        const user = JSON.parse(userStr);
        set({ user, token, isLoggedIn: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  getProfile: async () => {
    const res = await client.get('/auth/profile');
    if (res.code === 200) {
      set({ user: res.data });
      await AsyncStorage.setItem('user', JSON.stringify(res.data));
    }
    return res;
  },

  changePassword: async (old_password, new_password) => {
    return client.put('/auth/change-password', { old_password, new_password });
  },

  logout: async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    set({ user: null, token: null, isLoggedIn: false });
  },
}));
