import Typography from '@mui/material/Typography'
import { getManagementName } from '../../utils/management'
import ManagementPageLayout from './ManagementPageLayout'

export default function NewsManagementPage({ management }) {
  return (
    <ManagementPageLayout
      management={management}
      eyebrow="News Admin"
      title={getManagementName(management, 'News management')}
      description="This screen is reserved for editorial news management and publishing operations."
    >
      <div>
        <p className="section-label">Module Focus</p>
        <Typography variant="body1">
          Use this page for article review, publishing queues, featured content,
          and moderator workflows.
        </Typography>
      </div>
    </ManagementPageLayout>
  )
}
