export type KanbanColumnId = 'todo' | 'in_progress' | 'done'

export type KanbanCard = {
  id: string
  title: string
  description: string
  status: KanbanColumnId
}

export type KanbanColumn = {
  id: KanbanColumnId
  title: string
}

