import { Box, Typography } from '@mui/material'

function Footer() {
  return (
    <Box component="footer" className="site-footer">
      <Box className="footer-inner">
        <Typography className="footer-brand">
          Müberra Nur <span>Açık.</span>
        </Typography>

        <Typography className="footer-copy">
          © 2026 Müberra Nur Açık · Tüm hakları saklıdır.
        </Typography>
      </Box>
    </Box>
  )
}

export default Footer