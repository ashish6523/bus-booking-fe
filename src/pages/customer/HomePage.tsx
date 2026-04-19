import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import { alpha, useTheme } from '@mui/material/styles'
import ShieldIcon from '@mui/icons-material/Shield'
import BoltIcon from '@mui/icons-material/Bolt'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'

const FEATURES = [
  {
    icon: BoltIcon,
    title: 'Live seat map',
    body: 'See which seats are free or taken before you pay — no guessing on a full bus.',
  },
  {
    icon: ShieldIcon,
    title: 'Secure checkout',
    body: 'Book online with a clear fare and a safe payment step. You get a confirmation you can trust.',
  },
  {
    icon: SupportAgentIcon,
    title: 'Agents & operators',
    body: 'Staff can sell at counters, check passengers, and run boarding — alongside your online sales.',
  },
] as const

export function HomePage() {
  const theme = useTheme()
  const navigate = useNavigate()
  const [origin, setOrigin] = useState('Mumbai')
  const [destination, setDestination] = useState('Pune')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))

  const onSearch = () => {
    const q = new URLSearchParams({ origin, destination, date })
    navigate(`/search?${q.toString()}`)
  }

  return (
    <Box>
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: (t) =>
            `linear-gradient(135deg, ${t.palette.primary.dark} 0%, ${t.palette.primary.main} 42%, ${alpha(t.palette.secondary.main, 0.35)} 100%)`,
          color: 'primary.contrastText',
          pt: { xs: 6, md: 10 },
          pb: { xs: 10, md: 14 },
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: 0.12,
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Stack spacing={2} sx={{ maxWidth: 720 }}>
            <Chip
              label="Real-time availability"
              sx={{ alignSelf: 'flex-start', bgcolor: alpha('#fff', 0.15), color: 'inherit', fontWeight: 600 }}
            />
            <Typography variant="h2" component="h1" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
              Book intercity buses with seat-level certainty
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.92, fontWeight: 400, maxWidth: 560 }}>
              Search city-to-city routes, choose your seats, pay online, and travel with a ticket you can show on your phone.
            </Typography>
          </Stack>

          <Paper
            elevation={8}
            sx={{
              mt: 4,
              p: { xs: 2, sm: 3 },
              maxWidth: 920,
              borderRadius: 3,
              boxShadow: '0 24px 80px rgba(0,0,0,0.2)',
            }}
          >
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ alignItems: { md: 'flex-end' } }}>
              <TextField
                fullWidth
                label="Origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="City name"
                sx={{ bgcolor: 'background.paper' }}
              />
              <TextField
                fullWidth
                label="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="City name"
                sx={{ bgcolor: 'background.paper' }}
              />
              <TextField
                fullWidth
                type="date"
                label="Travel date"
                InputLabelProps={{ shrink: true }}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                sx={{ bgcolor: 'background.paper' }}
              />
              <Button variant="contained" color="secondary" size="large" onClick={onSearch} sx={{ py: 1.75, minWidth: { md: 160 } }}>
                Search buses
              </Button>
            </Stack>
          </Paper>
        </Container>
      </Box>

      <Box
        sx={{
          py: { xs: 7, md: 10 },
          background: (t) =>
            `linear-gradient(180deg, ${alpha(t.palette.primary.main, 0.03)} 0%, ${t.palette.background.default} 45%, ${alpha(t.palette.secondary.main, 0.04)} 100%)`,
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={1} sx={{ mb: 1, textAlign: { xs: 'left', md: 'center' }, maxWidth: 720, mx: { md: 'auto' } }}>
            <Typography
              variant="overline"
              sx={{ letterSpacing: 2, color: 'primary.main', fontWeight: 700 }}
            >
              Built for travellers & fleets
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: -0.5 }}>
              Why FleetLine
            </Typography>
            <Typography color="text.secondary" sx={{ fontSize: '1.05rem', lineHeight: 1.65, mt: 1 }}>
              One place for travellers to book online, for agents to serve passengers at stops, and for your team to keep
              routes and buses under control — without juggling spreadsheets.
            </Typography>
          </Stack>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
              gap: 3,
              mt: 5,
            }}
          >
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <Paper
                key={title}
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: `0 20px 48px ${alpha(theme.palette.primary.main, 0.12)}`,
                    borderColor: alpha(theme.palette.primary.main, 0.25),
                  },
                }}
              >
                <Stack spacing={2}>
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: `linear-gradient(145deg, ${alpha(theme.palette.primary.main, 0.12)} 0%, ${alpha(theme.palette.secondary.main, 0.15)} 100%)`,
                      color: 'primary.main',
                    }}
                  >
                    <Icon sx={{ fontSize: 28 }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: -0.3 }}>
                    {title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                    {body}
                  </Typography>
                </Stack>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  )
}
