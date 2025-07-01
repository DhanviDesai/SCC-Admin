import { createTheme } from '@mui/material';

// A more vibrant and professional theme for the dashboard.
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6a1b9a', // A vibrant purple
      light: '#e9d7f5',
    },
    secondary: {
      main: '#d81b60', // A complementary pink
    },
    background: {
      default: '#f2f2f2', // A very light gray for the background
      paper: '#fffffd',
    },
    text: {
        primary: '#1c1c1e',
        secondary: '#6e6e73'
    },
    neutral: {
        main: '#f0f2f5' // A neutral color for search bars, etc.
    }
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h5: { fontWeight: 700, color: '#1c1c1e' },
    h6: { fontWeight: 600, color: '#1c1c1e' },
    subtitle1: { color: '#6e6e73' },
    body2: { color: '#6e6e73' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: 'none',
        },
        containedPrimary: {
            '&:hover': {
                backgroundColor: '#581681',
                boxShadow: '0 4px 12px 0 rgba(106, 27, 154, 0.2)',
            }
        }
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 8px 32px 0 rgba(0,0,0,0.05)',
          border: '1px solid #e0e0e0'
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: 'none',
          backgroundColor: '#fffffd',
        },
      },
    },
    MuiTableCell: {
        styleOverrides: {
            head: {
                fontWeight: 600,
                color: '#6e6e73',
                backgroundColor: '#f7f9fc',
            }
        }
    },
    MuiInputBase: {
        styleOverrides: {
            root: {
                borderRadius: '8px !important',
            }
        }
    }
  },
});
