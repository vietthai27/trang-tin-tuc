import Typography from '@mui/material/Typography'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import {
  selectManagementByPath,
} from '../features/managements/managementSelectors'
import { getManagementName, getManagementPath } from '../utils/management'
import AccessManagementPage from './managements/AccessManagementPage'
import CategoryManagementPage from './managements/CategoryManagementPage'
import NewsManagementPage from './managements/NewsManagementPage'
import UserManagementPage from './managements/UserManagementPage'

const managementPageRegistry = {
  'management-page': AccessManagementPage,
  'category-page': CategoryManagementPage,
  'user-page': UserManagementPage,
  'news-page': NewsManagementPage,
}

export default function ManagementDetailPage() {
  const { managementPath } = useParams()
  const management = useSelector((state) =>
    selectManagementByPath(state, managementPath),
  )
  const ResolvedManagementPage =
    managementPageRegistry[managementPath] || null

  if (ResolvedManagementPage) {
    return <ResolvedManagementPage management={management} />
  }

  return (
    <main className="page-shell">
      <section className="unauthorized-shell">
        <div className="unauthorized-card">
          <p className="eyebrow">Unknown Management</p>
          <h1>{getManagementName(management, 'Management page')}</h1>
          <Typography variant="body1">
            The backend returned this management path, but the frontend does not
            have a dedicated page registered for
            {' '}
            <strong>{getManagementPath(management) || managementPath}</strong>
            .
          </Typography>
        </div>
      </section>
    </main>
  )
}
