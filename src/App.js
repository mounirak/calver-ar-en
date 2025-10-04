import logo from './logo.svg';
import './App.css';

import NavBar from './compantes/NavBar'
import Footer from './compantes/Footer';
import BodyPage from './compantes/BodyPage';
import { ThemeProvider, createTheme } from '@mui/material/styles';


import { useState } from 'react';

function App() {
  const [mode, setMode] = useState('light');

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));

  };


   const theme = createTheme({
    palette: {
      mode,
      ...(mode === 'light'
        ? {
            // Light mode colors
            primary: {
              main: '#76ABAE',
            },
            background: {
              default: '#FFFFFF',
              paper: '#F5F5F5',
            },
            text: {
              primary: '#222831',
            },
          }
        : {
            // Dark mode colors
            primary: {
              main: '#76ABAE',
            },
            background: {
              default: '#222831',
              paper: '#31363F',
            },
            text: {
              primary: '#EEEEEE',
            },
          }),
    },
    typography: {
      fontSize: 16, // Base font size
    },
  });

  return (
        <ThemeProvider theme={theme}>
          <NavBar mode={mode} toggleColorMode={toggleColorMode} />
          <BodyPage mode={mode} />
          <Footer />
        </ThemeProvider>
  );
}

export default App;
