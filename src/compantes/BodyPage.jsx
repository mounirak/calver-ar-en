import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Grid,
  ThemeProvider,
  createTheme,
  useMediaQuery
} from '@mui/material';
import {
  ContentCopy,
  Delete,
  Translate,
  Keyboard,
  SpaceBar
} from '@mui/icons-material';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

// Fallback mapping in case translation fails
const fallbackMapping = {
  "a": "ا", "b": "ب", "t": "ت", "'t": "ث", "j": "ج", "H": "ح", 
  "x": "خ", "d": "د", "'d": "ذ", "r": "ر", "z": "ز", "s": "س",
  "'s": "ش", "S": "ص", "D": "ض", "T": "ط", "Z": "ظ", "E": "ع",
  "g": "ع", "f": "ف", "q": "ق", "k": "ك", "l": "ل", "m": "م",
  "n": "ن", "h": "ه", "w": "و", "y": "ي", "'": "ء", "`": "أ",
  "~": "إ", "&": "ؤ", "*": "ئ", "A": "آ", "p": "ة", "v": "ى",
  "V": "ٰ", "o": "و", "u": "و", "i": "ي", "e": "ي", "|": "ـ", "G": "غ"
};

const arabicKeyboardLayout = [
  [
    { en: 'q', ar: 'ق' }, { en: 'w', ar: 'و' }, { en: 'e', ar: 'ي' }, 
    { en: 'r', ar: 'ر' }, { en: 't', ar: 'ت' }, { en: 'y', ar: 'ي' },
    { en: 'u', ar: 'و' }, { en: 'i', ar: 'ي' }, { en: 'o', ar: 'و' },
    { en: 'p', ar: 'ة' }, { en: '[', ar: 'ج' }, { en: ']', ar: 'ح' },
    { en: '\\', ar: 'خ' }
  ],
  [
    { en: 'a', ar: 'ا' }, { en: 's', ar: 'س' }, { en: 'd', ar: 'د' },
    { en: 'f', ar: 'ف' }, { en: 'g', ar: 'غ' }, { en: 'h', ar: 'ه' },
    { en: 'j', ar: 'ج' }, { en: 'k', ar: 'ك' }, { en: 'l', ar: 'ل' },
    { en: ';', ar: ';' }, { en: "'", ar: 'ء' }, { en: '`', ar: 'أ' },
    { en: '~', ar: 'إ' }
  ],
  [
    { en: 'z', ar: 'ز' }, { en: 'x', ar: 'خ' }, { en: 'c', ar: ' ' },
    { en: 'v', ar: 'ى' }, { en: 'b', ar: 'ب' }, { en: 'n', ar: 'ن' },
    { en: 'm', ar: 'م' }, { en: ',', ar: ',' }, { en: '.', ar: '.' },
    { en: '/', ar: '/' }, { en: '&', ar: 'ؤ' }, { en: '*', ar: 'ئ' }
  ],
  [
    { en: " ", ar: 'Space', wide: true }
  ]
];

// Special characters mapping
const specialCharacters = [
  { en: "'t", ar: 'ث' }, { en: "'d", ar: 'ذ' }, { en: "'s", ar: 'ش' },
  { en: "S", ar: 'ص' }, { en: "D", ar: 'ض' }, { en: "T", ar: 'ط' },
  { en: "Z", ar: 'ظ' }, { en: "E", ar: 'ع' }, { en: "H", ar: 'ح' },
  { en: "A", ar: 'آ' }, { en: "V", ar: 'ٰ' }, { en: "G", ar: 'غ' }
];

// Create a custom theme
const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // Light mode palette
          primary: {
            main: '#2D5F7C',
          },
          secondary: {
            main: '#4F9DBC',
          },
          background: {
            default: '#F8FAFC',
            paper: '#FFFFFF',
          },
          text: {
            primary: '#1E293B',
            secondary: '#64748B',
          },
        }
      : {
          // Dark mode palette
          primary: {
            main: '#4F9DBC',
          },
          secondary: {
            main: '#2D5F7C',
          },
          background: {
            default: '#0F172A',
            paper: '#1E293B',
          },
          text: {
            primary: '#F1F5F9',
            secondary: '#CBD5E1',
          },
        }),
  },
  typography: {
    // Use appropriate fonts for Arabic and English
    fontFamily: '"Noto Sans Arabic", "Inter", "Segoe UI", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
    body1: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for buttons
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          alignItems: 'center',
          fontSize: '1rem',
          fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for alerts
        },
      },
    },
  },
});

