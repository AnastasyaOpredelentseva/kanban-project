import { Button, Card, Space, Tag, Typography } from 'antd'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'

const { Text, Paragraph } = Typography

function prettyStatus(status) {
  if (status === 'in_progress') return 'In Progress'
  if (status === 'done') return 'Done'
  return 'Todo'
}

function statusColor(status) {
  if (status === 'done') return 'green'
  if (status === 'in_progress') return 'blue'
  return 'default'
}

export function TaskCard({ task, onMove, onEdit, onDelete }) {
  return (
    <Card
      size="small"
      title={<Text strong>{task.title}</Text>}
      style={{ boxShadow: 'var(--shadow)' }}
      extra={<Tag color={statusColor(task.status)}>{prettyStatus(task.status)}</Tag>}
      actions={[
        <Button key="move-todo" type="text" disabled={!onMove || task.status === 'todo'} onClick={() => onMove?.('todo')}>
          Todo
        </Button>,
        <Button
          key="move-inprogress"
          type="text"
          disabled={!onMove || task.status === 'in_progress'}
          onClick={() => onMove?.('in_progress')}
        >
          In Progress
        </Button>,
        <Button key="move-done" type="text" disabled={!onMove || task.status === 'done'} onClick={() => onMove?.('done')}>
          Done
        </Button>,
      ]}
    >
      <Paragraph style={{ marginBottom: 12 }} ellipsis={{ rows: 3, expandable: false }}>
        {task.description || <Text type="secondary">No description</Text>}
      </Paragraph>

      <Space>
        <Button icon={<EditOutlined />} onClick={onEdit} disabled={!onEdit}>
          Edit
        </Button>
        <Button danger icon={<DeleteOutlined />} onClick={onDelete} disabled={!onDelete}>
          Delete
        </Button>
      </Space>
    </Card>
  )
}

