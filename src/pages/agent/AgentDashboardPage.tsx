import { Link as RouterLink } from 'react-router-dom'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import EventSeatIcon from '@mui/icons-material/EventSeat'
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner'
import FactCheckIcon from '@mui/icons-material/FactCheck'

export function AgentDashboardPage() {
  return (
    <Stack spacing={2}>
      <Typography variant="h5" sx={{ fontWeight: 800 }}>
        Today
      </Typography>
      <Typography color="text.secondary">Borivali stop · Shift A</Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
          gap: 2,
        }}
      >
        <Card variant="outlined" sx={{ height: '100%' }}>
          <CardContent>
            <EventSeatIcon color="primary" />
            <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>
              14
            </Typography>
            <Typography color="text.secondary">Cash bookings</Typography>
          </CardContent>
        </Card>
        <Card variant="outlined" sx={{ height: '100%' }}>
          <CardContent>
            <FactCheckIcon color="primary" />
            <Typography variant="h4" fontWeight={800} sx={{ mt: 1 }}>
              38
            </Typography>
            <Typography color="text.secondary">Boarding checks</Typography>
          </CardContent>
        </Card>
        <Card variant="outlined" sx={{ height: '100%' }}>
          <CardContent>
            <QrCodeScannerIcon color="primary" />
            <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>
              2
            </Typography>
            <Typography color="text.secondary">Open alerts</Typography>
          </CardContent>
        </Card>
      </Box>

      <Card variant="outlined">
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography sx={{ fontWeight: 700 }}>Next departure</Typography>
            <Chip label="Live" color="success" size="small" />
          </Stack>
          <Typography color="text.secondary">Mumbai → Pune · Volvo B11R</Typography>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            06:30 · Gate 3
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            <Button component={RouterLink} to="/agent/search" variant="contained">
              Book seats
            </Button>
            <Button component={RouterLink} to="/agent/boarding/1" variant="outlined">
              Boarding / manifest (trip 1)
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}
