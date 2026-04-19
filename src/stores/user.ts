import { create } from 'zustand';
import { userService } from '@/services/userService';
import { frappe } from '@/services/frappe';
import { network } from '@/config/net.config';

// ============================================================
// Types
// ============================================================
interface UserState {
  sid: string | null;
  username: string;
  email: string;
  fullName: string;
  initialized: boolean;

  init: () => Promise<void>;
  login: (payload: { usr: string; pwd: string; siteUrl: string }) => Promise<void>;
  getInfo: () => Promise<void>;
  logout: () => Promise<void>;
  reset: () => void;
}

// ============================================================
// Store
// ============================================================
export const useUserStore = create<UserState>((set, get) => ({
  sid: null,
  username: '',
  email: '',
  fullName: '',
  initialized: false,

  init: async () => {
    const loggedIn = await frappe.isLoggedIn();
    const siteUrl = await network.getSiteUrl();
    set({ sid: loggedIn && siteUrl ? 'active' : null, initialized: true });
  },

  login: async ({ usr, pwd, siteUrl }) => {
    const data = await userService.login({ usr, pwd, siteUrl });
    set({ sid: data.sid, username: usr, fullName: data.full_name ?? '' });
  },

  getInfo: async () => {
    const data = await userService.getInfo();
    set({ username: data.username, email: data.email, fullName: data.full_name });
  },

  logout: async () => {
    try {
      await userService.logout();
    } catch {
      // ignore
    }
    get().reset();
  },

  reset: () => {
    set({ sid: null, username: '', email: '', fullName: '' });
  },
}));
