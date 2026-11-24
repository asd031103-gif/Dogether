
import { useState, useEffect } from "react";
import TimerDisplay from "./components/TimerDisplay";
import TimerControls from "./components/TimerControls";
import TimerModeSelector from "./components/TimerModeSelector";
import TimerActivityPanel from "./components/TimerActivityPanel";

import styles from "./TimerPage.module.css"
import cardStyles from "../../components/common/ui/Card.module.css";

import { useLocation } from "react-router-dom";
import { getTodoTimeUsage, loadTimerRecords } from "../../utils/timerRecords";
import useTimerRecording from "../../hooks/useTimerRecording";
import { useTodos } from "../../contexts/todoContext";

// [유빈 추가 2026-11-21, 창호님 동의] 홈 할 일 ▶로 들어오면 그 할 일의 남은 예상 시간으로 시작 (없으면 기본 25분)
function getStartSeconds(todo) {
  if (!todo) return 1500;
  try {
    return getTodoTimeUsage(todo, loadTimerRecords()).remainingSeconds || 1500;
  } catch {
    return 1500;
  }
}

function TimerPage() {

  const { todos } = useTodos();
  const location = useLocation();
  const [startTodo] = useState(() => todos.find((todo) => todo.id === location.state?.todoId));

  //#region States

  //#region 타이머 관련 상태
  // 타이머 상태
  const [initialTime, setInitialTime] = useState(() => getStartSeconds(startTodo));
  const [remainingTime, setRemainingTime] = useState(() => getStartSeconds(startTodo)); // 카운트다운 모드 남은 시간
  const [elapsedTime, setElapsedTime] = useState(0); // 스톱워치 모드 경과 시간
  const [isRunning, setIsRunning] = useState(false);

  // 타이머 모드 상태
  const [timerMode, setTimerMode] = useState("countdown");

  //#endregion

  // 선택한 todo
  const [selectedTodoId, setSelectedTodoId] = useState(startTodo?.id ?? null);

  // 기록 측정 & 저장 커스텀 훅
  const { records, loadError, startSegment, pauseSegment, savePendingSegment, getPendingSeconds, removeRecord, recordMessage } = useTimerRecording();

  //#endregion

  // 타이머 모드에 따른 시간 기록 방식
  const measuredSeconds = timerMode === "countdown" ? initialTime - remainingTime : elapsedTime;

  // 선택된 todo 객체
  const selectedTodo = todos.find((todo) => todo.id === selectedTodoId);
  const pendingSeconds = getPendingSeconds(measuredSeconds);
  const todoTimeRemaining = selectedTodo
    ? getTodoTimeUsage(selectedTodo, records).remainingSeconds
    : null;

  //#region 타이머 작동 관련 (타이머 작동 & 종료)
  // 타이머 시간 감소 (타이머 작동 중 일 시)
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      if (timerMode === "countdown") {
        setRemainingTime((prevTime) =>
          Math.max(prevTime - 1, 0)
        );
      } else {
        setElapsedTime((prevTime) => prevTime + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timerMode]);

  // 타이머 종료 처리 (카운트다운 완료 시)
  useEffect(() => {
    if (!isRunning || timerMode !== "countdown" || remainingTime !== 0) return;

    savePendingSegment(measuredSeconds);
    setIsRunning(false);
  }, [isRunning, timerMode, remainingTime, measuredSeconds, savePendingSegment]);

  // 저장된 시간과 현재 측정 구간을 합산해 두 모드의 할당 시간 도달을 확인한다.
  useEffect(() => {
    if (
      !isRunning ||
      !selectedTodo ||
      selectedTodo.isCompleted ||
      !Number.isFinite(selectedTodo.allocatedTimeSeconds) ||
      selectedTodo.allocatedTimeSeconds <= 0 ||
      pendingSeconds <= 0 ||
      pendingSeconds < todoTimeRemaining
    ) return;

    setIsRunning(false);
    savePendingSegment(measuredSeconds);
  }, [isRunning, selectedTodo, pendingSeconds, todoTimeRemaining, measuredSeconds, savePendingSegment]);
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

    setIsRunning(false);
    setTimerMode(mode);

    const savedRecords = savePendingSegment(measuredSeconds); // 기록 저장
    if (savedRecords === null) return;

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
      <br></br>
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
        recordMessage={recordMessage}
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
