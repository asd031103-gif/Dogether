import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/common/layout/MainLayout";

import TodoPage from "./pages/TodoPage/TodoPage";
import TimerPage from "./pages/TimerPage/TimerPage";
import StatisticsPage from "./pages/StatisticsPage/StatisticsPage";

function App() {
  return (
     <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<TodoPage />} />
        <Route path="/timer" element={<TimerPage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
      </Route>
    </Routes>
  );
}

export default App;