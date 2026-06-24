import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0066CC',
    secondary: '#00A3E0',
    tertiary: '#F7931E',
    surface: '#F5F5F5',
    background: '#FFFFFF',
    error: '#D32F2F',
    success: '#388E3C',
    warning: '#F57C00',
  },
};

const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#64B5F6',
    secondary: '#00D4FF',
    tertiary: '#FFB74D',
    surface: '#1E1E1E',
    background: '#121212',
    error: '#EF5350',
    success: '#66BB6A',
    warning: '#FFA726',
  },
};

export const createTheme = (isDark: boolean) => (isDark ? darkTheme : lightTheme);

export const colors = {
  light: lightTheme.colors,
  dark: darkTheme.colors,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const typography = {
  headlineLarge: { fontSize: 32, fontWeight: '700', lineHeight: 40 },
  headlineMedium: { fontSize: 28, fontWeight: '700', lineHeight: 36 },
  headlineSmall: { fontSize: 24, fontWeight: '700', lineHeight: 32 },
  titleLarge: { fontSize: 22, fontWeight: '500', lineHeight: 28 },
  titleMedium: { fontSize: 16, fontWeight: '500', lineHeight: 24 },
  titleSmall: { fontSize: 14, fontWeight: '500', lineHeight: 20 },
  bodyLarge: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  bodyMedium: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  bodySmall: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
};
