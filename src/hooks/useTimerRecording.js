import { useCallback, useRef, useState } from "react";
import { saveTimerRecord } from "../utils/timerRecords";

export default function useTimerRecording() {
  const segment = useRef(null);
  const [recordMessage, setRecordMessage] = useState("");

  // 기록 저장
  const savePendingSegment = useCallback((measuredSeconds) => {
    const current = segment.current;
    if (current === null) return true;

    // 저장에 실패해 재시도하더라도 처음 정지한 시각과 측정값을 사용합니다.
    current.record ??= {
      todoId: current.todoId,
      startedAt: current.startedAt,
      endedAt: new Date().toISOString(),
      durationSeconds: measuredSeconds - current.startSeconds,
    };

    if (current.record.durationSeconds <= 0) {
      segment.current = null;
      return true;
    }

    try {
      saveTimerRecord(current.record);
    } catch {
      setRecordMessage("기록을 저장하지 못했습니다. 다시 시도해 주세요.");
      return false;
    }

    segment.current = null;
    setRecordMessage("");
    return true;
  }, []);
 
  // 기록 측정 시작 
  const startSegment = (todoId, measuredSeconds) => {
    if (!savePendingSegment(measuredSeconds)) return false;

    segment.current = {
      todoId,
      startedAt: new Date().toISOString(),
      startSeconds: measuredSeconds,
    };
    return true;
  };

  return { startSegment, savePendingSegment, recordMessage };
}