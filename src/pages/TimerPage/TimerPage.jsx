
import { useState, useEffect, useRef } from "react";
import TimerDisplay from "./components/TimerDisplay";
import TimerSetting from "./components/TimerSetting";
import TodoSelector from "./components/TodoSelector";
import TimerControls from "./components/TimerControls";
import TimerModeSelector from "./components/TimerModeSelector";
import TimerRecordList from "./components/TimerRecordList";
import TodoTimeSummary from "./components/TodoTimeSummary";

import styles from "./TimerPage.module.css"

import Button from "../../components/common/ui/Button";

import { saveTimerRecord, loadTimerRecords, getTodoTimeUsage } from "../../utils/timerRecords";
import useTimerRecording from "../../hooks/useTimerRecording";

function TimerPage({ todos = [] }) {

  //#region States

  //#region 타이머 관련 상태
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
  //#endregion

  // 선택한 todo
  const [selectedTodoId, setSelectedTodoId] = useState(null);

  // 기록 측정 & 저장 커스텀 훅
  const { records, loadError, startSegment, savePendingSegment, removeRecord, recordMessage } = useTimerRecording();

  //#endregion

  // 타이머 모드에 따른 시간 기록 방식
  const measuredSeconds = timerMode === "countdown" ? initialTime - remainingTime : elapsedTime;

  // 선택된 todo 객체
  const selectedTodo = todos.find((todo) => todo.id === selectedTodoId);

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
  //#endregion

  // todo 할당 시간 타이머 세팅
  const applyCountdownTime = (totalSeconds) => {
    setMinutesInput(Math.floor(totalSeconds / 60));
    setSecondsInput(totalSeconds % 60);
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
    savePendingSegment(measuredSeconds); // 일시정시 시 기록 저장
  };

  // 타이머 초기화
  const handleReset = () => {
    if (!confirm("측정 기록을 저장하고 타이머를 초기화하시겠습니까?")) return;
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

    setMinutesInput(minutes);
    setSecondsInput(seconds);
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
  
  // todo 기록 요약용 객체 배열
  const todoTimeSummaries = todos.map((todo) => ({
    id: todo.id,
    title: todo.title,
    allocatedTimeSeconds: todo.allocatedTimeSeconds,
    ...getTodoTimeUsage(todo, records),
  }));

  return (
    <div className={styles.timer}>

      <TimerModeSelector
        mode={timerMode}
        onChange={handleModeChange}
        isRunning={isRunning}
      />

      <TimerDisplay
        totalTime={timerMode === "countdown" ? initialTime : null}
        time={
          timerMode === "countdown"
            ? remainingTime
            : elapsedTime
        }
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

      {timerMode === "countdown" && isRunning === false && (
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

      {recordMessage && <p role="alert">{recordMessage}</p>}

      <TodoTimeSummary items={todoTimeSummaries} loadError={loadError} />
      <TimerRecordList
        records={records}
        todos={todos}
        loadError={loadError}
        onDelete={(recordId) => { if (window.confirm("이 측정 기록을 삭제할까요?"))removeRecord(recordId); }}
        recordMessage={recordMessage} />

    </div>
  );
}

export default TimerPage;
