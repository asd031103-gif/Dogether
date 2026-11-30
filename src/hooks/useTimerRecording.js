import { useCallback, useMemo, useRef, useState } from "react";
import { saveTimerRecord, loadTimerRecords, deleteTimerRecord } from "../utils/timerRecords";
import { getTodoTimeUsage, getUserTimerRecords } from "../utils/timerRecords";
import { useTodos } from "../contexts/todoContext";
import { formatDateTime } from "../utils/date";

export default function useTimerRecording(userId = null) {
  const { todos, updateTodo } = useTodos();
  const segment = useRef(null);
  const [recordMessage, setRecordMessage] = useState("");

  // 저장된 기록 상태
  const [{ records: allRecords, loadError }, setRecordState] = useState(() => {
    try {
      return { records: loadTimerRecords(), loadError: false };
    } catch {
      return { records: [], loadError: true };
    }
  });
  // 이 함수는 AI를 활용하여 생성한 코드입니다.
  const records = useMemo(() => getUserTimerRecords(allRecords, userId), [allRecords, userId]);

  // 이 함수는 AI를 활용하여 생성한 코드입니다.
  // 기록 저장
  const savePendingSegment = useCallback((measuredSeconds) => {
    const current = segment.current;
    if (current === null) return records;

    // 저장에 실패해 재시도하더라도 처음 정지한 시각과 측정값을 사용.
    current.record ??= {
      todoId: current.todoId,
      userId: current.userId,
      startedAt: current.startedAt,
      endedAt: current.endedAt ?? formatDateTime(),
      durationSeconds: measuredSeconds - current.startSeconds,
    };

    if (current.record.durationSeconds <= 0) {
      segment.current = null;
      return records;
    }

    try {
      const nextRecords = saveTimerRecord(current.record); // 저장

      segment.current = null;
      setRecordState({ records: nextRecords, loadError: false });
      setRecordMessage("");

      // 할당 시간을 채운 todo를 완료 상태로 갱신
      const todo = todos.find((item) => item.id === current.todoId);
      if (
        todo &&
        !todo.isCompleted &&
        Number.isFinite(todo.allocatedTimeSeconds) &&
        todo.allocatedTimeSeconds > 0 &&
        getTodoTimeUsage(todo, nextRecords).remainingSeconds === 0
      ) {
        updateTodo(todo.id, {
          isCompleted: true,
          completedAt: formatDateTime(new Date(current.record.endedAt)),
        });
      }

      return getUserTimerRecords(nextRecords, userId);
    } catch {
      setRecordMessage("기록을 저장하지 못했습니다. 다시 시도해 주세요.");
      return null;
    }
  }, [records, todos, updateTodo , userId]);

  // 이 함수는 AI를 활용하여 생성한 코드입니다.
  const getPendingSeconds = useCallback((measuredSeconds) => {
    const current = segment.current;
    if (current === null) return 0;
    return current.record?.durationSeconds ?? Math.max(measuredSeconds - current.startSeconds, 0);
  }, []);


  // 기록 측정 시작 
  const startSegment = (todoId, measuredSeconds) => {
    const current = segment.current;
    if (current && current.todoId === todoId && current.userId === userId && !current.record) {
      current.endedAt = null;
      return true;
    }
    if (!savePendingSegment(measuredSeconds)) return false;

    segment.current = {
      todoId,
      userId,
      startedAt: formatDateTime(),
      startSeconds: measuredSeconds,
      endedAt: null,
    };
    return true;
  };

  const pauseSegment = () => {
    if (segment.current && !segment.current.record) {
      segment.current.endedAt = formatDateTime();
    }
  };

  // 기록 제거
  const removeRecord = (recordId) => {
  try {
    const nextRecords = deleteTimerRecord(recordId);
    setRecordState({ records: nextRecords, loadError: false });
    setRecordMessage("");
  } catch {
    setRecordMessage("기록을 삭제하지 못했습니다. 다시 시도해 주세요.");
  }
};

  return { records, loadError, startSegment, pauseSegment, savePendingSegment, getPendingSeconds, removeRecord, recordMessage };
}
