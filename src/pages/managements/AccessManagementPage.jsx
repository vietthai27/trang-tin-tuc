import Typography from '@mui/material/Typography'
import { getManagementName } from '../../utils/management'
import ManagementPageLayout from './ManagementPageLayout'

export default function AccessManagementPage({ management }) {
  return (
    <ManagementPageLayout
      management={management}
      eyebrow="System Access"
      title={getManagementName(management, 'Access management')}
      description="This screen is reserved for role and permission administration."
    >
      <div>
        <p className="section-label">Module Focus</p>
        <Typography variant="body1">
          Use this page for account permissions, role assignments, and access
          audit workflows.
        </Typography>
      </div>
    </ManagementPageLayout>
  )
}
