import React from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent,
} from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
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

const certifications = [
  {
    id: 'salesforce',
    emoji: '☁️',
    title: 'Salesforce Trailhead',
    subtitle: 'Admin & Dev CRM',
    issuer: 'Salesforce',
    color: '#00B4D8',
    description: 'Certification en administration et développement CRM Salesforce. Maîtrise des objets, workflows, Apex et Visualforce.',
  },
  {
    id: 'docker',
    emoji: '🐳',
    title: 'Docker & Kubernetes MasterClass',
    subtitle: 'Container Orchestration',
    issuer: 'Udemy',
    color: '#00F5D4',
    description: 'Formation complète sur la containerisation avec Docker et l\'orchestration avec Kubernetes. Deployments, Services, Ingress et Helm.',
  },
  {
    id: 'cloud',
    emoji: '🌐',
    title: 'Cloud and Agile Foundations',
    subtitle: 'Cloud Computing & Agile',
    issuer: 'IBM / Coursera',
    color: '#7C3AED',
    description: 'Fondamentaux du Cloud Computing (IaaS, PaaS, SaaS) et des méthodologies Agile : Scrum, Kanban, et gestion de projet.',
  },
  {
    id: 'git',
    emoji: '🔀',
    title: 'Introduction to Git and GitHub',
    subtitle: 'Version Control',
    issuer: 'Google / Coursera',
    color: '#F59E0B',
    description: 'Maîtrise de Git pour le versioning, les branches, les merges, les pull requests et la collaboration avec GitHub.',
  },
];

export default function Certifications() {
  const [ref, inView] = useInView(0.05);

  return (
    <Box
      id="certifications"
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
          <SectionTitle subtitle="// mes formations">Certifications</SectionTitle>
        </motion.div>

        <Grid container spacing={3}>
          {certifications.map((cert, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={cert.id}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    background: (theme) => `linear-gradient(160deg, ${theme.palette.mode === 'dark' ? 'rgba(17,24,39,0.98)' : 'rgba(255,255,255,0.98)'} 0%, ${cert.color}08 100%)`,
                    border: `1px solid ${cert.color}22`,
                    borderRadius: 3,
                    transition: 'all 0.35s ease',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: (theme) => theme.palette.mode === 'dark' ? 'none' : '0 8px 32px rgba(0,0,0,0.06)',
                    '&:hover': {
                      border: `1px solid ${cert.color}55`,
                      boxShadow: (theme) => theme.palette.mode === 'dark' ? `0 8px 32px ${cert.color}22` : `0 8px 32px ${cert.color}33`,
                    },
                  }}
                >
                  {/* Decorative corner */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: 80,
                      height: 80,
                      background: `radial-gradient(circle at top right, ${cert.color}18, transparent 70%)`,
                      borderRadius: '0 12px 0 0',
                    }}
                  />

                  <CardContent sx={{ p: 3 }}>
                    {/* Header */}
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: 2.5,
                          background: (theme) => theme.palette.mode === 'dark' ? `${cert.color}18` : '#F1F5F9',
                          border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${cert.color}22` : '1px solid #E2E8F0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.75rem',
                        }}
                      >
                        {cert.emoji}
                      </Box>
                      <VerifiedIcon sx={{ color: cert.color, fontSize: 20, mt: 0.5, opacity: 0.8 }} />
                    </Box>

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: 'text.primary',
                        fontSize: '0.95rem',
                        mb: 0.5,
                        lineHeight: 1.4,
                      }}
                    >
                      {cert.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: '"Fira Code", monospace',
                        fontSize: '0.72rem',
                        color: cert.color,
                        mb: 0.5,
                        fontWeight: 500,
                      }}
                    >
                      {cert.subtitle}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: '"Fira Code", monospace',
                        fontSize: '0.68rem',
                        color: 'text.secondary',
                        mb: 2,
                        letterSpacing: '0.03em',
                      }}
                    >
                      {cert.issuer}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.8rem',
                        lineHeight: 1.7,
                      }}
                    >
                      {cert.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
