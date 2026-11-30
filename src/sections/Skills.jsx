import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
} from '@mui/material'

import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined'
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <CodeOutlinedIcon />,
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Material UI'],
  },
  {
    title: 'Backend Development',
    icon: <SettingsOutlinedIcon />,
    skills: ['Java', 'Spring Boot', 'Node.js', 'REST API'],
  },
  {
    title: 'Database',
    icon: <StorageOutlinedIcon />,
    skills: ['PostgreSQL', 'MongoDB', 'SQL'],
  },
  {
    title: 'Tools & Technologies',
    icon: <SettingsOutlinedIcon />,
    skills: ['Git', 'GitLab', 'GitHub', 'Docker', 'IntelliJ IDEA', 'VS Code'],
  },
]

function Skills() {
  return (
    <Container maxWidth="lg">
      <Box className="page-section">
        <Typography variant="h2" className="section-title">
          Yetenekler
        </Typography>

        <Box className="skills-grid">
          {skillCategories.map((category) => (
            <Card
              key={category.title}
              className="skill-card"
              elevation={0}
            >
              <CardContent>
                <Box className="skill-card-header">
                  <Box className="skill-icon">
                    {category.icon}
                  </Box>

                  <Typography variant="h6">
                    {category.title}
                  </Typography>
                </Box>

                <Box className="skill-chip-list">
                  {category.skills.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      className="skill-chip"
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Container>
  )
}

export default Skills