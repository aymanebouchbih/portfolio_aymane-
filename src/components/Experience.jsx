import React from 'react';
import {
  Box, Container, Typography, Chip,
} from '@mui/material';
import {
  Timeline, TimelineItem, TimelineSeparator, TimelineConnector,
  TimelineContent, TimelineDot, TimelineOppositeContent,
} from '@mui/lab';
import WorkIcon from '@mui/icons-material/Work';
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

const experiences = [
  {
    id: 'freelance',
    role: 'Ingénieur Fullstack Freelance',
    company: 'Freelance',
    period: 'Jan. 2025 — Présent',
    type: 'Freelance',
    color: '#00F5D4',
    bullets: [
      'Développement d\'applications web fullstack avec Spring Boot & React.js',
      'Mise en place de l\'authentification sécurisée via JWT et OAuth2',
      'Containerisation des services avec Docker et déploiement sur Azure DevOps',
      'Architecture microservices avec Spring Cloud et API Gateway',
    ],
    techs: ['Spring Boot', 'React.js', 'JWT', 'OAuth2', 'Docker', 'Azure DevOps'],
  },
  {
    id: 'inwi',
    role: 'Ingénieur Fullstack',
    company: 'INWI',
    period: 'Mars — Août 2024',
    type: 'Stage PFE',
    color: '#00B4D8',
    bullets: [
      'Développement du catalogue produits digital (B2B/B2C) avec Spring Boot et React.js',
      'Mise en place d\'un pipeline CI/CD complet avec Jenkins et Docker',
      'Intégration d\'APIs Python pour l\'analyse des données produits',
      'Optimisation des performances backend avec Spring Cache et Redis',
    ],
    techs: ['Java', 'Spring Boot', 'React.js', 'Python', 'Docker', 'Jenkins', 'CI/CD'],
  },
  {
    id: 'gtel',
    role: 'Développeur Fullstack',
    company: 'GTEL',
    period: 'Juil. — Sept. 2023',
    type: 'Stage',
    color: '#7C3AED',
    bullets: [
      'Développement d\'une application de suivi en temps réel des livraisons',
      'Interface interactive avec Vue.js et TypeScript pour la gestion des tournées',
      'Backend Laravel avec API REST pour la gestion des chauffeurs et colis',
      'Intégration Google Maps API pour la géolocalisation en temps réel',
    ],
    techs: ['Laravel', 'Vue.js', 'TypeScript', 'REST API', 'Google Maps API'],
  },
  {
    id: 'onee',
    role: 'Développeur Java',
    company: 'ONEE',
    period: 'Juil. — Sept. 2022',
    type: 'Stage',
    color: '#F59E0B',
    bullets: [
      'Développement d\'une application desktop de gestion du parc informatique',
      'Architecture MVC avec Java/Spring Boot et interface Swing/JavaFX',
      'Base de données relationnelle MySQL avec Hibernate ORM',
      'Génération de rapports PDF et exports Excel pour l\'inventaire',
    ],
    techs: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'JavaFX'],
  },
];

