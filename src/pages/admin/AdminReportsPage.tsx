import { useEffect, useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import * as adminApi from '../../api/adminApi'
import { useAuth } from '../../auth/useAuth'
import { ApiError } from '../../api/http'

export function AdminReportsPage() {
  const { accessToken } = useAuth()
  const [total, setTotal] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!accessToken) return
    let c = false
    ;(async () => {
      setLoading(true)
      setError(null)
      try {
        const s = await adminApi.getReportsSummary(accessToken)
        if (!c) setTotal(s.totalBookings)
      } catch (e: unknown) {
        if (!c) setError(e instanceof ApiError ? e.message : 'Failed')
      } finally {
        if (!c) setLoading(false)
      }
    })()
    return () => {
      c = true
    }
  }, [accessToken])

  return (
    <Stack spacing={2}>
      <div>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          Reports
        </Typography>
        <Typography color="text.secondary">GET /api/admin/reports/summary</Typography>
      </div>

      {loading && (
        <Stack alignItems="center">
          <CircularProgress size={28} />
        </Stack>
      )}
      {error && <Alert severity="error">{error}</Alert>}

      {total !== null && (
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              {total}
            </Typography>
            <Typography color="text.secondary">Total bookings</Typography>
          </CardContent>
        </Card>
      )}
    </Stack>
  )
}
