import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useDispatch, useSelector } from 'react-redux'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import {
  selectAuthError,
  selectAuthStatus,
  selectIsAuthenticated,
} from '../features/auth/authSelectors'
import { loginRequest } from '../features/auth/authSlice'
import { API_BASE_URL } from '../services/httpClient'

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const authStatus = useSelector(selectAuthStatus)
  const authError = useSelector(selectAuthError)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const [formValues, setFormValues] = useState({
    username: '',
    password: '',
  })

  useEffect(() => {
    if (isAuthenticated) {
      navigate(location.state?.from?.pathname || '/', { replace: true })
    }
  }, [isAuthenticated, location.state, navigate])

  function handleChange(event) {
    setFormValues((currentValue) => ({
      ...currentValue,
      [event.target.name]: event.target.value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    dispatch(loginRequest(formValues))
  }

  return (
    <main className="page-shell">
      <section className="login-shell">
        <div className="login-panel">
          <div className="login-copy">
            <p className="eyebrow">Authentication</p>
            <h1>Login to use protected APIs.</h1>
            <p className="hero-description">
              This form posts to
              {' '}
              <code>{`${API_BASE_URL}/api/user/permit/login`}</code>
              {' '}
              and stores the returned token in local storage.
            </p>
          </div>

          <Box component="form" onSubmit={handleSubmit} className="login-form">
            <Stack spacing={2}>
              <TextField
                label="Username"
                name="username"
                value={formValues.username}
                onChange={handleChange}
                autoComplete="username"
                required
                fullWidth
              />
              <TextField
                label="Password"
                name="password"
                type="password"
                value={formValues.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
                fullWidth
              />

              {authStatus === 'error' && authError ? (
                <Alert severity="error">{authError}</Alert>
              ) : null}

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={authStatus === 'loading'}
                className="login-submit"
              >
                {authStatus === 'loading' ? (
                  <>
                    <CircularProgress size={18} color="inherit" />
                    Login...
                  </>
                ) : (
                  'Login'
                )}
              </Button>

              <Typography variant="body2" className="login-helper">
                Protected endpoints will automatically receive
                {' '}
                <code>Authorization: Bearer ...</code>
                {' '}
                after login.
              </Typography>

              <Typography
                component={RouterLink}
                to="/"
                className="category-home-link"
              >
                Return to homepage
              </Typography>
            </Stack>
          </Box>
        </div>
      </section>
    </main>
  )
}
