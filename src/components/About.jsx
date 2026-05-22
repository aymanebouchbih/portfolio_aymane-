import React from 'react';
import {
  Box, Container, Typography, Grid, Chip, Avatar, Divider,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';
import { motion } from 'framer-motion';

const SectionTitle = ({ children, subtitle }) => (
  <Box sx={{ textAlign: 'center', mb: 7 }}>
    <Typography
      variant="caption"
      sx={{
        fontFamily: '"Fira Code", monospace',
        color: '#00B4D8',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        display: 'block',
        mb: 1,
      }}
    >
      {subtitle}
    </Typography>
    <Typography
      component="h2"
      sx={{
        fontSize: { xs: '2rem', md: '2.75rem' },
        fontWeight: 700,
        background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(135deg, #E2E8F0, #00B4D8)' : 'linear-gradient(135deg, #0F172A, #00B4D8)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        mb: 2,
      }}
    >
      {children}
    </Typography>
    <Box
      sx={{
        width: 60,
        height: 3,
        background: 'linear-gradient(90deg, #00B4D8, #00F5D4)',
        borderRadius: 2,
        mx: 'auto',
      }}
    />
  </Box>
);

const chips = ['Agile SCRUM', 'API REST', 'CI/CD', 'Microservices', 'Docker', 'JWT/OAuth2', 'DevOps'];

const infoItems = [
  { icon: <LocationOnIcon fontSize="small" />, text: 'Casablanca, Maroc' },
  { icon: <EmailIcon fontSize="small" />, text: 'aymenbouchbih112@gmail.com' },
  { icon: <SchoolIcon fontSize="small" />, text: 'Ingénierie Informatique — EMSI' },
];

const useInView = (threshold = 0.15) => {
  const [inView, setInView] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
};

export default function About() {
  const [ref, inView] = useInView();

  return (
    <Box
      id="about"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(180deg, #0A0F1E 0%, #0D1526 100%)' : 'linear-gradient(180deg, #F0F4F8 0%, #FFFFFF 100%)',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle subtitle="// qui suis-je">À Propos</SectionTitle>
        </motion.div>

        <Grid container spacing={6} alignItems="center">
          {/* Left: Avatar */}
          <Grid size={{ xs: 12, md: 4 }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                {/* Avatar with glow ring */}
                <Box sx={{ position: 'relative' }}>
                  {/* Outer glow ring */}
                  <Box
                    sx={{
                      width: 216,
                      height: 216,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #00B4D8, #00F5D4)',
                      p: '3px',
                      boxShadow: '0 0 50px rgba(0,180,216,0.4), 0 0 80px rgba(0,245,212,0.15)',
                      animation: 'rotateRing 6s linear infinite',
                      '@keyframes rotateRing': {
                        '0%': { boxShadow: '0 0 50px rgba(0,180,216,0.4), 0 0 80px rgba(0,245,212,0.15)' },
                        '50%': { boxShadow: '0 0 60px rgba(0,245,212,0.5), 0 0 100px rgba(0,180,216,0.2)' },
                        '100%': { boxShadow: '0 0 50px rgba(0,180,216,0.4), 0 0 80px rgba(0,245,212,0.15)' },
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src="/aymane.jpg"
                      alt="Aymane Bouchbih — Ingénieur Fullstack"
                      sx={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        display: 'block',
                        border: (theme) => `3px solid ${theme.palette.mode === 'dark' ? '#0D1526' : '#FFFFFF'}`, 
                      }}
                    />
                  </Box>
                  {/* Floating badge */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      background: 'linear-gradient(135deg, #00B4D8, #00F5D4)',
                      borderRadius: '50%',
                      width: 44,
                      height: 44,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                      boxShadow: '0 0 15px rgba(0,180,216,0.5)',
                    }}
                  >
                    💻
                  </Box>
                </Box>

                {/* Info items */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, width: '100%', maxWidth: 260 }}>
                  {infoItems.map((item, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        p: 1.5,
                        borderRadius: 2,
                        background: (theme) => theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.05)' : '#F8FAFC',
                        border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.12)' : '#E2E8F0'}`,
                      }}
                    >
                      <Box sx={{ color: '#00B4D8', display: 'flex', flexShrink: 0 }}>{item.icon}</Box>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', fontSize: '0.8rem', wordBreak: 'break-word' }}
                      >
                        {item.text}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </motion.div>
          </Grid>

          {/* Right: Bio */}
          <Grid size={{ xs: 12, md: 8 }}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <Box
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: 3,
                  background: (theme) => theme.palette.mode === 'dark' ? 'rgba(17,24,39,0.8)' : 'rgba(255,255,255,0.95)',
                  boxShadow: (theme) => theme.palette.mode === 'dark' ? 'none' : '0 8px 32px rgba(0,0,0,0.08)',
                  border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.12)' : '#E2E8F0'}`,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '0.8rem',
                    color: '#00B4D8',
                    mb: 2,
                    letterSpacing: '0.05em',
                  }}
                >
                  {'// about.js'}
                </Typography>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}
                >
                  Ingénieur Fullstack Passionné
                </Typography>

                <Typography
                  variant="body1"
                  sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.9 }}
                >
                  Ingénieur Fullstack passionné par le développement d'applications web robustes
                  et performantes. Je combine une expertise approfondie en{' '}
                  <Box component="span" sx={{ color: '#00B4D8', fontWeight: 600 }}>backend Java/Spring Boot</Box>{' '}
                  avec une maîtrise du{' '}
                  <Box component="span" sx={{ color: '#00F5D4', fontWeight: 600 }}>frontend React.js</Box>,
                  tout en intégrant les meilleures pratiques{' '}
                  <Box component="span" sx={{ color: '#00B4D8', fontWeight: 600 }}>DevOps & CI/CD</Box>.
                </Typography>

                <Typography
                  variant="body1"
                  sx={{ color: 'text.secondary', mb: 3.5, lineHeight: 1.9 }}
                >
                  Avec des expériences significatives chez{' '}
                  <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>INWI</Box>,{' '}
                  <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>GTEL</Box> et{' '}
                  <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>ONEE</Box>,
                  j'ai développé des solutions end-to-end : de la conception d'architectures microservices
                  à la mise en place de pipelines CI/CD automatisés avec Docker et Azure DevOps.
                </Typography>

                <Divider sx={{ borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.12)' : '#E2E8F0', mb: 3 }} />

                {/* Chip tags */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {chips.map((chip) => (
                    <motion.div
                      key={chip}
                      whileHover={{ scale: 1.08, y: -2 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Chip
                        label={chip}
                        variant="outlined"
                        size="small"
                        sx={{ fontFamily: '"Fira Code", monospace', fontSize: '0.72rem' }}
                      />
                    </motion.div>
                  ))}
                </Box>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
