import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, IconButton, Tooltip } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <Box
      component="footer"
      sx={{
        py: 5,
        background: (theme) => theme.palette.mode === 'dark' ? '#070C1A' : '#FFFFFF',
        borderTop: '1px solid rgba(0,180,216,0.12)',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          {/* Logo */}
          <Typography
            sx={{
              fontFamily: '"Fira Code", monospace',
              fontSize: '1.1rem',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #00B4D8, #00F5D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {'<AB />'}
          </Typography>

          {/* Center text */}
          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: '0.85rem',
              textAlign: 'center',
              lineHeight: 1.7,
            }}
          >
            Fait avec{' '}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 2 }}
              style={{ display: 'inline-block' }}
            >
              ❤️
            </motion.span>{' '}
            par{' '}
            <Box component="span" sx={{ color: '#00B4D8', fontWeight: 600 }}>
              Aymane Bouchbih
            </Box>{' '}
            · 2025
          </Typography>

          {/* Social icons */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            {[
              { icon: <LinkedInIcon fontSize="small" />, href: 'https://linkedin.com/in/aymanebouchbih', label: 'LinkedIn', id: 'footer-linkedin' },
              { icon: <GitHubIcon fontSize="small" />, href: 'https://github.com/aymanebouchbih', label: 'GitHub', id: 'footer-github' },
              { icon: <EmailIcon fontSize="small" />, href: 'mailto:aymenbouchbih112@gmail.com', label: 'Email', id: 'footer-email' },
            ].map((s) => (
              <Tooltip key={s.id} title={s.label}>
                <motion.div whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <IconButton
                    component="a"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={s.id}
                    aria-label={s.label}
                    size="small"
                    sx={{
                      color: 'text.secondary',
                      '&:hover': { color: '#00B4D8', background: 'rgba(0,180,216,0.1)' },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                </motion.div>
              </Tooltip>
            ))}
          </Box>
        </Box>
      </Container>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            style={{
              position: 'fixed',
              bottom: 32,
              right: 32,
              zIndex: 900,
            }}
          >
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <IconButton
                onClick={scrollToTop}
                id="back-to-top-btn"
                aria-label="Retour en haut"
                sx={{
                  background: 'linear-gradient(135deg, #00B4D8, #00F5D4)',
                  color: (theme) => theme.palette.mode === 'dark' ? '#0A0F1E' : '#FFFFFF',
                  width: 48,
                  height: 48,
                  boxShadow: '0 4px 20px rgba(0,180,216,0.5)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #00C9EF, #00F5D4)',
                    boxShadow: '0 6px 28px rgba(0,180,216,0.7)',
                  },
                }}
              >
                <KeyboardArrowUpIcon />
              </IconButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
