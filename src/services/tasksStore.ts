import { autorun, makeAutoObservable, toJS } from 'mobx'
import type { KanbanCard, KanbanColumnId } from '../types/kanban'

const STORAGE_KEY = 'kanban.tasks.v1'

function seedTasks(): KanbanCard[] {
  return [
    {
      id: 'c1',
      title: 'Set up project structure',
      description: 'components/pages/hooks/services and router.',
      status: 'done',
    },
    {
      id: 'c2',
      title: 'Implement MobX store',
      description: 'Add/edit/delete tasks via a central store.',
      status: 'in_progress',
    },
    {
      id: 'c3',
      title: 'Add drag & drop (later)',
      description: 'Optional next step for nicer UX.',
      status: 'todo',
    },
  ]
}

function isColumnId(value: unknown): value is KanbanColumnId {
  return value === 'todo' || value === 'in_progress' || value === 'done'
}

function sanitizeTasks(input: unknown): KanbanCard[] | null {
  if (!Array.isArray(input)) return null

  const out: KanbanCard[] = []
  for (const raw of input) {
    if (!raw || typeof raw !== 'object') continue
    const r = raw as Record<string, unknown>
    if (typeof r.id !== 'string') continue
    if (typeof r.title !== 'string') continue
    if (typeof r.description !== 'string') continue
    if (!isColumnId(r.status)) continue
    out.push({ id: r.id, title: r.title, description: r.description, status: r.status })
  }

  return out
}

function loadTasksFromStorage(): KanbanCard[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return sanitizeTasks(JSON.parse(raw))
  } catch {
    return null
  }
}

export class TasksStore {
  tasks: KanbanCard[] = seedTasks()

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true })

    const loaded = loadTasksFromStorage()
    if (loaded && loaded.length > 0) {
      this.tasks = loaded
    }

    autorun(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toJS(this.tasks)))
      } catch {
        // ignore write errors (quota, privacy mode, etc.)
      }
    })
  }

  addTask(args: { title: string; description: string; status: KanbanColumnId }) {
    const title = args.title.trim()
    if (!title) return

    const task: KanbanCard = {
      id: crypto.randomUUID(),
      title,
      description: args.description.trim(),
      status: args.status,
    }

    this.tasks.push(task)
  }

  editTask(taskId: string, patch: { title?: string; description?: string; status?: KanbanColumnId }) {
    const task = this.tasks.find((t) => t.id === taskId)
    if (!task) return

    if (patch.title !== undefined) task.title = patch.title.trim()
    if (patch.description !== undefined) task.description = patch.description.trim()
    if (patch.status !== undefined) task.status = patch.status
  }

  deleteTask(taskId: string) {
    this.tasks = this.tasks.filter((t) => t.id !== taskId)
  }
}

