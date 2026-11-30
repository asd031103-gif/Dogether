
import { useState, useEffect } from "react";
import TimerDisplay from "./components/TimerDisplay";
import TimerControls from "./components/TimerControls";
import TimerModeSelector from "./components/TimerModeSelector";
import TimerActivityPanel from "./components/TimerActivityPanel";

import styles from "./TimerPage.module.css"
import cardStyles from "../../components/common/ui/Card.module.css";

import { useLocation } from "react-router-dom";
import { getTodoTimeUsage, getUserTimerRecords, loadTimerRecords } from "../../utils/timerRecords";
import { useSocial } from "../../contexts/socialContext";
import useTimerRecording from "../../hooks/useTimerRecording";
import { useTodos } from "../../contexts/todoContext";
import TodoSelector from "./components/TodoSelector";

function getStartSeconds(todo, userId) {
  if (!todo) return 1800;
  try {
    const records = getUserTimerRecords(loadTimerRecords(), userId);
    return getTodoTimeUsage(todo, records).remainingSeconds;
  } catch {
    return 1800;
  }
}

function TimerPage() {

  const { todos: allTodos } = useTodos();
  const { currentUserId } = useSocial();
  const todos = allTodos.filter((todo) => todo.userId === currentUserId);
  const location = useLocation();
  const [startTodo] = useState(() => todos.find((todo) => todo.id === location.state?.todoId));

  //#region States

  //#region 타이머 관련 상태
  // 타이머 상태
  const [initialTime, setInitialTime] = useState(() => getStartSeconds(startTodo, currentUserId));
  const [remainingTime, setRemainingTime] = useState(initialTime); // 카운트다운 모드 남은 시간
  const [elapsedTime, setElapsedTime] = useState(0); // 스톱워치 모드 경과 시간
  const [isRunning, setIsRunning] = useState(false);

  // 타이머 모드 상태
  const [timerMode, setTimerMode] = useState("countdown");

  //#endregion

  // 선택한 todo
  const [selectedTodoId, setSelectedTodoId] = useState(startTodo?.id ?? null);

  // 기록 측정 & 저장 커스텀 훅
  const { records, loadError, startSegment, pauseSegment, savePendingSegment, getPendingSeconds, removeRecord, recordMessage } = useTimerRecording(currentUserId);

  //#endregion

  // 타이머 모드에 따른 시간 기록 방식
  const measuredSeconds = timerMode === "countdown" ? initialTime - remainingTime : elapsedTime;

  // 선택된 todo 객체
  const selectedTodo = todos.find((todo) => todo.id === selectedTodoId);
  const pendingSeconds = getPendingSeconds(measuredSeconds);
  const selectedTodoUsage = selectedTodo ? getTodoTimeUsage(selectedTodo, records) : null;
  const totalMeasuredSeconds = (selectedTodoUsage?.usedSeconds ?? 0) + pendingSeconds;
  const todoRemainingSeconds = Math.max((selectedTodo?.allocatedTimeSeconds ?? 0) - totalMeasuredSeconds, 0);

  //#region 타이머 작동 관련 (타이머 작동 & 종료)
  // 타이머 시간 감소 (타이머 작동 중 일 시)
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const nextMeasuredSeconds = measuredSeconds + 1;
      if (timerMode === "countdown") {
        setRemainingTime(Math.max(remainingTime - 1, 0));
      } else {
        setElapsedTime(elapsedTime + 1);
      }

      const countdownFinished = timerMode === "countdown" && remainingTime <= 1;
      const todoFinished = selectedTodo &&
        !selectedTodo.isCompleted &&
        Number.isFinite(selectedTodo.allocatedTimeSeconds) &&
        selectedTodo.allocatedTimeSeconds > 0 &&
        getPendingSeconds(nextMeasuredSeconds) >= getTodoTimeUsage(selectedTodo, records).remainingSeconds;

      if (countdownFinished || todoFinished) {
        clearInterval(interval);
        setIsRunning(false);
        savePendingSegment(nextMeasuredSeconds);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timerMode, remainingTime, elapsedTime, measuredSeconds, selectedTodo, records, getPendingSeconds, savePendingSegment]);
  //#endregion

  // todo 할당 시간 타이머 세팅
  const applyCountdownTime = (totalSeconds) => {
    setInitialTime(totalSeconds);
    setRemainingTime(totalSeconds);
  };

  //#region 타이머 핸들러
  // 타이머 시작
  const handleStart = () => {
    if (timerMode === "countdown" && remainingTime <= 0) return;
    if (!startSegment(selectedTodoId, measuredSeconds)) return; // 기록 측정 시작

    setIsRunning(true);
  };

  // 타이머 일시정지
  const handlePause = () => {
    setIsRunning(false);
    pauseSegment();
  };

  // 타이머 종료
  const handleFinish = () => {
    setIsRunning(false);
    const savedRecords = savePendingSegment(measuredSeconds);
    if (savedRecords === null) return;

    if (timerMode === "countdown") {
      applyCountdownTime(
        selectedTodo
          ? getTodoTimeUsage(selectedTodo, savedRecords).remainingSeconds
          : initialTime
      );
    } else {
      setElapsedTime(0);
    }
  };

  // 타이머 시간 설정
  const setTimer = (minutes, seconds) => {
    const time = minutes * 60 + seconds;
    if (!Number.isFinite(time)) return;

    if (!savePendingSegment(measuredSeconds)) return; // 저장

    setInitialTime(time);
    setRemainingTime(time);
  };

  // 타이머 모드 선택
  const handleModeChange = (mode) => {
    const savedRecords = savePendingSegment(measuredSeconds); // 기록 저장
    if (savedRecords === null) return;
    setIsRunning(false);
    setTimerMode(mode);

    // 모드 변경 시 시간 초기화
    applyCountdownTime(
      selectedTodo
        ? getTodoTimeUsage(selectedTodo, savedRecords).remainingSeconds
        : initialTime
    );
    setElapsedTime(0);
  };

  // 분 입력 변경
  const handleMinutesChange = (e) => {
    const value = Number(e.target.value);

    if (!Number.isInteger(value) || value < 0) return;

    setTimer(value, remainingTime % 60);
  };

  // 초 입력 변경
  const handleSecondsChange = (e) => {
    const value = Number(e.target.value);

    if (!Number.isInteger(value) || value < 0 || value > 59) return;

    setTimer(Math.floor(remainingTime / 60), value);
  };

  // todo 변경 시 핸들러
  const handleTodoChange = (todoId) => {
    const todo = todos.find((item) => item.id === todoId); // 선택된 todo 조회
    if (todoId !== null && !todo) return;  // 없을 시 return

    const savedRecords = savePendingSegment(measuredSeconds); // 기록 저장
    if (savedRecords === null) return;

    setSelectedTodoId(todoId);
    setElapsedTime(0); // 스톱워치 타이머 세팅

    const nextTime = todo
      ? getTodoTimeUsage(todo, savedRecords).remainingSeconds
      : 1500;

    // todo 할당 시간 타이머 세팅
    applyCountdownTime(nextTime);
  };

  //#endregion

  return (
    <div className={styles.timer}>
      <section className={`${cardStyles.card} ${styles.timerCard}`} aria-label="타이머">
        <TimerModeSelector
          mode={timerMode}
          onChange={handleModeChange}
          isRunning={isRunning}
        />
        <TimerDisplay
          isRunning={isRunning}
          onMinutesChange={handleMinutesChange}
          onSecondsChange={handleSecondsChange}
          totalTime={timerMode === "countdown" ? initialTime : null}
          time={
            timerMode === "countdown"
              ? remainingTime
              : elapsedTime
          }
        >
          {isRunning && (
            <span className={styles.runningIndicator} role="status">
              진행 중
            </span>
          )}
        </TimerDisplay>
        <TodoSelector
          todos={todos}
          selectedTodoId={selectedTodoId}
          onClick={handleTodoChange}
          measuredSeconds={totalMeasuredSeconds}
          remainingSeconds={timerMode === "countdown" ? remainingTime : todoRemainingSeconds}
          isRunning={isRunning}
        />
        <TimerControls
          isRunning={isRunning}
          canStart={
            timerMode === "stopwatch" || remainingTime > 0
          }
          onStart={handleStart}
          onPause={handlePause}
          onFinish={handleFinish}
          canFinish={pendingSeconds > 0}
        />
      </section>

      <TimerActivityPanel
        records={records}
        todos={todos}
        loadError={loadError}
        onTimerCallback={(todo) => {
          if (isRunning) return;
          handleTodoChange(todo.id);
        }}
        onDeleteRecord={(recordId) => {
          if (window.confirm("이 측정 기록을 삭제할까요?")) {
            removeRecord(recordId);
          }
        }}
      />

      {recordMessage && <p className={styles.recordError} role="alert">{recordMessage}</p>}
    </div>
  );
}

export default TimerPage;
