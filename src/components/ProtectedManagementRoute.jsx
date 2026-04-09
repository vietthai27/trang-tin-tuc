import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom'
import {
  selectAuthUsername,
  selectIsAuthenticated,
} from '../features/auth/authSelectors'
import {
  selectManagementByPath,
  selectManagementsStatus,
} from '../features/managements/managementSelectors'
import { fetchManagementsRequest } from '../features/managements/managementSlice'

export default function ProtectedManagementRoute() {
  const { managementPath } = useParams()
  const location = useLocation()
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const authUsername = useSelector(selectAuthUsername)
  const managementsStatus = useSelector(selectManagementsStatus)
  const management = useSelector((state) =>
    selectManagementByPath(state, managementPath),
  )

  useEffect(() => {
    if (isAuthenticated && authUsername && managementsStatus === 'idle') {
      dispatch(fetchManagementsRequest({ username: authUsername }))
    }
  }, [authUsername, dispatch, isAuthenticated, managementsStatus])

  if (!isAuthenticated) {
    return <Navigate to="/unauthorized" replace state={{ from: location }} />
  }

  if (managementsStatus === 'idle' || managementsStatus === 'loading') {
    return (
      <main className="page-shell">
        <section className="detail-state-panel" aria-live="polite">
          <CircularProgress size={28} />
          <Typography variant="h6">Checking access...</Typography>
        </section>
      </main>
    )
  }

  if (managementsStatus === 'error' || !management) {
    return <Navigate to="/unauthorized" replace state={{ from: location }} />
  }

  return <Outlet />
}
