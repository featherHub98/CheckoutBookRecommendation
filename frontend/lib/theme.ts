import { createTheme } from '@mui/material/styles';

export const createAppTheme = (direction: 'ltr' | 'rtl') =>
  createTheme({
    direction,
    palette: {
      mode: 'light',
      primary: {
        main: '#4F46E5',
        light: '#6366F1',
        dark: '#3730A3',
      },
      secondary: {
        main: '#F59E0B',
      },
      success: {
        main: '#22C55E',
      },
      warning: {
        main: '#F59E0B',
      },
      error: {
        main: '#EF4444',
      },
      info: {
        main: '#3B82F6',
      },
      background: {
        default: '#F8FAFC',
        paper: '#FFFFFF',
      },
      text: {
        primary: '#0F172A',
        secondary: '#334155',
      },
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily:
        direction === 'rtl'
          ? 'Noto Sans Arabic, Cairo, sans-serif'
          : 'Inter, Noto Sans, system-ui, sans-serif',
      h1: { fontSize: '48px', fontWeight: 800 },
      h2: { fontSize: '36px', fontWeight: 700 },
      h3: { fontSize: '30px', fontWeight: 700 },
      h4: { fontSize: '24px', fontWeight: 700 },
      h5: { fontSize: '20px', fontWeight: 600 },
      h6: { fontSize: '18px', fontWeight: 600 },
      body1: { fontSize: '16px' },
      body2: { fontSize: '14px' },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          size: 'small',
        },
      },
    },
  });
