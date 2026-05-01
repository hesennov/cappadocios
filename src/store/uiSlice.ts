import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type SectionType = 'hero' | 'story' | 'menu' | 'location' | '';

interface UiState {
  scrollPosition: number;
  activeSection: SectionType;
  isMenuOpen: boolean;
}

const initialState: UiState = {
  scrollPosition: 0,
  activeSection: 'hero',
  isMenuOpen: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setScrollPosition: (state, action: PayloadAction<number>) => {
      state.scrollPosition = action.payload;
    },
    setActiveSection: (state, action: PayloadAction<SectionType>) => {
      state.activeSection = action.payload;
    },
    setIsMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isMenuOpen = action.payload;
    },
  },
});

export const { setScrollPosition, setActiveSection, setIsMenuOpen } = uiSlice.actions;

export default uiSlice.reducer;
