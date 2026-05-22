import React, { useState, useEffect } from 'react';
import { Box, Typography, Container, IconButton, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { motion } from 'framer-motion';

/* ── Floating tech blobs (clipped to avoid horizontal overflow) ── */
const techBlobs = [
  { icon: '⚛️', x: 4,  y: 18, size: 64, delay: 0,   duration: 6   },
  { icon: '☕', x: 88, y: 14, size: 72, delay: 1,   duration: 7   },
  { icon: '🐳', x: 4,  y: 65, size: 60, delay: 2,   duration: 5.5 },
  { icon: '🚀', x: 88, y: 62, size: 56, delay: 0.5, duration: 6.5 },
  { icon: '⚙️', x: 48, y: 5,  size: 52, delay: 1.5, duration: 8   },
  { icon: '🔒', x: 74, y: 80, size: 54, delay: 3,   duration: 6   },
  { icon: '📦', x: 2,  y: 42, size: 48, delay: 2.5, duration: 7.5 },
  { icon: '🛠️', x: 88, y: 38, size: 52, delay: 1,   duration: 6   },
];

const TechBlob = ({ icon, x, y, size, delay, duration }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
  <motion.div
    style={{
      position: 'absolute',
      left: `${x}%`,
      top:  `${y}%`,
      width:  size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      background: isDark ? 'rgba(0,180,216,0.06)' : '#F1F5F9',
      border: isDark ? '1px solid rgba(0,180,216,0.15)' : '1px solid #E2E8F0',
      backdropFilter: 'blur(4px)',
      zIndex: 0,
      pointerEvents: 'none',
    }}
    animate={{ y: [0, -18, 0], rotate: [0, 5, -5, 0], opacity: [0.45, 0.75, 0.45] }}
    transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
  >
    <span style={{ fontSize: size * 0.38, filter: isDark ? 'drop-shadow(0 0 8px rgba(0,180,216,0.5))' : 'drop-shadow(0 0 4px rgba(0,0,0,0.1))' }}>
      {icon}
    </span>
  </motion.div>
  );
};

/* ── Typewriter hook ── */
function useTypewriter(texts, speed = 60, pause = 2000) {
  const [display, setDisplay] = useState('');
  const [tIdx, setTIdx]       = useState(0);
  const [cIdx, setCIdx]       = useState(0);
  const [del, setDel]         = useState(false);

  useEffect(() => {
    const cur = texts[tIdx];
    let t;
    if (!del && cIdx < cur.length)          t = setTimeout(() => setCIdx(c => c + 1), speed);
    else if (!del && cIdx === cur.length)   t = setTimeout(() => setDel(true), pause);
    else if (del  && cIdx > 0)              t = setTimeout(() => setCIdx(c => c - 1), speed / 2);
    else if (del  && cIdx === 0)            { setDel(false); setTIdx(i => (i + 1) % texts.length); }
    setDisplay(cur.substring(0, cIdx));
    return () => clearTimeout(t);
  }, [cIdx, del, tIdx, texts, speed, pause]);

  return display;
}

const typewriterTexts = [
  'Fullstack Engineer',
  'Java · Spring Boot',
  'React.js Developer',
  'DevOps · CI/CD',
  'Microservices Architect',
];

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const socials = [
  {
    icon: <LinkedInIcon />,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/aymanebouchbih',
    color: '#0A66C2',
    id: 'hero-linkedin',
  },
  {
    icon: <WhatsAppIcon />,
    label: 'WhatsApp',
    href: 'https://wa.me/212602101339',
    color: '#25D366',
    id: 'hero-whatsapp',
  },
  {
    icon: <EmailIcon />,
    label: 'aymenbouchbih112@gmail.com',
    href: 'mailto:aymenbouchbih112@gmail.com',
    color: '#00B4D8',
    id: 'hero-email',
  },
  {
    icon: <GitHubIcon />,
    label: 'GitHub',
    href: 'https://github.com/aymanebouchbih',
    color: 'text.primary',
    id: 'hero-github',
  },
];

