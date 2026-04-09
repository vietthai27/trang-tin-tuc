import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useSelector } from 'react-redux'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { selectIsAuthenticated } from '../features/auth/authSelectors'

export default function UnauthorizedPage() {
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const attemptedPath = location.state?.from?.pathname || ''

  return (
    <main className="page-shell">
      <section className="unauthorized-shell">
        <div className="unauthorized-card">
          <p className="eyebrow">Unauthorized</p>
          <h1>You cannot access this page.</h1>
          <p className="hero-description">
            {isAuthenticated
              ? 'Your account does not have permission for this management path.'
              : 'You need to login before accessing protected management pages.'}
          </p>
          {attemptedPath ? (
            <Typography variant="body2" className="detail-source">
              Attempted URL: {attemptedPath}
            </Typography>
          ) : null}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            {!isAuthenticated ? (
              <Button component={RouterLink} to="/login" variant="contained">
                Go to login
              </Button>
            ) : null}
            <Button component={RouterLink} to="/" variant="outlined">
              Return home
            </Button>
          </Stack>
        </div>
      </section>
    </main>
  )
}
