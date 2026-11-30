import { AppBar, Toolbar, Button, Stack } from '@mui/material'
import { useState, useEffect, useRef } from 'react'

const menuItems = [
  { label: 'Ana Sayfa', path: '#home' },
  { label: 'Hakkımda', path: '#about' },
  { label: 'Deneyim', path: '#experience' },
  { label: 'Eğitim', path: '#education' },
  { label: 'Yetenekler', path: '#skills' },
  { label: 'Projeler', path: '#projects' },
]

function Navbar() {
  const [activeItem, setActiveItem] = useState('#home')
  const isManualScrollRef = useRef(false)
  const scrollTimeoutRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (isManualScrollRef.current) return

      const scrollPosition = window.scrollY + 150

      if (window.scrollY < 120) {
        setActiveItem('#home')
        return
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60

      if (isAtBottom) {
        setActiveItem(menuItems[menuItems.length - 1].path)
        return
      }

      for (let i = menuItems.length - 1; i >= 0; i--) {
        const sectionId = menuItems[i].path.slice(1)
        const section = document.getElementById(sectionId)

        if (section && section.offsetTop <= scrollPosition) {
          setActiveItem(menuItems[i].path)
          return
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimeoutRef.current)
    }
  }, [])

  const handleSelectItem = (path) => {
    setActiveItem(path)
    isManualScrollRef.current = true

    clearTimeout(scrollTimeoutRef.current)

    scrollTimeoutRef.current = setTimeout(() => {
      isManualScrollRef.current = false
    }, 850)
  }

  return (
    <AppBar position="fixed" className="navbar">
      <Toolbar className="toolbar">
        <Stack direction="row" className="nav-links">
          {menuItems.map((item) => (
            <Button
              key={item.path}
              component="a"
              href={item.path}
              className={`nav-button ${
                activeItem === item.path ? 'active' : ''
              }`}
              onClick={() => handleSelectItem(item.path)}
            >
              {item.label}
            </Button>
          ))}
        </Stack>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar