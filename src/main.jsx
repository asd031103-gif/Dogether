import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";

import './index.css'
import App from './App.jsx'
import TodoProvider from './contexts/TodoProvider.jsx'
import GoalProvider from './contexts/GoalProvider.jsx'
import SocialProvider from './contexts/SocialProvider.jsx'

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
