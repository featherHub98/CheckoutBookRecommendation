import { create } from 'zustand';

type ToastType = 'default' | 'success' | 'error' | 'warning' | 'action';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
  actionLabel?: string;
  onAction?: () => void;
}

interface UiState {
  searchOpen: boolean;
  toasts: ToastItem[];
  openSearch: () => void;
  closeSearch: () => void;
  pushToast: (toast: ToastItem) => void;
  removeToast: (id: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  searchOpen: false,
  toasts: [],
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  pushToast: (toast) =>
    set((state) => ({
      toasts: [toast, ...state.toasts].slice(0, 3),
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((item) => item.id !== id),
    })),
}));
