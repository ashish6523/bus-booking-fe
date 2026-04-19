import { Outlet, Link as RouterLink, useLocation } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Link from '@mui/material/Link'
import DirectionsBusFilledIcon from '@mui/icons-material/DirectionsBusFilled'
import { useAuth } from '../auth/useAuth'

export function CustomerLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const { isAuthenticated, hasRole, email, logout } = useAuth()
  const isCustomer = isAuthenticated && hasRole('CUSTOMER')

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: isHome ? 'transparent' : 'background.paper',
          color: isHome ? 'primary.contrastText' : 'text.primary',
          borderBottom: isHome ? 'none' : '1px solid',
          borderColor: 'divider',
          backdropFilter: isHome ? 'none' : 'blur(8px)',
        }}
      >
        <Toolbar sx={{ py: 1 }}>
          <DirectionsBusFilledIcon
            sx={{ color: isHome ? 'secondary.main' : 'primary.main', mr: 1.5, fontSize: 32 }}
          />
          <Typography variant="h6" component={RouterLink} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit', fontWeight: 800 }}>
            FleetLine
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            {isCustomer && (
              <Typography variant="caption" sx={{ display: { xs: 'none', sm: 'block' }, maxWidth: 160 }} noWrap>
                {email}
              </Typography>
            )}
            {!isAuthenticated && (
              <>
                <Button component={RouterLink} to="/login" color="inherit" size="small" sx={isHome ? { color: 'inherit' } : undefined}>
                  Sign in
                </Button>
                <Button component={RouterLink} to="/register" variant="outlined" size="small" color="secondary">
                  Register
                </Button>
              </>
            )}
            {isAuthenticated && isCustomer && (
              <Button color="inherit" size="small" onClick={() => logout()} sx={isHome ? { color: 'inherit' } : undefined}>
                Sign out
              </Button>
            )}
            <Button component={RouterLink} to="/bulk" color="inherit" size="small" sx={isHome ? { color: 'inherit' } : undefined}>
              Group travel
            </Button>
            <Button
              component={RouterLink}
              to="/agent"
              variant="outlined"
              size="small"
              sx={
                isHome
                  ? { color: 'inherit', borderColor: 'rgba(255,255,255,0.5)' }
                  : { color: 'primary.main', borderColor: 'primary.main' }
              }
            >
              Agent
            </Button>
            <Button component={RouterLink} to="/admin" variant="contained" color="secondary" size="small">
              Admin
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>

      <Box component="footer" sx={{ py: 4, mt: 'auto', bgcolor: 'surface.main', borderTop: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} FleetLine
              {import.meta.env.DEV && (
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' }, ml: 1, opacity: 0.75 }}>
                  · Dev API {import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'}
                </Box>
              )}
            </Typography>
            <Stack direction="row" spacing={2}>
              <Link component={RouterLink} to="/admin" underline="hover" color="inherit" variant="body2">
                Operator console
              </Link>
              <Link href="#" underline="hover" color="inherit" variant="body2">
                Privacy
              </Link>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  )
}
