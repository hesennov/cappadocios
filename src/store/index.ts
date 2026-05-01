import { configureStore } from '@reduxjs/toolkit';
import uiReducer, { type SectionType } from './uiSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
  },
});

export interface RootState {
  ui: {
    scrollPosition: number;
    activeSection: SectionType;
    isMenuOpen: boolean;
  }
}

export type AppDispatch = typeof store.dispatch;
