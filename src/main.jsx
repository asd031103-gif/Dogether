import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import './index.css'
import App from './App.jsx'
import TodoProvider from './contexts/TodoProvider.jsx'
import GoalProvider from './contexts/GoalProvider.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <TodoProvider>
      <GoalProvider>
        <App />
      </GoalProvider>
    </TodoProvider>
  </BrowserRouter>
)
