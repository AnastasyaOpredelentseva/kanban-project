import { useMemo, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { TaskCard } from '../TaskCard'
import { TaskModal } from '../TaskModal'
import { useTasksStore } from '../../services/tasksStoreContext'
import { Button, Card, Col, Row, Space, Typography } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

const { Title } = Typography

const COLUMNS = [
  { id: 'todo', title: 'Todo' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

export const KanbanBoard = observer(function KanbanBoard() {
  const store = useTasksStore()
  const cards = store.tasks
  const [modal, setModal] = useState({ open: false, mode: 'add', taskId: null, status: 'todo' })

  const byColumn = useMemo(() => {
    const map = { todo: [], in_progress: [], done: [] }
    for (const card of cards) map[card.status].push(card)
    return map
  }, [cards])

  function addCard(columnId) {
    setModal({ open: true, mode: 'add', taskId: null, status: columnId })
  }

  function move(cardId, to) {
    store.editTask(cardId, { status: to })
  }

  function remove(cardId) {
    store.deleteTask(cardId)
  }

  function edit(card) {
    setModal({ open: true, mode: 'edit', taskId: card.id, status: card.status })
  }

  const editingTask = modal.mode === 'edit' ? cards.find((t) => t.id === modal.taskId) : null

  return (
    <>
      <Row gutter={[16, 16]} align="top">
        {COLUMNS.map((col) => (
          <Col key={col.id} xs={24} md={8}>
            <Card
              title={
                <Space>
                  <Title level={5} style={{ margin: 0 }}>
                    {col.title}
                  </Title>
                  <span style={{ color: 'rgba(0,0,0,0.45)' }}>({byColumn[col.id].length})</span>
                </Space>
              }
              extra={
                <Button type="primary" size="small" icon={<PlusOutlined />} onClick={() => addCard(col.id)}>
                  Add
                </Button>
              }
              styles={{ body: { padding: 12 } }}
              style={{ boxShadow: 'var(--shadow)' }}
            >
              <Space direction="vertical" size={12} style={{ display: 'flex' }}>
                {byColumn[col.id].map((card) => (
                  <TaskCard
                    key={card.id}
                    task={card}
                    onMove={(to) => move(card.id, to)}
                    onEdit={() => edit(card)}
                    onDelete={() => remove(card.id)}
                  />
                ))}
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <TaskModal
        open={modal.open}
        mode={modal.mode}
        initialTask={editingTask ?? undefined}
        initialStatus={modal.status}
        onClose={() => setModal((m) => ({ ...m, open: false }))}
        onSubmit={(values) => {
          if (modal.mode === 'edit' && editingTask) {
            store.editTask(editingTask.id, values)
          } else {
            store.addTask(values)
          }
          setModal((m) => ({ ...m, open: false }))
        }}
      />
    </>
  )
})

