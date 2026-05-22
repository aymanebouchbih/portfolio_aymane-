import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Box, IconButton, Drawer, List, ListItem,
  ListItemText, useScrollTrigger, Button, Typography, useMediaQuery,
  useTheme, Tooltip
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ColorModeContext } from '../ThemeContext';

const navItems = [
  { label: 'À Propos', href: '#about' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Expériences', href: '#experience' },
  { label: 'Projets', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const theme = useTheme();
  const colorMode = React.useContext(ColorModeContext);
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const direction = latest > lastScrollY.current ? 'down' : 'up';
    if (latest > 80) {
      setVisible(direction === 'up');
      setScrolled(true);
    } else {
      setVisible(true);
      setScrolled(false);
    }
    lastScrollY.current = latest;
  });

  const handleNavClick = (href) => {
    setDrawerOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="navbar"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1200 }}
          >
            <AppBar
              elevation={0}
              sx={{
                background: scrolled
                  ? (theme.palette.mode === 'dark' ? 'rgba(10, 15, 30, 0.92)' : 'rgba(255, 255, 255, 0.92)')
                  : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(0, 180, 216, 0.15)' : 'none',
                transition: 'all 0.4s ease',
              }}
            >
              <Toolbar sx={{ maxWidth: 1200, mx: 'auto', width: '100%', px: { xs: 2, md: 4 } }}>
                {/* Logo */}
                <Box sx={{ flexGrow: 1 }}>
                  <Box
                    component="a"
                    href="#hero"
                    onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      textDecoration: 'none',
                    }}
                  >
                    <Box
                      component="img"
                      src="/ab_logo.png"
                      alt="Aymane Bouchbih Logo"
                      sx={{
                        height: { xs: 38, md: 44 },
                        width: 'auto',
                        objectFit: 'contain',
                        transition: 'all 0.3s ease',
                        filter: 'drop-shadow(0 0 6px rgba(0,180,216,0.4))',
                        '&:hover': {
                          filter: 'drop-shadow(0 0 12px rgba(0,245,212,0.7))',
                          transform: 'scale(1.05)',
                        },
                      }}
                    />
                  </Box>
                </Box>

                {/* Desktop Nav */}
                {!isMobile && (
                  <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                    {navItems.map((item) => (
                      <motion.div key={item.label} whileHover={{ scale: 1.05 }}>
                        <Button
                          onClick={() => handleNavClick(item.href)}
                          sx={{
                            color: 'text.secondary',
                            fontFamily: '"Space Grotesk", sans-serif',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            px: 1.5,
                            py: 0.75,
                            borderRadius: 2,
                            '&:hover': {
                              color: '#00B4D8',
                              background: 'rgba(0, 180, 216, 0.08)',
                            },
                          }}
                        >
                          {item.label}
                        </Button>
                      </motion.div>
                    ))}

                  </Box>
                )}

                {/* Action Icons (Desktop & Mobile) */}
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', ml: { xs: 0, md: 2 } }}>
                  <Tooltip title={colorMode.mode === 'dark' ? 'Mode Clair' : 'Mode Sombre'}>
                    <IconButton onClick={colorMode.toggleColorMode} sx={{ color: 'text.secondary' }}>
                      {colorMode.mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
                    </IconButton>
                  </Tooltip>
                </Box>

                {/* Mobile Hamburger */}
                {isMobile && (
                  <IconButton
                    onClick={() => setDrawerOpen(true)}
                    sx={{ color: '#00B4D8', ml: 1 }}
                    aria-label="Open navigation menu"
                    id="nav-mobile-menu-btn"
                  >
                    <MenuIcon />
                  </IconButton>
                )}
              </Toolbar>
            </AppBar>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: theme.palette.mode === 'dark' ? 'rgba(10, 15, 30, 0.97)' : 'rgba(255, 255, 255, 0.97)',
            backdropFilter: 'blur(20px)',
            borderLeft: '1px solid rgba(0, 180, 216, 0.2)',
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box
            component="img"
            src="/ab_logo.png"
            alt="Aymane Bouchbih Logo"
            sx={{
              height: 38,
              width: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 6px rgba(0,180,216,0.4))',
            }}
          />
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: 'text.secondary' }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ px: 1, pt: 2 }}>
          {navItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.08, duration: 0.3 }}
            >
              <ListItem
                button
                onClick={() => handleNavClick(item.href)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  '&:hover': {
                    background: 'rgba(0, 180, 216, 0.1)',
                    '& .MuiListItemText-primary': { color: '#00B4D8' },
                  },
                }}
                id={`nav-mobile-${item.label.toLowerCase().replace(' ', '-')}`}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 500,
                    color: 'text.secondary',
                    transition: 'color 0.2s',
                  }}
                />
              </ListItem>
            </motion.div>
          ))}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: navItems.length * 0.08, duration: 0.3 }}
          >
            <Box sx={{ px: 2, pt: 2 }}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => handleNavClick('#contact')}
                id="nav-mobile-hire-btn"
              >
                Me Contacter
              </Button>
            </Box>
          </motion.div>
        </List>
      </Drawer>
    </>
  );
}
