import React from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent, Chip,
} from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import WebIcon from '@mui/icons-material/Web';
import SecurityIcon from '@mui/icons-material/Security';
import DatabaseIcon from '@mui/icons-material/TableChart';
import CloudIcon from '@mui/icons-material/Cloud';
import GroupsIcon from '@mui/icons-material/Groups';
import { motion } from 'framer-motion';

const useInView = (threshold = 0.1) => {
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

const categories = [
  {
    id: 'backend',
    icon: <StorageIcon />,
    title: 'Backend',
    color: '#00B4D8',
    gradient: 'linear-gradient(135deg, rgba(0,180,216,0.15), rgba(0,180,216,0.05))',
    skills: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'Node.js', 'PHP', 'Laravel'],
  },
  {
    id: 'frontend',
    icon: <WebIcon />,
    title: 'Frontend',
    color: '#00F5D4',
    gradient: 'linear-gradient(135deg, rgba(0,245,212,0.15), rgba(0,245,212,0.05))',
    skills: ['React.js', 'Redux', 'TypeScript', 'Angular', 'Vue.js', 'Tailwind CSS'],
  },
  {
    id: 'api',
    icon: <SecurityIcon />,
    title: 'API & Sécurité',
    color: '#7C3AED',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(124,58,237,0.05))',
    skills: ['REST API', 'JWT', 'OAuth2', 'Swagger', 'API Gateway'],
  },
  {
    id: 'databases',
    icon: <DatabaseIcon />,
    title: 'Bases de Données',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
  },
  {
    id: 'devops',
    icon: <CloudIcon />,
    title: 'DevOps & Cloud',
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(236,72,153,0.05))',
    skills: ['Docker', 'Kubernetes', 'Azure DevOps', 'Jenkins', 'Git', 'GitHub Actions'],
  },
  {
    id: 'methods',
    icon: <GroupsIcon />,
    title: 'Méthodes',
    color: '#10B981',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(16,185,129,0.05))',
    skills: ['Agile SCRUM', 'Cycle en V', 'TDD', 'Clean Architecture'],
  },
];

export default function Skills() {
  const [ref, inView] = useInView(0.05);

  return (
    <Box
      id="skills"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(180deg, #0D1526 0%, #0A0F1E 100%)' : 'linear-gradient(180deg, #FFFFFF 0%, #F0F4F8 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,180,216,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle subtitle="// mes expertises">Compétences</SectionTitle>
        </motion.div>

        <Grid container spacing={3}>
          {categories.map((cat, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={cat.id}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    background: (theme) => theme.palette.mode === 'dark' ? cat.gradient : '#FFFFFF',
                    border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${cat.color}22` : `1px solid rgba(0,0,0,0.08)`,
                    borderRadius: 3,
                    transition: 'all 0.35s ease',
                    cursor: 'default',
                    boxShadow: (theme) => theme.palette.mode === 'dark' ? 'none' : '0 4px 20px rgba(0,0,0,0.04)',
                    '&:hover': {
                      border: `1px solid ${cat.color}55`,
                      boxShadow: (theme) => theme.palette.mode === 'dark' 
                        ? `0 8px 32px ${cat.color}22, 0 2px 8px rgba(0,0,0,0.4)`
                        : `0 8px 32px ${cat.color}22, 0 2px 8px rgba(0,0,0,0.05)`,
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    {/* Card header */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                      <Box
                        sx={{
                          p: 1,
                          borderRadius: 2,
                          background: (theme) => theme.palette.mode === 'dark' ? `${cat.color}22` : '#F1F5F9',
                          color: (theme) => theme.palette.mode === 'dark' ? cat.color : '#0F172A',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {cat.icon}
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, color: 'text.primary', fontSize: '1rem' }}
                      >
                        {cat.title}
                      </Typography>
                    </Box>

                    {/* Skill chips */}
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                      {cat.skills.map((skill) => (
                        <motion.div
                          key={skill}
                          whileHover={{ scale: 1.08, y: -1 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                        >
                          <Chip
                            label={skill}
                            size="small"
                            sx={{
                              fontFamily: '"Fira Code", monospace',
                              fontSize: '0.7rem',
                              height: 26,
                              background: (theme) => theme.palette.mode === 'dark' ? `${cat.color}18` : '#F1F5F9',
                              color: (theme) => theme.palette.mode === 'dark' ? cat.color : '#334155',
                              border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${cat.color}33` : '1px solid #E2E8F0',
                              '&:hover': {
                                background: (theme) => theme.palette.mode === 'dark' ? `${cat.color}30` : '#E2E8F0',
                              },
                            }}
                          />
                        </motion.div>
                      ))}
                    </Box>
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