export default function BodyPage({ mode }) {
  const [value, setValue] = useState('');
  const { t, i18n, ready } = useTranslation();
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const themeMode = mode === 'auto' ? (prefersDarkMode ? 'dark' : 'light') : mode;
  const theme = createTheme(getDesignTokens(themeMode));

  useEffect(() => {
    i18n.changeLanguage('ar');
    
    // Load saved text from localStorage
    const savedText = localStorage.getItem('arabicKeyboardText');
    if (savedText) {
      setValue(savedText);
    }

    // Add Arabic font to document
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);

    // Add English font to document
    const interLink = document.createElement('link');
    interLink.rel = 'stylesheet';
    interLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(interLink);
  }, [i18n]);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  // Get keyboard mapping safely
  const getKeyboardMapping = () => {
    try {
      const mapping = t('keyboardMapping', { returnObjects: true });
      if (mapping && typeof mapping === 'object' && !Array.isArray(mapping)) {
        return mapping;
      }
      console.warn('Invalid keyboard mapping from translation, using fallback');
      return fallbackMapping;
    } catch (error) {
      console.error('Error loading keyboard mapping:', error);
      return fallbackMapping;
    }
  };

  const keyboardMapping = getKeyboardMapping();

  // Translation function
  const translateToArabic = useCallback((text) => {
    if (!keyboardMapping || typeof keyboardMapping !== 'object') {
      return text;
    }

    let result = '';
    let i = 0;
    
    while (i < text.length) {
      let found = false;
      
      for (let len = 3; len >= 1; len--) {
        if (i + len <= text.length) {
          const sequence = text.substring(i, i + len);
          if (keyboardMapping[sequence]) {
            result += keyboardMapping[sequence];
            i += len;
            found = true;
            break;
          }
        }
      }
      
      if (!found) {
        result += text[i];
        i++;
      }
    }
    
    return result;
  }, [keyboardMapping]);

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    const translatedValue = translateToArabic(inputValue);
    setValue(translatedValue);
    
    // Save to localStorage
    localStorage.setItem('arabicKeyboardText', translatedValue);
  };

  const handleClear = () => {
    setValue('');
    // Clear from localStorage
    localStorage.removeItem('arabicKeyboardText');
    setSnackbarMessage(t('Text cleared'));
    setSnackbarOpen(true);
  };

  const handleSpace = () => {
    const newValue = value + ' ';
    setValue(newValue);
    // Save to localStorage
    localStorage.setItem('arabicKeyboardText', newValue);
  };

  const handleKeyClick = (character) => {
    const newValue = value + character;
    setValue(newValue);
    // Save to localStorage
    localStorage.setItem('arabicKeyboardText', newValue);
  };
  
  const handleSpecialKeyClick = (character) => {
    const newValue = value + character;
    setValue(newValue);
    // Save to localStorage
    localStorage.setItem('arabicKeyboardText', newValue);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setSnackbarMessage(t('Text copied to clipboard'));
    setSnackbarOpen(true);
  };

  return (
    <ThemeProvider theme={theme}>
      <Container 
        maxWidth="lg" 
        sx={{ 
          py: { xs: 2, sm: 3, md: 4 },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            p: { xs: 2, sm: 3, md: 4 },
            borderRadius: 3,
          }}
        >
          <Typography 
            variant="h4" 
            component="h1" 
            sx={{ 
              textAlign: 'center', 
              mb: 3,
              color: 'primary.main',
              fontWeight: '700',
              fontFamily: '"Noto Sans Arabic", sans-serif', // Arabic font for title
            }}
          >
            {t('Arabic Keyboard Translator')}
          </Typography>
          
          <TextField
            id="outlined-multiline-static"
            label={t('Enter your text here')}
            multiline
            rows={5}
            value={value}
            onChange={handleInputChange}
            fullWidth
            sx={{
              mb: 4,
              '& .MuiOutlinedInput-root': {
                fontSize: '1.4rem',
                fontFamily: '"Noto Sans Arabic", sans-serif', // Arabic font for input
                direction: 'rtl',
                textAlign: 'right',
                borderRadius: 2,
                '& textarea': { 
                  fontSize: '1.5rem',
                  fontFamily: '"Noto Sans Arabic", sans-serif', // Arabic font for textarea
                  padding: '16px',
                  lineHeight: '1.8'
                }
              },
              '& .MuiInputLabel-root': {
                fontSize: '1.2rem',
                fontWeight: '600',
                fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for label
              }
            }}
          />
          
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            mb: 4 
          }}>
            <Button 
              onClick={handleCopy}
              startIcon={<ContentCopy />}
              variant="contained"
              size="large"
              sx={{ px: 3 }}
            >
              {t('Copy')}
            </Button>
            <Button 
              onClick={handleClear}
              startIcon={<Delete />}
              variant="outlined"
              size="large"
              sx={{ px: 3 }}
            >
              {t('Clear All')}
            </Button>
            <Button 
              startIcon={<Translate />}
              variant="outlined"
              size="large"
              sx={{ px: 3 }}
            >
              {t('Translate')}
            </Button>
          </Box>
          
          {/* Special Characters Keyboard */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                textAlign: 'center', 
                mb: 2, 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
                fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for section title
              }}
            >
              <Keyboard sx={{ fontSize: 24 }} />
              {t('Special Characters')}
            </Typography>
            <Grid container spacing={1} justifyContent="center">
              {specialCharacters.map((char, index) => (
                <Grid item key={index}>
                  <Button
                    onClick={() => handleSpecialKeyClick(char.ar)}
                    variant="outlined"
                    sx={{
                      minWidth: 'auto',
                      width: 60,
                      height: 60,
                      display: 'flex',
                      flexDirection: 'column',
                      p: 0.5,
                      fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for button
                    }}
                  >
                    <Typography variant="caption" sx={{ 
                      fontSize: '0.65rem', 
                      lineHeight: 1,
                      fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for key label
                    }}>
                      {char.en}
                    </Typography>
                    <Typography variant="body2" sx={{ 
                      fontSize: '1.1rem', 
                      fontWeight: '700',
                      fontFamily: '"Noto Sans Arabic", sans-serif', // Arabic font for Arabic character
                    }}>
                      {char.ar}
                    </Typography>
                  </Button>
                </Grid>
              ))}
            </Grid>
          </Box>
          
          {/* Main Keyboard */}
          <Box>
            {arabicKeyboardLayout.map((row, rowIndex) => (
              <Box key={rowIndex} sx={{ mb: 1, textAlign: 'center' }}>
                <Grid container spacing={1} justifyContent="center">
                  {row.map((key, keyIndex) => (
                    <Grid item key={keyIndex}>
                      <Button
                        onClick={() => key.en === ' ' ? handleSpace() : handleKeyClick(key.ar)}
                        variant="contained"
                        sx={{
                          minWidth: key.wide ? 200 : 48,
                          width: key.wide ? 200 : 48,
                          height: 48,
                          display: 'flex',
                          flexDirection: 'column',
                          p: 0.5,
                          fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for button
                        }}
                      >
                        {key.wide ? (
                          <SpaceBar />
                        ) : (
                          <>
                            <Typography variant="caption" sx={{ 
                              fontSize: '0.65rem', 
                              lineHeight: 1,
                              fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for key label
                            }}>
                              {key.en}
                            </Typography>
                            <Typography variant="body2" sx={{ 
                              fontSize: '1rem', 
                              fontWeight: '700',
                              fontFamily: '"Noto Sans Arabic", sans-serif', // Arabic font for Arabic character
                            }}>
                              {key.ar}
                            </Typography>
                          </>
                        )}
                      </Button>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            ))}
          </Box>
        </Box>
        
        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          sx={{ 
            left: { xs: 20, sm: 30, md: 40 },
            bottom: { xs: 20, sm: 30, md: 40 }
          }}
        >
          <Alert 
            onClose={handleSnackbarClose} 
            severity="success" 
            sx={{ 
              width: '100%',
              backgroundColor: 'primary.main',
              color: 'white',
              '& .MuiAlert-icon': { color: 'white' },
              '& .MuiAlert-message': { 
                fontSize: '1.1rem',
                fontFamily: '"Inter", "Segoe UI", sans-serif', // English font for alert
              }
            }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Container>
    </ThemeProvider>
  );
}