import Typography from '@mui/material/Typography'
import { getManagementName } from '../../utils/management'
import ManagementPageLayout from './ManagementPageLayout'

export default function CategoryManagementPage({ management }) {
  return (
    <ManagementPageLayout
      management={management}
      eyebrow="Category Admin"
      title={getManagementName(management, 'Category management')}
      description="This screen is reserved for category and sub-category administration."
    >
      <div>
        <p className="section-label">Module Focus</p>
        <Typography variant="body1">
          Use this page for category CRUD, sub-category ordering, and editorial
          taxonomy management.
        </Typography>
      </div>
    </ManagementPageLayout>
  )
}
