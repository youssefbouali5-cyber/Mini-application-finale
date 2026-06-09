import React, { createContext, useContext, useReducer } from 'react';
import { Platform } from 'react-native';

const commonFonts = Platform.select({
  ios: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    header: 'System',
  },
  android: {
    regular: 'sans-serif',
    medium: 'sans-serif-medium',
    bold: 'sans-serif-condensed',
    header: 'sans-serif-medium',
  },
  default: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    header: 'System',
  },
});

export const lightTheme = {
  background: '#FAFAFB',
  card: '#FFFFFF',
  text: '#111827',
  subtext: '#6B7280',
  placeholder: '#9CA3AF',
  primary: '#FF6B6B',
  primaryDark: '#C43B3B',
  header: '#FF6B6B',
  headerText: '#FFFFFF',
  chip: '#F3F4F6',
  chipSelected: '#FF6B6B',
  chipText: '#374151',
  chipTextSelected: '#FFFFFF',
  border: '#E5E7EB',
  shadow: '#000000',
  inputBg: '#FFFFFF',
  stepCircle: '#FF6B6B',
  badgeArea: '#1565C0',
  fonts: commonFonts,
};

function noopReducer() {
  return null;
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const theme = lightTheme;

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}