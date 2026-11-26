import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";

import './index.css'
import App from './App.jsx'
import TodoProvider from './contexts/TodoProvider.jsx'
import GoalProvider from './contexts/GoalProvider.jsx'
import SocialProvider from './contexts/SocialProvider.jsx'
import { migrateStoredGoalIds } from './utils/goalStorage.js'

try {
  migrateStoredGoalIds(localStorage);
} catch (error) {
  console.warn("기존 목표 ID를 변환하지 못했습니다.", error);
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <SocialProvider>
      <TodoProvider>
        <GoalProvider>
          <App />
        </GoalProvider>
      </TodoProvider>
    </SocialProvider>
  </BrowserRouter>
)
