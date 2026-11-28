import { Routes, Route } from "react-router-dom";
import { useSocial } from "./contexts/socialContext";

import MainLayout from "./components/common/layout/MainLayout";

import TodoPage from "./pages/TodoPage/TodoPage";
import CalendarPage from "./pages/CalendarPage/CalendarPage";
import TimerPage from "./pages/TimerPage/TimerPage";
import StatisticsPage from "./pages/StatisticsPage/StatisticsPage";
import GoalPage from "./pages/GoalPage/GoalPage";
import GoalDetailPage from "./pages/GoalPage/GoalDetailPage";
import SocialPage from "./pages/SocialPage/SocialPage";
import ExplorePage from "./pages/ExplorePage/ExplorePage";
import SettingsPage from "./pages/SettingsPage/SettingsPage";
import ProfilePage from "./pages/ProfilePage/ProfilePage";


function App() {
  const { currentUserId } = useSocial();
  return (
     <Routes key={currentUserId}>
      <Route element={<MainLayout />}>
        <Route path="/" element={<TodoPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/timer" element={<TimerPage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
        <Route path="/goals" element={<GoalPage />} />
        <Route path="/goals/:goalId" element={<GoalDetailPage />} />
        <Route path="/socials" element={<SocialPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profiles" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;
