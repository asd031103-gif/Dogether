import MainLayout from "./components/common/layout/MainLayout";
import Button from "./components/common/ui/Button";
import Select from "./components/common/ui/Select";
import TodoPage from "./pages/TodoPage/TodoPage";
import TimerPage from "./pages/TimerPage/TimerPage";
import StatisticsPage from "./pages/StatisticsPage/StatisticsPage";

export default function App() {
  return (
    <MainLayout>
      <Button onClick={() => alert("버튼 정상 작동")}>
        테스트 버튼
      </Button>

      <Select defaultValue="todo" aria-label="테스트 선택">
        <option value="todo">Todo</option>
        <option value="timer">타이머</option>
        <option value="statistics">통계</option>
      </Select>

      <TodoPage />
      <TimerPage />
      <StatisticsPage />
    </MainLayout>
  );
}