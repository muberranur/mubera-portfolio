import {
  Box,
  Container,
  Typography,
  Paper,
  Chip,
} from '@mui/material'
import WorkOutlineIcon from '@mui/icons-material/WorkOutlined'

const technologies = [
  'React',
  'Material UI',
  'JavaScript',
  'Java',
  'Spring Boot',
  'PostgreSQL',
  'REST API',
  'Git',
  'GitLab',
]

function Experience() {
  return (
    <Container maxWidth="lg">
      <Box className="experience-section">
        <Typography variant="h2" className="section-title">
          Deneyim
        </Typography>

        <Paper
          elevation={0}
          className="experience-card"
          sx={{
            backgroundColor: '#151b35',
            backgroundImage: 'none',
            color: '#ffffff',
            border: '1px solid rgba(139, 124, 255, 0.2)',
            borderRadius: '20px',
            padding: '35px',
            boxShadow: 'none',
          }}
        >
          <Box className="experience-header">
            <Box className="experience-icon">
              <WorkOutlineIcon />
            </Box>

            <Box>
              <Typography variant="h5" className="experience-role">
                Full Stack Developer Intern
              </Typography>

              <Typography className="experience-company">
                Ordulu Teknoloji – Ulak Team
              </Typography>
            </Box>
          </Box>

          <Typography className="experience-description">
            Staj sürecimde React, Material UI, Java, Spring Boot
            ve PostgreSQL teknolojilerini kullanarak web tabanlı
            yönetim sistemlerinin geliştirilmesine katkıda bulundum.
          </Typography>

          <Typography className="experience-description">
            Kullanıcı yönetimi, rol ve yetkilendirme işlemleri,
            kapı yönetimi ve uygulama konfigürasyonları gibi
            farklı modüller üzerinde çalıştım. Frontend geliştirme,
            REST API entegrasyonları ve backend süreçleri hakkında
            pratik deneyim kazandım.
          </Typography>

          <Box className="experience-technologies">
            <Typography className="experience-detail-title">
              Teknolojiler
            </Typography>

            <Box className="technology-list">
              {technologies.map((technology) => (
                <Chip
                  key={technology}
                  label={technology}
                  className="technology-chip"
                />
              ))}
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  )
}

export default Experience