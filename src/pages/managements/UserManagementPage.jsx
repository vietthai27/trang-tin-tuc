import Typography from '@mui/material/Typography'
import { getManagementName } from '../../utils/management'
import ManagementPageLayout from './ManagementPageLayout'

export default function UserManagementPage({ management }) {
  return (
    <ManagementPageLayout
      management={management}
      eyebrow="User Admin"
      title={getManagementName(management, 'User management')}
      description="This screen is reserved for user administration and moderation workflows."
    >
      <div>
        <p className="section-label">Module Focus</p>
        <Typography variant="body1">
          Use this page for user search, role upgrades, account status changes,
          and moderation controls.
        </Typography>
      </div>
    </ManagementPageLayout>
  )
}
