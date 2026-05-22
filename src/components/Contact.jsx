import React, { useState } from 'react';
import {
  Box, Container, Typography, Grid, Paper, TextField,
  Button, IconButton, Tooltip, Snackbar, Alert,
} from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import SendIcon from '@mui/icons-material/Send';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import { motion } from 'framer-motion';

const useInView = (threshold = 0.05) => {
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

const socialLinks = [
  {
    icon: <LinkedInIcon />,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/aymanebouchbih',
    color: '#0A66C2',
    id: 'contact-linkedin',
  },
  {
    icon: <WhatsAppIcon />,
    label: 'WhatsApp · +212 602 101 339',
    href: 'https://wa.me/212602101339',
    color: '#25D366',
    id: 'contact-whatsapp',
  },
  {
    icon: <EmailIcon />,
    label: 'aymenbouchbih112@gmail.com',
    href: 'mailto:aymenbouchbih112@gmail.com',
    color: '#00B4D8',
    id: 'contact-email',
  },
  {
    icon: <GitHubIcon />,
    label: 'GitHub',
    href: 'https://github.com/aymanebouchbih',
    color: 'text.primary',
    id: 'contact-github',
  },
];

const infoCards = [
  {
    icon: <LocationOnIcon sx={{ color: '#00B4D8' }} />,
    label: 'Localisation',
    value: 'Casablanca, Maroc',
    href: null,
  },
  {
    icon: <PhoneIcon sx={{ color: '#00F5D4' }} />,
    label: 'Téléphone',
    value: '+212 602 101 339',
    href: 'tel:+212602101339',
  },
  {
    icon: <EmailIcon sx={{ color: '#00B4D8' }} />,
    label: 'Email',
    value: 'aymenbouchbih112@gmail.com',
    href: 'mailto:aymenbouchbih112@gmail.com',
  },
];

export default function Contact() {
  const [ref, inView] = useInView(0.05);
  const [formData, setFormData] = useState({ nom: '', email: '', message: '' });
  const [snackOpen, setSnackOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSnackOpen(true);
      setFormData({ nom: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <Box
      id="contact"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(180deg, #0D1526 0%, #0A0F1E 100%)' : 'linear-gradient(180deg, #FFFFFF 0%, #F0F4F8 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: (theme) => theme.palette.mode === 'dark' 
            ? 'radial-gradient(circle, rgba(0,180,216,0.06) 0%, transparent 70%)' 
            : 'none',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle subtitle="// travaillons ensemble">Contact</SectionTitle>
        </motion.div>

        <Grid container spacing={5} alignItems="flex-start">
          {/* Left: Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}
              >
                Travaillons ensemble 🚀
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.9 }}
              >
                Je suis ouvert aux opportunités freelance, CDI ou collaboration sur des projets
                intéressants. N'hésitez pas à me contacter pour discuter de vos besoins.
              </Typography>

              {/* Info cards */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                {infoCards.map((card, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      p: 2,
                      borderRadius: 2,
                      background: (theme) => theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.05)' : '#F8FAFC',
                      border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.12)' : '#E2E8F0'}`,
                    }}
                  >
                    {card.icon}
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.68rem',
                          color: 'text.secondary',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {card.label}
                      </Typography>
                      <Typography
                        sx={{ color: 'text.primary', fontSize: '0.875rem', fontWeight: 500, mt: 0.25 }}
                      >
                        {card.value}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* Social links */}
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                {socialLinks.map((social) => (
                  <Tooltip key={social.id} title={social.label} placement="top">
                    <motion.div whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.95 }}>
                      <IconButton
                        component="a"
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        id={social.id}
                        aria-label={social.label}
                        sx={{
                          background: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#F1F5F9',
                          border: (theme) => theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid #E2E8F0',
                          color: social.color,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            background: (theme) => theme.palette.mode === 'dark' ? `${social.color}18` : '#E2E8F0',
                            border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${social.color}44` : '1px solid #CBD5E1',
                            boxShadow: (theme) => theme.palette.mode === 'dark' ? `0 4px 16px ${social.color}30` : '0 4px 16px rgba(0,0,0,0.08)',
                          },
                        }}
                      >
                        {social.icon}
                      </IconButton>
                    </motion.div>
                  </Tooltip>
                ))}
              </Box>
            </motion.div>
          </Grid>

          {/* Right: Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Paper
                component="form"
                onSubmit={handleSubmit}
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: 3,
                  background: (theme) => theme.palette.mode === 'dark' ? 'rgba(17,24,39,0.95)' : 'rgba(255,255,255,0.95)',
                  boxShadow: (theme) => theme.palette.mode === 'dark' ? 'none' : '0 8px 32px rgba(0,0,0,0.08)',
                  border: (theme) => theme.palette.mode === 'dark' ? '1px solid rgba(0,180,216,0.15)' : '1px solid #E2E8F0',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '0.8rem',
                    color: '#00B4D8',
                    mb: 3,
                    letterSpacing: '0.05em',
                  }}
                >
                  {'// send_message()'}
                </Typography>

                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Nom complet"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      id="contact-input-name"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Adresse email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      id="contact-input-email"
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Message"
                      name="message"
                      multiline
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      id="contact-input-message"
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={loading}
                        endIcon={<SendIcon />}
                        id="contact-submit-btn"
                        sx={{
                          py: 1.5,
                          fontSize: '1rem',
                          mt: 0.5,
                        }}
                      >
                        {loading ? 'Envoi en cours...' : 'Envoyer le message'}
                      </Button>
                    </motion.div>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackOpen(false)}
          severity="success"
          sx={{
            background: (theme) => theme.palette.mode === 'dark' ? '#0D1526' : '#F8FAFC',
            border: '1px solid rgba(0,245,212,0.3)',
            color: 'text.primary',
            '& .MuiAlert-icon': { color: '#00F5D4' },
          }}
        >
          Message envoyé avec succès ! Je vous répondrai bientôt. 🚀
        </Alert>
      </Snackbar>
    </Box>
  );
}
