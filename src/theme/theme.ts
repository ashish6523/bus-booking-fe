import { createTheme } from '@mui/material/styles'

declare module '@mui/material/styles' {
  interface Palette {
    hero: Palette['primary']
    surface: Palette['primary']
  }
  interface PaletteOptions {
    hero?: PaletteOptions['primary']
    surface?: PaletteOptions['primary']
  }
}

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0B3C5D',
      light: '#1E5F8A',
      dark: '#062536',
      contrastText: '#fff',
    },
    secondary: {
      main: '#F4A261',
      light: '#F7C08F',
      dark: '#C97E3A',
      contrastText: '#1a1a1a',
    },
    success: { main: '#2A9D8F' },
    warning: { main: '#E9C46A' },
    error: { main: '#E76F51' },
    background: {
      default: '#F0F4F8',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#475569',
    },
    hero: {
      main: '#0B3C5D',
      light: '#1E5F8A',
      dark: '#062536',
      contrastText: '#fff',
    },
    surface: {
      main: '#E8EEF4',
      light: '#F5F8FB',
      dark: '#D5DEE8',
      contrastText: '#0F172A',
    },
  },
  typography: {
    fontFamily: '"DM Sans", "Segoe UI", Helvetica, Arial, sans-serif',
    h1: { fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.02em' },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, paddingInline: 20 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 16 },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
    },
  },
})
