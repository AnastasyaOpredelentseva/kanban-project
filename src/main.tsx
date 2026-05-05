import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { TasksStoreProvider } from './services/tasksStoreContext'
import 'antd/dist/reset.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TasksStoreProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TasksStoreProvider>
  </StrictMode>,
)
