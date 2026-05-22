import { createTheme } from '@mui/material/styles';

const getTheme = (mode) => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: '#00B4D8',
        light: '#33C3E2',
        dark: '#007E97',
        contrastText: isDark ? '#0A0F1E' : '#ffffff',
      },
      secondary: {
        main: '#00F5D4',
        light: '#33F7DC',
        dark: '#00AB94',
        contrastText: isDark ? '#0A0F1E' : '#ffffff',
      },
      background: {
        default: isDark ? '#0A0F1E' : '#F8FAFC',
        paper: isDark ? '#111827' : '#FFFFFF',
      },
      text: {
        primary: isDark ? '#E2E8F0' : '#0F172A',
        secondary: isDark ? '#94A3B8' : '#475569',
      },
      divider: isDark ? 'rgba(0, 180, 216, 0.15)' : 'rgba(0, 180, 216, 0.25)',
      success: { main: '#00F5D4' },
      info: { main: '#00B4D8' },
    },
    typography: {
      fontFamily: '"Space Grotesk", sans-serif',
      h1: {
        fontFamily: '"Space Grotesk", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily: '"Space Grotesk", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontFamily: '"Space Grotesk", sans-serif',
        fontWeight: 600,
      },
      h4: {
        fontFamily: '"Space Grotesk", sans-serif',
        fontWeight: 600,
      },
      h5: {
        fontFamily: '"Space Grotesk", sans-serif',
        fontWeight: 600,
      },
      h6: {
        fontFamily: '"Space Grotesk", sans-serif',
        fontWeight: 500,
      },
      body1: {
        fontFamily: '"Space Grotesk", sans-serif',
        lineHeight: 1.75,
      },
      body2: {
        fontFamily: '"Space Grotesk", sans-serif',
        lineHeight: 1.6,
      },
      caption: {
        fontFamily: '"Fira Code", monospace',
        fontSize: '0.75rem',
        letterSpacing: '0.05em',
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            background: isDark ? '#0A0F1E' : '#F8FAFC',
            scrollbarWidth: 'thin',
            scrollbarColor: isDark ? '#00B4D8 #0A0F1E' : '#00B4D8 #F8FAFC',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: 'none',
            fontFamily: '"Space Grotesk", sans-serif',
            fontWeight: 600,
            letterSpacing: '0.02em',
            padding: '10px 28px',
            transition: 'all 0.3s ease',
          },
          contained: {
            background: 'linear-gradient(135deg, #00B4D8, #00F5D4)',
            color: '#0A0F1E',
            boxShadow: isDark ? '0 4px 20px rgba(0, 180, 216, 0.35)' : '0 4px 20px rgba(0, 180, 216, 0.25)',
            '&:hover': {
              background: 'linear-gradient(135deg, #00C9EF, #00F5D4)',
              boxShadow: isDark ? '0 6px 28px rgba(0, 180, 216, 0.55)' : '0 6px 28px rgba(0, 180, 216, 0.45)',
              transform: 'translateY(-2px)',
            },
          },
          outlined: {
            borderColor: '#00B4D8',
            color: '#00B4D8',
            '&:hover': {
              borderColor: '#00F5D4',
              color: '#00F5D4',
              background: isDark ? 'rgba(0, 180, 216, 0.08)' : 'rgba(0, 180, 216, 0.04)',
              transform: 'translateY(-2px)',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            background: isDark ? '#111827' : '#FFFFFF',
            border: `1px solid ${isDark ? 'rgba(0, 180, 216, 0.15)' : 'rgba(0, 180, 216, 0.3)'}`,
            borderRadius: 16,
            backdropFilter: 'blur(10px)',
            boxShadow: isDark ? 'none' : '0 4px 20px rgba(0,0,0,0.05)',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontFamily: '"Fira Code", monospace',
            fontSize: '0.75rem',
            fontWeight: 500,
            borderRadius: 6,
          },
          outlined: {
            borderColor: 'rgba(0, 180, 216, 0.4)',
            color: '#00B4D8',
            '&:hover': {
              borderColor: '#00B4D8',
              background: isDark ? 'rgba(0, 180, 216, 0.1)' : 'rgba(0, 180, 216, 0.05)',
            },
          },
          filled: {
            background: isDark ? 'rgba(0, 180, 216, 0.15)' : 'rgba(0, 180, 216, 0.1)',
            color: '#007E97',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              '& fieldset': {
                borderColor: isDark ? 'rgba(0, 180, 216, 0.25)' : 'rgba(0, 180, 216, 0.4)',
              },
              '&:hover fieldset': {
                borderColor: isDark ? 'rgba(0, 180, 216, 0.5)' : 'rgba(0, 180, 216, 0.7)',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#00B4D8',
              },
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            background: isDark ? '#111827' : '#FFFFFF',
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            fontFamily: '"Space Grotesk", sans-serif',
            fontSize: '0.75rem',
            background: isDark ? '#1A2235' : '#FFFFFF',
            color: isDark ? '#E2E8F0' : '#0F172A',
            border: '1px solid rgba(0, 180, 216, 0.3)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          },
        },
      },
    },
  });
};

export default getTheme;
