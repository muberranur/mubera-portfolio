import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
} from '@mui/material'
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined'

const educationTopics = [
  'Yazılım Geliştirme',
  'Veritabanı Sistemleri',
  'Web Teknolojileri',
  'Algoritmalar',
]

function Education() {
  return (
    <Container maxWidth="lg">
      <Box className="page-section">
        <Typography variant="h2" className="section-title">
          Eğitim
        </Typography>

        <Card
          sx={{
            backgroundColor: '#151b35',
            color: 'white',
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: 'center' }}
            >
              <SchoolOutlinedIcon
                sx={{ fontSize: 45, color: '#8b7cff' }}
              />

              <Box>
                <Typography variant="h5" fontWeight="bold">
                  Hasan Kalyoncu Üniversitesi
                </Typography>

                <Typography sx={{ color: '#8b7cff', mt: 1 }}>
                  Yazılım Mühendisliği
                </Typography>
              </Box>
            </Stack>

            <Typography
              sx={{ color: '#b6bdd1', mt: 3, lineHeight: 1.8 }}
            >
              Yazılım mühendisliği eğitimi kapsamında yazılım geliştirme,
              algoritma tasarımı, veri yapıları, veritabanı sistemleri
              ve web teknolojileri alanlarında akademik temel edindim.
            </Typography>

            <Stack
              direction="row"
              gap={1}
              sx={{ mt: 3, flexWrap: 'wrap' }}
            >
              {educationTopics.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  sx={{
                    color: 'white',
                    backgroundColor: '#29234f',
                  }}
                />
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Container>
  )
}

export default Education