export default function Experience() {
  const [ref, inView] = useInView(0.05);

  return (
    <Box
      id="experience"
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
          <SectionTitle subtitle="// mon parcours">Expériences</SectionTitle>
        </motion.div>

        <Timeline position="alternate" sx={{ p: 0 }}>
          {experiences.map((exp, index) => (
            <TimelineItem key={exp.id}>
              <TimelineOppositeContent
                sx={{
                  display: { xs: 'none', md: 'flex' },
                  flexDirection: 'column',
                  justifyContent: 'center',
                  py: 2,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <Typography
                    sx={{
                      fontFamily: '"Fira Code", monospace',
                      fontSize: '0.8rem',
                      color: (theme) => theme.palette.mode === 'dark' ? exp.color : '#475569',
                      fontWeight: 500,
                    }}
                  >
                    {exp.period}
                  </Typography>
                  <Chip
                    label={exp.type}
                    size="small"
                    sx={{
                      mt: 0.75,
                      fontFamily: '"Fira Code", monospace',
                      fontSize: '0.65rem',
                      height: 22,
                      background: (theme) => theme.palette.mode === 'dark' ? `${exp.color}18` : '#F1F5F9',
                      color: (theme) => theme.palette.mode === 'dark' ? exp.color : '#334155',
                      border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${exp.color}33` : '1px solid #E2E8F0',
                    }}
                  />
                </motion.div>
              </TimelineOppositeContent>

              <TimelineSeparator>
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.15 + 0.1 }}
                >
                  <TimelineDot
                    sx={{
                      background: (theme) => theme.palette.mode === 'dark' ? exp.color : '#00B4D8',
                      boxShadow: (theme) => theme.palette.mode === 'dark' ? `0 0 16px ${exp.color}88` : '0 4px 12px rgba(0,180,216,0.3)',
                      border: 'none',
                      p: 1,
                    }}
                  >
                    <WorkIcon sx={{ fontSize: 16, color: (theme) => theme.palette.mode === 'dark' ? '#0A0F1E' : '#FFFFFF' }} />
                  </TimelineDot>
                </motion.div>
                {index < experiences.length - 1 && (
                  <TimelineConnector
                    sx={{
                      background: (theme) => theme.palette.mode === 'dark' 
                        ? 'linear-gradient(180deg, rgba(0,180,216,0.4), rgba(0,180,216,0.1))' 
                        : 'linear-gradient(180deg, #CBD5E1, #E2E8F0)',
                      width: 2,
                    }}
                  />
                )}
              </TimelineSeparator>

              <TimelineContent sx={{ py: 2, px: { xs: 1, md: 2 } }}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.05 }}
                >
                  <Box
                    sx={{
                      p: { xs: 2.5, md: 3 },
                      borderRadius: 3,
                      background: (theme) => theme.palette.mode === 'dark' ? 'rgba(17,24,39,0.9)' : 'rgba(255,255,255,0.95)',
                  boxShadow: (theme) => theme.palette.mode === 'dark' ? 'none' : '0 8px 32px rgba(0,0,0,0.08)',
                      border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${exp.color}22` : '1px solid #E2E8F0',
                      backdropFilter: 'blur(10px)',
                      transition: 'all 0.35s ease',
                      '&:hover': {
                        border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${exp.color}55` : '1px solid #CBD5E1',
                        boxShadow: (theme) => theme.palette.mode === 'dark' ? `0 8px 32px ${exp.color}18` : '0 8px 32px rgba(0,0,0,0.1)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    {/* Mobile period badge */}
                    <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1, mb: 1.5, flexWrap: 'wrap' }}>
                      <Chip
                        label={exp.period}
                        size="small"
                        sx={{
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.65rem',
                          height: 22,
                          background: (theme) => theme.palette.mode === 'dark' ? `${exp.color}18` : '#F1F5F9',
                          color: (theme) => theme.palette.mode === 'dark' ? exp.color : '#334155',
                          border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${exp.color}33` : '1px solid #E2E8F0',
                        }}
                      />
                      <Chip
                        label={exp.type}
                        size="small"
                        sx={{
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.65rem',
                          height: 22,
                          background: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#F1F5F9',
                          color: (theme) => theme.palette.mode === 'dark' ? 'text.secondary' : '#334155',
                          border: (theme) => theme.palette.mode === 'dark' ? 'none' : '1px solid #E2E8F0',
                        }}
                      />
                    </Box>

                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5, fontSize: '1rem' }}
                    >
                      {exp.role}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: '"Fira Code", monospace',
                        fontSize: '0.8rem',
                        color: (theme) => theme.palette.mode === 'dark' ? exp.color : '#00B4D8',
                        mb: 2,
                        fontWeight: 600,
                      }}
                    >
                      @ {exp.company}
                    </Typography>

                    <Box component="ul" sx={{ pl: 2, mb: 2.5 }}>
                      {exp.bullets.map((b, i) => (
                        <Box
                          component="li"
                          key={i}
                          sx={{ mb: 0.75, color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.7 }}
                        >
                          {b}
                        </Box>
                      ))}
                    </Box>

                    {/* Tech chips */}
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                      {exp.techs.map((tech) => (
                        <Chip
                          key={tech}
                          label={tech}
                          size="small"
                          sx={{
                            fontFamily: '"Fira Code", monospace',
                            fontSize: '0.68rem',
                            height: 24,
                            background: (theme) => theme.palette.mode === 'dark' ? `${exp.color}12` : '#F1F5F9',
                            color: (theme) => theme.palette.mode === 'dark' ? exp.color : '#334155',
                            border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${exp.color}2a` : '1px solid #E2E8F0',
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                </motion.div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </Box>
  );
}
