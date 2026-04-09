import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useSelector } from 'react-redux'
import { Link as RouterLink } from 'react-router-dom'
import CategoryHeaderMenu from '../../features/categories/components/CategoryHeaderMenu'
import {
  selectCategories,
  selectCategoriesError,
  selectCategoriesStatus,
} from '../../features/categories/categorySelectors'
import { API_BASE_URL } from '../../services/httpClient'
import { getManagementName, getManagementPath } from '../../utils/management'

export default function ManagementPageLayout({
  management,
  eyebrow,
  title,
  description,
  children,
}) {
  const categories = useSelector(selectCategories)
  const categoriesStatus = useSelector(selectCategoriesStatus)
  const categoriesError = useSelector(selectCategoriesError)

  return (
    <main className="page-shell">
      <CategoryHeaderMenu
        apiBaseUrl={API_BASE_URL}
        activeCategoryId=""
        categories={categories}
        status={categoriesStatus}
        errorMessage={categoriesError}
      />

      <section className="management-shell">
        <div className="management-hero">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title || getManagementName(management, 'Management page')}</h1>
            <p className="hero-description">{description}</p>
          </div>

          <Typography component={RouterLink} to="/" className="category-home-link">
            Return to homepage
          </Typography>
        </div>

        <div className="management-card">
          <Stack spacing={2}>
            <div>
              <p className="section-label">Path</p>
              <Typography variant="h5">
                {getManagementPath(management)}
              </Typography>
            </div>

            <div>
              <p className="section-label">Allowed Roles</p>
              <Box className="management-role-list">
                {(Array.isArray(management?.rolesManage)
                  ? management.rolesManage
                  : []
                ).map((role) => (
                  <Chip
                    key={role?.id ?? role?.roleName}
                    label={role?.roleName || 'Role'}
                    className="management-role-chip"
                  />
                ))}
              </Box>
            </div>

            {children}
          </Stack>
        </div>
      </section>
    </main>
  )
}