export default function Hero() {
  const typewriterText = useTypewriter(typewriterTexts);

  return (
    <Box
      id="hero"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',        // prevents horizontal scroll from blobs
        pt: { xs: 10, md: 12 },   // clears sticky navbar (~64-80px)
        pb: { xs: 6,  md: 8  },
        background: (theme) => `
          radial-gradient(ellipse 80% 55% at 50% 0%,   rgba(0,180,216,0.11) 0%, transparent 60%),
          radial-gradient(ellipse 55% 45% at 80% 85%,  rgba(0,245,212,0.07) 0%, transparent 50%),
          ${theme.palette.mode === 'dark' ? '#0A0F1E' : '#F8FAFC'}
        `,
      }}
    >
      {/* Grid texture */}
      <Box
        sx={{
          position: 'absolute', inset: 0,
          backgroundImage:
            'linear-gradient(rgba(0,180,216,0.04) 1px, transparent 1px), ' +
            'linear-gradient(90deg, rgba(0,180,216,0.04) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          zIndex: 0,
        }}
      />

      {/* Floating blobs */}
      {techBlobs.map((b, i) => <TechBlob key={i} {...b} />)}

      {/* Animated rings */}
      {[500, 720].map((sz, i) => (
        <motion.div
          key={sz}
          style={{
            position: 'absolute',
            width: sz, height: sz,
            borderRadius: '50%',
            border: `1px solid rgba(${i === 0 ? '0,180,216' : '0,245,212'},${i === 0 ? '0.08' : '0.05'})`,
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 0, pointerEvents: 'none',
          }}
          animate={{ scale: [1, 1 + 0.02 * (i + 1), 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 4 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i }}
        />
      ))}

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.div variants={stagger} initial="hidden" animate="visible">

          {/* ── Status badge ── */}
          <motion.div variants={fadeUp}>
            <Box
              sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1,
                px: 2, py: 0.75, mb: 3,
                borderRadius: 20,
                background: (theme) => theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.1)' : '#F1F5F9',
                border: (theme) => theme.palette.mode === 'dark' ? '1px solid rgba(0,180,216,0.25)' : '1px solid #E2E8F0',
              }}
            >
              <Box
                sx={{
                  width: 8, height: 8, borderRadius: '50%', background: '#00F5D4',
                  '@keyframes pulseGreen': {
                    '0%,100%': { opacity: 1, transform: 'scale(1)' },
                    '50%':     { opacity: 0.4, transform: 'scale(1.6)' },
                  },
                  animation: 'pulseGreen 2s ease-in-out infinite',
                }}
              />
              <Typography sx={{ fontFamily: '"Fira Code", monospace', fontSize: '0.75rem', color: '#00F5D4', letterSpacing: '0.05em' }}>
                Disponible pour de nouveaux projets
              </Typography>
            </Box>
          </motion.div>

          {/* ── Name ── */}
          <motion.div variants={fadeUp}>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: '2.6rem', sm: '3.5rem', md: '4.8rem' },
                fontWeight: 700,
                lineHeight: 1.1,
                mb: 1.5,
                background: (theme) => theme.palette.mode === 'dark' 
                  ? 'linear-gradient(135deg, #E2E8F0 0%, #00B4D8 50%, #00F5D4 100%)'
                  : 'linear-gradient(135deg, #0F172A 0%, #00B4D8 50%, #00F5D4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '-0.02em',
              }}
            >
              Aymane Bouchbih
            </Typography>
          </motion.div>

          {/* ── Typewriter ── */}
          <motion.div variants={fadeUp}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3, minHeight: '2.4rem' }}>
              <Typography
                sx={{
                  fontFamily: '"Fira Code", monospace',
                  fontSize: { xs: '1rem', sm: '1.2rem', md: '1.45rem' },
                  color: '#00B4D8',
                  fontWeight: 500,
                }}
              >
                {typewriterText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.55, repeat: Infinity, repeatType: 'reverse' }}
                  style={{ display: 'inline-block', marginLeft: 2, color: '#00F5D4' }}
                >
                  |
                </motion.span>
              </Typography>
            </Box>
          </motion.div>

          {/* ── Tagline ── */}
          <motion.div variants={fadeUp}>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                maxWidth: 500,
                mx: 'auto',
                mb: 4.5,
                fontSize: { xs: '0.93rem', md: '1.03rem' },
                lineHeight: 1.85,
              }}
            >
              Ingénieur Fullstack passionné par la création d'applications web robustes et scalables.
              Spécialisé en{' '}
              <Box component="span" sx={{ color: '#00B4D8', fontWeight: 600 }}>Java · Spring Boot</Box>
              {' '}côté backend et{' '}
              <Box component="span" sx={{ color: '#00F5D4', fontWeight: 600 }}>React.js</Box>
              {' '}côté frontend.
            </Typography>
          </motion.div>

          {/* ── Contact / Social links ── */}
          <motion.div variants={fadeUp}>

            {/* Séparateur centré */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                mb: 2.5,
                width: '100%',
                maxWidth: 340,
                mx: 'auto',
              }}
            >
              <Box sx={{ width: 60, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,180,216,0.35))' }} />
              <Typography
                sx={{
                  fontFamily: '"Fira Code", monospace',
                  fontSize: '0.65rem',
                  color: 'rgba(148,163,184,0.7)',
                  letterSpacing: '0.14em',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                ME RETROUVER
              </Typography>
              <Box sx={{ width: 60, height: '1px', background: 'linear-gradient(270deg, transparent, rgba(0,180,216,0.35))' }} />
            </Box>

            {/* Icônes sociales centrées */}
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
              {socials.map((s) => (
                <Tooltip key={s.id} title={s.label} placement="top">
                  <motion.div whileHover={{ scale: 1.18, y: -3 }} whileTap={{ scale: 0.92 }}>
                    <IconButton
                      component="a"
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={s.id}
                      aria-label={s.label}
                      sx={{
                        background: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#F1F5F9',
                        border: (theme) => theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid #E2E8F0',
                        color: s.color,
                        width: 48,
                        height: 48,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: (theme) => theme.palette.mode === 'dark' ? `${s.color}1a` : '#E2E8F0',
                          border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${s.color}55` : '1px solid #CBD5E1',
                          boxShadow: (theme) => theme.palette.mode === 'dark' ? `0 4px 20px ${s.color}33` : '0 4px 16px rgba(0,0,0,0.08)',
                        },
                      }}
                    >
                      {s.icon}
                    </IconButton>
                  </motion.div>
                </Tooltip>
              ))}
            </Box>

            {/* Info : localisation + email */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'center',
                alignItems: 'center',
                gap: { xs: 1, sm: 2.5 },
                flexWrap: 'wrap',
              }}
            >
              {[
                { emoji: '📍', text: 'Casablanca, Maroc',          href: null },
                { emoji: '📞', text: '+212 602 101 339',           href: 'tel:+212602101339' },
                { emoji: '✉️', text: 'aymenbouchbih112@gmail.com', href: 'mailto:aymenbouchbih112@gmail.com' },
              ].map((item) => (
                <Box
                  key={item.text}
                  component={item.href ? 'a' : 'div'}
                  href={item.href || undefined}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.5,
                    py: 0.6,
                    borderRadius: 20,
                    background: (theme) => theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.06)' : '#F1F5F9',
                    border: (theme) => theme.palette.mode === 'dark' ? '1px solid rgba(0,180,216,0.15)' : '1px solid #E2E8F0',
                    textDecoration: 'none',
                    cursor: item.href ? 'pointer' : 'default',
                    transition: 'all 0.25s ease',
                    '&:hover': item.href ? {
                      background: (theme) => theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.14)' : '#E2E8F0',
                      border: (theme) => theme.palette.mode === 'dark' ? '1px solid rgba(0,180,216,0.4)' : '1px solid #CBD5E1',
                      transform: 'translateY(-2px)',
                    } : {},
                  }}
                >
                  <Typography sx={{ fontSize: '0.8rem', lineHeight: 1 }}>{item.emoji}</Typography>
                  <Typography
                    sx={{
                      fontFamily: '"Fira Code", monospace',
                      fontSize: '0.73rem',
                      color: (theme) => theme.palette.mode === 'dark' ? 'rgba(148,163,184,0.9)' : '#475569',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>

          </motion.div>

        </motion.div>

        {/* ── Scroll indicator ── */}
        <motion.div
          style={{ marginTop: 48 }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Box
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            sx={{ cursor: 'pointer', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}
          >
            <Typography sx={{ fontFamily: '"Fira Code", monospace', fontSize: '0.65rem', color: 'text.secondary', letterSpacing: '0.12em' }}>
              SCROLL
            </Typography>
            <KeyboardArrowDownIcon sx={{ color: '#00B4D8', fontSize: 26 }} />
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
