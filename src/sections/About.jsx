import { Box, Container, Typography, Grid, Paper } from '@mui/material'
import CodeIcon from '@mui/icons-material/Code'
import PsychologyIcon from '@mui/icons-material/Psychology'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'

const highlights = [
  {
    icon: <CodeIcon />,
    title: 'Full Stack Development',
    description:
      'Frontend ve backend teknolojileriyle web uygulamalarının farklı katmanlarında geliştirme yapıyorum.',
  },
  {
    icon: <PsychologyIcon />,
    title: 'Analitik Düşünme',
    description:
      'Problemleri analiz ederek işlevsel, sürdürülebilir ve kullanıcı odaklı çözümler üretmeye odaklanıyorum.',
  },
  {
    icon: <RocketLaunchIcon />,
    title: 'Sürekli Öğrenme',
    description:
      'Teknolojik gelişmeleri takip ediyor, teknik yetkinliklerimi geliştirmeye ve yeni teknolojiler öğrenmeye devam ediyorum.',
  },
]

function About() {
  return (
    <Container maxWidth="lg">
      <Box className="about-section">
        <Typography variant="h2" className="section-title">
          Hakkımda
        </Typography>

        <Typography className="about-description">
          Yazılım Mühendisliği eğitimimi tamamladım ve Full Stack
          geliştirme alanında çalışmalar yürütüyorum. React,
          Java, Spring Boot ve PostgreSQL gibi teknolojilerle
          kullanıcı odaklı, sürdürülebilir ve ölçeklenebilir
          web uygulamaları geliştirmeye odaklanıyorum.
        </Typography>

        <Typography className="about-description">
          Geliştirme süreçlerinde frontend, backend ve veritabanı
          katmanlarının birlikte çalışması üzerine deneyim kazandım.
          Staj sürecimde yönetim panelleri, API entegrasyonları,
          kullanıcı yönetimi ve uygulama konfigürasyonları gibi
          farklı geliştirme süreçlerinde görev aldım.
        </Typography>

        <Typography className="about-description">
          Analitik düşünme, problem çözme ve takım çalışmasının
          yazılım geliştirme süreçlerindeki önemine inanıyorum.
          Teknik yetkinliklerimi geliştirmeye, yeni teknolojiler
          öğrenmeye ve nitelikli yazılım çözümleri üretmeye devam ediyorum.
        </Typography>

        <Grid container spacing={3} className="about-highlights">
          {highlights.map((item, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <Paper
                className="about-card"
                elevation={0}
                sx={{
                  backgroundColor: '#151b35',
                  color: 'white',
                }}
              >
                <Box className="about-card-icon">
                  {item.icon}
                </Box>

                <Typography variant="h6">
                  {item.title}
                </Typography>

                <Typography className="about-card-description">
                  {item.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  )
}

export default About