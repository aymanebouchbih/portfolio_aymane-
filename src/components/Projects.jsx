import React from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent,
  CardActions, Button, Chip, IconButton,
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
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

const projects = [
  {
    id: 'parc',
    title: 'Gestion de Parc Informatique',
    description:
      'Application web complète pour la gestion et le suivi des équipements informatiques d\'une entreprise. Inventaire en temps réel, assignation des actifs, et génération de rapports détaillés.',
    emoji: '🖥️',
    color: '#00B4D8',
    techs: ['Java', 'Spring Boot', 'MySQL', 'Bootstrap', 'Hibernate'],
    github: 'https://github.com/aymanebouchbih',
    featured: false,
  },
  {
    id: 'stock',
    title: 'Gestion de Stock',
    description:
      'Système de gestion de stock moderne avec tableau de bord analytique, alertes de seuil, gestion des fournisseurs et historique des mouvements. Déployé en conteneurs Docker.',
    emoji: '📦',
    color: '#00F5D4',
    techs: ['Spring Boot', 'React.js', 'PostgreSQL', 'Docker', 'Redux'],
    github: 'https://github.com/aymanebouchbih',
    featured: true,
  },
  {
    id: 'ecommerce',
    title: 'Plateforme E-Commerce',
    description:
      'Site e-commerce fullstack avec gestion des produits, panier, paiement sécurisé et tableau de bord admin. Authentification JWT avec rôles et permissions granulaires.',
    emoji: '🛒',
    color: '#7C3AED',
    techs: ['Spring Boot', 'React.js', 'JWT', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/aymanebouchbih',
    featured: true,
  },
  {
    id: 'portfolio',
    title: 'Portfolio Interactif',
    description:
      'Portfolio personnel moderne développé avec React.js et TypeScript, animations Framer Motion, thème dark futuriste et design système cohérent avec Material UI.',
    emoji: '🚀',
    color: '#F59E0B',
    techs: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/aymanebouchbih',
    featured: false,
  },
];

export default function Projects() {
  const [ref, inView] = useInView(0.05);

  return (
    <Box
      id="projects"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(180deg, #0D1526 0%, #0A0F1E 100%)' : 'linear-gradient(180deg, #FFFFFF 0%, #F0F4F8 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          right: '-5%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,245,212,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          left: '-5%',
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,180,216,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle subtitle="// mes réalisations">Projets</SectionTitle>
        </motion.div>

        <Grid container spacing={3}>
          {projects.map((project, index) => (
            <Grid size={{ xs: 12, sm: 6 }} key={project.id}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                style={{ height: '100%' }}
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  style={{ height: '100%' }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      background: (theme) => theme.palette.mode === 'dark' ? 'rgba(17,24,39,0.95)' : 'rgba(255,255,255,0.95)',
                  boxShadow: (theme) => theme.palette.mode === 'dark' ? 'none' : '0 8px 32px rgba(0,0,0,0.08)',
                      border: `1px solid ${project.color}22`,
                      borderRadius: 3,
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.35s ease',
                      '&:hover': {
                        border: `1px solid ${project.color}66`,
                        boxShadow: `0 12px 40px ${project.color}20, 0 4px 16px rgba(0,0,0,0.5)`,
                      },
                    }}
                  >
                    {/* Featured badge */}
                    {project.featured && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          px: 1.5,
                          py: 0.25,
                          borderRadius: 10,
                          background: (theme) => theme.palette.mode === 'dark' ? `${project.color}22` : '#F1F5F9',
                          border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${project.color}44` : '1px solid #E2E8F0',
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: '"Fira Code", monospace',
                            fontSize: '0.62rem',
                            color: (theme) => theme.palette.mode === 'dark' ? project.color : '#475569',
                            letterSpacing: '0.08em',
                          }}
                        >
                          ✦ FEATURED
                        </Typography>
                      </Box>
                    )}

                    {/* Top gradient bar */}
                    <Box
                      sx={{
                        height: 4,
                        background: `linear-gradient(90deg, ${project.color}, ${project.color}66)`,
                      }}
                    />

                    <CardContent sx={{ p: 3, flexGrow: 1 }}>
                      {/* Emoji icon */}
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 52,
                          height: 52,
                          borderRadius: 2.5,
                          background: (theme) => theme.palette.mode === 'dark' ? `${project.color}18` : '#F1F5F9',
                          fontSize: '1.75rem',
                          mb: 2.5,
                          border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${project.color}22` : '1px solid #E2E8F0',
                        }}
                      >
                        {project.emoji}
                      </Box>

                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary', fontSize: '1.05rem' }}
                      >
                        {project.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.75, fontSize: '0.875rem' }}
                      >
                        {project.description}
                      </Typography>

                      {/* Tech chips */}
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                        {project.techs.map((tech) => (
                          <Chip
                            key={tech}
                            label={tech}
                            size="small"
                            sx={{
                              fontFamily: '"Fira Code", monospace',
                              fontSize: '0.68rem',
                              height: 24,
                              background: (theme) => theme.palette.mode === 'dark' ? `${project.color}12` : '#F1F5F9',
                              color: (theme) => theme.palette.mode === 'dark' ? project.color : '#334155',
                              border: (theme) => theme.palette.mode === 'dark' ? `1px solid ${project.color}2a` : '1px solid #E2E8F0',
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>

                    <CardActions sx={{ px: 3, pb: 3, pt: 0, gap: 1 }}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<GitHubIcon fontSize="small" />}
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        id={`project-github-${project.id}`}
                        sx={{
                          borderColor: `${project.color}44`,
                          color: project.color,
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontSize: '0.8rem',
                          py: 0.75,
                          '&:hover': {
                            borderColor: project.color,
                            background: `${project.color}10`,
                          },
                        }}
                      >
                        GitHub
                      </Button>
                    </CardActions>
                  </Card>
                </motion.div>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
