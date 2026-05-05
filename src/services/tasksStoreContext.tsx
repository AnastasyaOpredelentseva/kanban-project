import { createContext, useContext } from 'react'
import { TasksStore } from './tasksStore'

const tasksStore = new TasksStore()

const TasksStoreContext = createContext<TasksStore>(tasksStore)

export function TasksStoreProvider(props: { children: React.ReactNode }) {
  return <TasksStoreContext.Provider value={tasksStore}>{props.children}</TasksStoreContext.Provider>
}

export function useTasksStore() {
  return useContext(TasksStoreContext)
}

