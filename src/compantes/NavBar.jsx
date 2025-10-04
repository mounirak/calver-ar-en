import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { keyframes } from '@mui/system';

// Create a smooth color transition animation
const fadeIn = keyframes`
  from {
    opacity: 0.9;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Rotate animation for the theme toggle icon
const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

// Pulse animation for active items
const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(77, 157, 188, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(77, 157, 188, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(77, 157, 188, 0);
  }
`;

const drawerWidth = 260;
const navItems = ['Home', 'About', 'Contact', 'Features'];

export default function NavBar({ mode, toggleColorMode }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isRotating, setIsRotating] = React.useState(false);
  const [activeItem, setActiveItem] = React.useState('Home');

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const handleThemeToggle = () => {
    setIsRotating(true);
    toggleColorMode();
    setTimeout(() => setIsRotating(false), 600);
  };

  const handleNavItemClick = (item) => {
    setActiveItem(item);
    if (mobileOpen) {
      setMobileOpen(false);
    }
  };

  // Updated color definitions to match BodyPage
  const colors = {
    dark: {
      primary: '#4F9DBC', // Medium blue
      secondary: '#2D5F7C', // Dark blue
      accent: '#4F9DBC', // Use primary as accent
      text: '#F1F5F9', // Light gray
      hover: '#3A5778',
      background: '#0F172A', // Dark navy
      paper: '#1E293B' // Dark gray-blue
    },
    light: {
      primary: '#2D5F7C', // Dark blue
      secondary: '#4F9DBC', // Medium blue
      accent: '#2D5F7C', // Use primary as accent
      text: '#1E293B', // Dark gray
      hover: '#EBF8FF',
      background: '#F8FAFC', // Light gray
      paper: '#FFFFFF' // White
    }
  };

  const currentColors = mode === 'dark' ? colors.dark : colors.light;

  const drawer = (
    <Box 
      sx={{ 
        textAlign: 'center',
        backgroundColor: currentColors.paper,
        color: currentColors.text,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: mode === 'dark' 
          ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' 
          : 'linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%)'
      }}
    >
      <Typography 
        variant="h5" 
        sx={{ 
          my: 3, 
          color: currentColors.primary,
          fontWeight: 700,
          fontFamily: '"Inter", "Segoe UI", sans-serif'
        }}
      >
        Arabic Translator
      </Typography>
      <Divider sx={{ 
        borderColor: mode === 'dark' ? '#2D5F7C' : '#E5E7EB',
        mx: 2 
      }} />
      <List sx={{ flexGrow: 1, pt: 2 }}>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton 
              onClick={() => handleNavItemClick(item)}
              sx={{ 
                textAlign: 'center', 
                color: activeItem === item ? currentColors.primary : currentColors.text,
                py: 1.5,
                mx: 2,
                mb: 1,
                borderRadius: 2,
                transition: 'all 0.2s ease',
                backgroundColor: activeItem === item ? 
                  (mode === 'dark' ? 'rgba(77, 157, 188, 0.15)' : 'rgba(45, 95, 124, 0.1)') : 'transparent',
                animation: activeItem === item ? `${pulse} 2s infinite` : 'none',
                '&:hover': {
                  backgroundColor: mode === 'dark' ? 'rgba(77, 157, 188, 0.2)' : 'rgba(45, 95, 124, 0.15)',
                  transform: 'translateX(5px)'
                }
              }}
            >
              <ListItemText 
                primary={item} 
                primaryTypographyProps={{
                  fontWeight: activeItem === item ? 600 : 400,
                  fontSize: '1.1rem'
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ p: 2 }}>
        <Button
          variant="outlined"
          sx={{
            borderColor: currentColors.primary,
            color: currentColors.primary,
            fontWeight: 600,
            borderRadius: 2,
            px: 3,
            '&:hover': {
              borderColor: currentColors.primary,
              backgroundColor: mode === 'dark' ? 'rgba(77, 157, 188, 0.1)' : 'rgba(45, 95, 124, 0.08)',
              transform: 'translateY(-2px)',
              boxShadow: `0 4px 12px ${mode === 'dark' ? 'rgba(77, 157, 188, 0.2)' : 'rgba(45, 95, 124, 0.3)'}`
            }
          }}
        >
          Get Started
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar 
        component="nav" 
        sx={{ 
          backgroundColor: currentColors.paper,
          color: currentColors.text,
          boxShadow: mode === 'light' ? '0 2px 12px rgba(0,0,0,0.08)' : '0 2px 12px rgba(0,0,0,0.2)',
          transition: 'all 0.3s ease',
          animation: `${fadeIn} 0.5s ease-out`,
          background: mode === 'dark' 
            ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' 
            : 'linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%)'
        }}
      >
        <Toolbar sx={{ 
          px: { xs: 2, sm: 3, md: 4 },
          minHeight: { xs: '64px', sm: '70px' } 
        }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ 
              mr: 2, 
              display: { sm: 'none' },
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'rotate(90deg)',
                backgroundColor: mode === 'dark' ? 'rgba(77, 157, 188, 0.1)' : 'rgba(45, 95, 124, 0.1)'
              }
            }}
          >
            <MenuIcon />
          </IconButton>
          
          <Typography
            variant="h5"
            component="div"
            sx={{ 
              flexGrow: 1, 
              display: { xs: 'none', sm: 'block' },
              color: currentColors.primary,
              fontWeight: 700,
              fontFamily: '"Inter", "Segoe UI", sans-serif',
              background: mode === 'dark' 
                ? 'linear-gradient(45deg, #4F9DBC, #6BB2D0)' 
                : 'linear-gradient(45deg, #2D5F7C, #4F9DBC)',
              backgroundClip: 'text',
              textFillColor: 'transparent',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Arabic Translator
          </Typography>
          
          <Box sx={{ 
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 0.5
          }}>
            {navItems.map((item) => (
              <Button 
                key={item} 
                onClick={() => handleNavItemClick(item)}
                sx={{ 
                  color: activeItem === item ? currentColors.primary : currentColors.text,
                  fontWeight: activeItem === item ? 600 : 400,
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  '&:hover': {
                    backgroundColor: mode === 'dark' ? 'rgba(77, 157, 188, 0.15)' : 'rgba(45, 95, 124, 0.1)',
                    color: currentColors.primary,
                    transform: 'translateY(-2px)'
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: activeItem === item ? '60%' : '0%',
                    height: '3px',
                    backgroundColor: currentColors.primary,
                    transition: 'width 0.3s ease',
                    borderRadius: 2
                  },
                  '&:hover::after': {
                    width: '60%'
                  }
                }}
              >
                {item}
              </Button>
            ))}
          </Box>
          
          <IconButton 
            sx={{ 
              ml: 2, 
              color: currentColors.text,
              transition: 'all 0.3s ease',
              animation: isRotating ? `${rotate} 0.6s ease-in-out` : 'none',
              backgroundColor: mode === 'dark' ? 'rgba(77, 157, 188, 0.1)' : 'rgba(45, 95, 124, 0.08)',
              '&:hover': {
                color: currentColors.primary,
                backgroundColor: mode === 'dark' ? 'rgba(77, 157, 188, 0.2)' : 'rgba(45, 95, 124, 0.15)',
                transform: 'scale(1.1)'
              }
            }} 
            onClick={handleThemeToggle} 
            aria-label="toggle theme"
          >
            {mode === 'dark' ? 
              <Brightness7Icon sx={{ fontSize: 28 }} /> : 
              <Brightness4Icon sx={{ fontSize: 28 }} />
            }
          </IconButton>
        </Toolbar>
      </AppBar>
      
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              backgroundColor: currentColors.paper,
              color: currentColors.text,
              border: 'none',
              boxShadow: mode === 'dark' 
                ? '2px 0 20px rgba(0,0,0,0.3)' 
                : '2px 0 20px rgba(0,0,0,0.1)',
              background: mode === 'dark' 
                ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' 
                : 'linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%)'
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      
      {/* Add spacer to push content below the fixed navbar */}
      <Box sx={{ height: { xs: '64px', sm: '70px' } }} />
    </Box>
  );
}