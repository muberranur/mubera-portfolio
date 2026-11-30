import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
} from '@mui/material'
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined'

const projects = [
  {
    title: 'Gate Management',
    description:
      'Kullanıcıların belirli kapılar üzerinden erişim yetkilerini yönetmek amacıyla geliştirilen yönetim paneli. Kapı ekleme, kullanıcı yetkilendirme, tüm kullanıcıları yetkilendirme ve yetkileri kaldırma işlemleri gerçekleştirildi.',
    technologies: ['React', 'Material UI', 'Java', 'Spring Boot', 'REST API'],
  },
  {
    title: 'Role Management',
    description:
      'Rol ve yetki yönetimi süreçlerini kolaylaştıran bir yönetim paneli. Roller, sayfalar ve işlem bazlı yetkilendirme yapıları üzerinde çalışılarak kullanıcı erişimlerinin yönetilmesi hedeflendi.',
    technologies: ['React', 'Material UI', 'Java', 'Spring Boot', 'PostgreSQL'],
  },
  {
    title: 'Remote Config',
    description:
      'Kullanıcı bazlı ve genel uygulama ayarlarının yönetildiği bir arayüz. Uygulama özelliklerinin yapılandırılması, kullanıcı ayarlarının düzenlenmesi ve genel ayarların uygulanması için arayüz geliştirmeleri gerçekleştirildi.',
    technologies: ['React', 'Material UI', 'REST API'],
  },
  {
    title: 'EngiLink',
    description:
      'Mühendislerin iletişim kurmasını, bilgi paylaşmasını ve profesyonel etkileşimlerini desteklemesini amaçlayan sosyal platform. Mezuniyet projesi kapsamında frontend ve backend geliştirme süreçlerinde çalışıldı.',
    technologies: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'ChildSite',
    description:
      'Çocukların eğitim süreçlerini desteklemek amacıyla geliştirilen Android uygulaması. Mobil uygulama geliştirme ve Firebase entegrasyonu üzerine çalışıldı.',
    technologies: ['Java', 'Android', 'Firebase'],
  },
]

function Projects() {
  return (
    <Container maxWidth="lg">
      <Box className="page-section">
        <Typography variant="h2" className="section-title">
          Projeler
        </Typography>

        <Typography className="about-description">
          Yazılım geliştirme sürecinde edindiğim deneyimleri
          yansıtan projelerim.
        </Typography>

        <Box className="projects-grid">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="project-card"
              elevation={0}
            >
              <CardContent>
                <Box className="project-icon">
                  <CodeOutlinedIcon />
                </Box>

                <Typography variant="h5" className="project-title">
                  {project.title}
                </Typography>

                <Typography className="project-description">
                  {project.description}
                </Typography>

                <Stack
                  direction="row"
                  sx={{ flexWrap: 'wrap', gap: 1 }}
                  className="project-technologies"
                >
                  {project.technologies.map((technology) => (
                    <Chip
                      key={technology}
                      label={technology}
                      className="project-chip"
                    />
                  ))}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Container>
  )
}

export default Projects