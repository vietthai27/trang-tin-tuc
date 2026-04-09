import { useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { useDispatch, useSelector } from 'react-redux'
import { Link as RouterLink } from 'react-router-dom'
import {
  selectAuthUsername,
  selectIsAuthenticated,
} from '../../auth/authSelectors'
import { clearAuth } from '../../auth/authSlice'
import {
  selectManagements,
  selectManagementsError,
  selectManagementsStatus,
} from '../../managements/managementSelectors'
import { fetchManagementsRequest } from '../../managements/managementSlice'
import { getCategoryId, getCategoryName } from '../../../utils/category'
import {
  getManagementId,
  getManagementName,
  getManagementPath,
} from '../../../utils/management'

export default function CategoryHeaderMenu({
  apiBaseUrl,
  activeCategoryId,
  categories,
  status,
  errorMessage,
}) {
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const authUsername = useSelector(selectAuthUsername)
  const managements = useSelector(selectManagements)
  const managementsStatus = useSelector(selectManagementsStatus)
  const managementsError = useSelector(selectManagementsError)
  const [menuAnchorEl, setMenuAnchorEl] = useState(null)
  const isMenuOpen = Boolean(menuAnchorEl)

  function handleOpenUserMenu(event) {
    setMenuAnchorEl(event.currentTarget)

    if (authUsername && managementsStatus !== 'loading') {
      dispatch(fetchManagementsRequest({ username: authUsername }))
    }
  }

  function handleCloseUserMenu() {
    setMenuAnchorEl(null)
  }

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      className="category-header"
    >
      <Toolbar className="category-toolbar">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={1}
          alignItems={{ xs: 'flex-start', md: 'center' }}
          className="category-brand"
        >
          <Typography variant="overline" className="category-eyebrow">
            Categories
          </Typography>
          <Typography variant="h6" component="p" className="category-title">
            News desk
          </Typography>
          <Chip
            size="small"
            label={
              status === 'success'
                ? `${categories.length} items`
                : status === 'loading'
                  ? 'Loading'
                  : status === 'error'
                    ? 'Offline'
                    : 'Ready'
            }
            className="category-chip"
          />
        </Stack>

        <Box className="category-actions">
          {status === 'loading' && (
            <Box className="category-feedback" aria-live="polite">
              <CircularProgress size={18} thickness={5} />
              <Typography variant="body2">Loading categories...</Typography>
            </Box>
          )}

          {status === 'error' && (
            <Box className="category-feedback" role="alert">
              <Typography variant="body2">
                Could not load categories from {apiBaseUrl}/api/categories/permit/get-all
              </Typography>
              {errorMessage ? (
                <Typography variant="caption" className="category-error">
                  {errorMessage}
                </Typography>
              ) : null}
            </Box>
          )}

          {status === 'success' && categories.length > 0 && (
            <Stack
              direction="row"
              spacing={1}
              className="category-menu"
              aria-label="Category navigation"
            >
              {categories.map((category, index) => {
                const name = getCategoryName(category, `Category ${index + 1}`)
                const categoryId = String(getCategoryId(category, index))

                return (
                  <Button
                    key={categoryId}
                    component={RouterLink}
                    to={`/categories/${categoryId}`}
                    variant={String(activeCategoryId) === categoryId ? 'contained' : 'text'}
                    color="inherit"
                    className="category-button"
                  >
                    {name}
                  </Button>
                )
              })}
            </Stack>
          )}

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            className="auth-actions"
          >
            {isAuthenticated ? (
              <>
                <Button
                  variant="outlined"
                  color="inherit"
                  className="category-auth-button"
                  onClick={handleOpenUserMenu}
                >
                  {authUsername || 'Authenticated'}
                </Button>
                <Menu
                  anchorEl={menuAnchorEl}
                  open={isMenuOpen}
                  onClose={handleCloseUserMenu}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  slotProps={{
                    paper: {
                      className: 'user-menu-paper',
                    },
                  }}
                >
                  <Box className="user-menu-header">
                    <Typography variant="overline" className="user-menu-label">
                      Management
                    </Typography>
                    <Typography variant="subtitle2">
                      {authUsername || 'Authenticated'}
                    </Typography>
                  </Box>

                  <Divider />

                  {managementsStatus === 'loading' && (
                    <Box className="user-menu-state" aria-live="polite">
                      <CircularProgress size={18} />
                      <Typography variant="body2">
                        Loading managements...
                      </Typography>
                    </Box>
                  )}

                  {managementsStatus === 'error' && (
                    <Box className="user-menu-state" role="alert">
                      <Typography variant="body2">
                        Could not load managements.
                      </Typography>
                      {managementsError ? (
                        <Typography
                          variant="caption"
                          className="user-menu-error"
                        >
                          {managementsError}
                        </Typography>
                      ) : null}
                    </Box>
                  )}

                  {managementsStatus === 'success' &&
                    managements.map((item, index) => (
                      <MenuItem
                        key={getManagementId(item, index)}
                        onClick={handleCloseUserMenu}
                        component={RouterLink}
                        to={`/management/${getManagementPath(item)}`}
                        className="user-menu-item"
                      >
                        <Box>
                          <Typography variant="body2">
                            {getManagementName(
                              item,
                              `Management ${index + 1}`,
                            )}
                          </Typography>
                          {getManagementPath(item) ? (
                            <Typography
                              variant="caption"
                              className="user-menu-path"
                            >
                              {getManagementPath(item)}
                            </Typography>
                          ) : null}
                        </Box>
                      </MenuItem>
                    ))}

                  {managementsStatus === 'success' &&
                    managements.length === 0 && (
                      <Box className="user-menu-state">
                        <Typography variant="body2">
                          No management items available.
                        </Typography>
                      </Box>
                    )}

                  <Divider />

                  <MenuItem
                    onClick={() => {
                      handleCloseUserMenu()
                      dispatch(clearAuth())
                    }}
                    className="user-menu-item"
                  >
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button
                component={RouterLink}
                to="/login"
                variant="outlined"
                color="inherit"
                className="category-auth-button"
              >
                Login
              </Button>
            )}
          </Stack>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
