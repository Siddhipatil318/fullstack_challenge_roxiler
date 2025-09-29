// frontend/src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 }
  },
  palette: {
    primary: { main: '#1976d2' },      // blue
    secondary: { main: '#ff6d00' },    // orange
    background: { default: '#f5f7fb' }
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } }
  }
});

export default theme;
