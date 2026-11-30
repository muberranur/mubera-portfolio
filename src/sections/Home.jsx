import {
  Box,
  Typography,
  Button,
  Stack,
  Container,
  IconButton,
} from '@mui/material'

import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import DownloadIcon from '@mui/icons-material/Download'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import { motion } from 'framer-motion'
import profilePhoto from '../assets/profile.jpg'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

const socialLinks = [
  {
    icon: <GitHubIcon />,
    label: 'GitHub',
    href: 'https://github.com/muberranur',
  },
  {
    icon: <LinkedInIcon />,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
  },
  {
    icon: <EmailOutlinedIcon />,
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=muberranuracik@gmail.com',
  },
]

function Home() {
  return (
    <Container maxWidth="lg">
      <Box className="hero-section">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Box className="hero-eyebrow-wrapper">
              <Box className="hero-status-dot" />
              <Typography className="hero-eyebrow">
                SOFTWARE ENGINEER
              </Typography>
            </Box>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Typography className="hero-title">
              Müberra Nur <span>Açık.</span>
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Typography className="hero-role">
              Full Stack Developer
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Typography className="hero-description">
              Modern web teknolojileriyle kullanıcı odaklı ve işlevsel
              uygulamalar geliştirmeye ilgi duyan bir yazılım mühendisiyim.
              Java, Spring Boot ve React teknolojileriyle kendimi geliştirmeye
              ve yeni projeler üretmeye devam ediyorum.
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Stack direction="row" spacing={2} className="hero-buttons">
              <Button
                variant="contained"
                href="#projects"
                endIcon={<ArrowForwardIcon />}
              >
                Projelerim
              </Button>

              <Button
                variant="outlined"
                href="/cv-en.pdf"
                target="_blank"
                rel="noopener noreferrer"
                endIcon={<DownloadIcon />}
              >
                CV'yi İndir
              </Button>
            </Stack>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Stack direction="row" spacing={2} className="hero-socials">
              {socialLinks.map((item) => (
                <IconButton
                  key={item.label}
                  className="social-button"
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                >
                  {item.icon}
                </IconButton>
              ))}
            </Stack>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Box className="hero-glow" />

          <motion.div
            className="profile-image-container"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <img
              src={profilePhoto}
              alt="Müberra Nur Açık"
              className="profile-image"
            />
          </motion.div>
        </motion.div>
      </Box>
    </Container>
  )
}

export default Home