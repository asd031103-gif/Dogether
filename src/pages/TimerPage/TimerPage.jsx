
import { useState, useEffect } from "react";
import TimerDisplay from "./components/TimerDisplay";
import TimerSetting from "./components/TimerSetting";
import TodoSelector from "./components/TodoSelector";
import TimerControls from "./components/TimerControls";
import TimerModeSelector from "./components/TimerModeSelector";
import styles from "./TimerPage.module.css"

function TimerPage({ todos = [] }) {
  // 타이머 상태
  const [initialTime, setInitialTime] = useState(1500);
  const [remainingTime, setRemainingTime] = useState(1500); // 카운트다운 모드 남은 시간
  const [elapsedTime, setElapsedTime] = useState(0); // 스톱워치 모드 경과 시간
  const [isRunning, setIsRunning] = useState(false);

  // 타이머 모드 상태
  const [timerMode, setTimerMode] = useState("countdown");

  // 시간 설정 입력값
  const [minutesInput, setMinutesInput] = useState(25);
  const [secondsInput, setSecondsInput] = useState(0);

  // 선택한 todo
  const [selectedTodoId, setSelectedTodoId] = useState(null);

  // 타이머 시간 감소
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

  // 타이머 종료 처리
  useEffect(() => {
    if (remainingTime === 0 && timerMode === "countdown") {
      setIsRunning(false);
    }
  }, [remainingTime]);

  // 타이머 시작
  const handleStart = () => {
    if (timerMode === "countdown" && remainingTime <= 0) {
      return;
    }

    setIsRunning(true);
  };

  // 타이머 일시정지
  const handlePause = () => {
    setIsRunning(false);
  };

  // 타이머 초기화
  const handleReset = () => {
    let reset = confirm("초기화 하시겠습니까?");

    if (!reset) return;

    setIsRunning(false);
    if (timerMode === "countdown") {
      setRemainingTime(initialTime);
    } else {
      setElapsedTime(0);
    }
  };

  // 타이머 시간 설정
  const setTimer = (minutes, seconds) => {
    const time = minutes * 60 + seconds;
    if (!Number.isFinite(time)) return;

    setMinutesInput(minutes);
    setSecondsInput(seconds);
    setInitialTime(time);
    setRemainingTime(time);
  };

  // 타이머 모드 선택
  const handleModeChange = (mode) => {
    setIsRunning(false);
    setTimerMode(mode);

    // 모드 변경 시 시간 초기화
    setRemainingTime(initialTime);
    setElapsedTime(0);
  };

  // 분 입력 변경
  const handleMinutesChange = (e) => {
    const value = Number(e.target.value);

    if (!Number.isInteger(value) || value < 0) return;

    setTimer(value, secondsInput);
  };

  // 초 입력 변경
  const handleSecondsChange = (e) => {
    const value = Number(e.target.value);

    if (!Number.isInteger(value) || value < 0 || value > 59) return;

    setTimer(minutesInput, value);
  };

  // todo 변경 시 핸들러
  const handleTodoChange = (todoId) => {
    const todo = todos.find((item) => item.id === todoId);
    if (todoId !== null && !todo) return;

    setSelectedTodoId(todoId);
    setElapsedTime(0);

    if (todo) {
      const totalSeconds = todo.allocatedTimeSeconds;
      setTimer(Math.floor(totalSeconds / 60), totalSeconds % 60);
    } else {
      setRemainingTime(initialTime);
    }
  };

  return (
    <div className={styles.timer}>

      <TimerModeSelector
        mode={timerMode}
        onChange={handleModeChange}
        isRunning={isRunning}
      />

      <TimerDisplay
        time={
          timerMode === "countdown"
            ? remainingTime
            : elapsedTime
        }
      />

      {timerMode === "countdown" && (
        <TimerSetting
          minutes={minutesInput}
          seconds={secondsInput}
          onMinutesChange={handleMinutesChange}
          onSecondsChange={handleSecondsChange}
          disabled={isRunning}
        />
      )}

      <TodoSelector
        todos={todos}
        selectedTodoId={selectedTodoId}
        onChange={handleTodoChange}
        disabled={isRunning}
      />

      <TimerControls
        isRunning={isRunning}
        canStart={
          timerMode === "stopwatch" || remainingTime > 0
        }
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
      />


    </div>
  );
}

export default TimerPage;
