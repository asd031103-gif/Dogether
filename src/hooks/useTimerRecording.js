import { useCallback, useRef, useState } from "react";
import { saveTimerRecord, loadTimerRecords, deleteTimerRecord } from "../utils/timerRecords";

export default function useTimerRecording(userId) {
  const segment = useRef(null);
  const [recordMessage, setRecordMessage] = useState("");

  // 저장된 기록 상태
  const [{ records, loadError }, setRecordState] = useState(() => {
    try {
      return { records: loadTimerRecords(), loadError: false };
    } catch {
      return { records: [], loadError: true };
    }
  });

  // 기록 저장
  const savePendingSegment = useCallback((measuredSeconds) => {
    const current = segment.current;
    if (current === null) return records;

    // 저장에 실패해 재시도하더라도 처음 정지한 시각과 측정값을 사용합니다.
    current.record ??= {
      todoId: current.todoId,
      userId,
      startedAt: current.startedAt,
      endedAt: new Date().toISOString(),
      durationSeconds: measuredSeconds - current.startSeconds,
    };

    if (current.record.durationSeconds <= 0) {
      segment.current = null;
      return records;
    }

    try {
      const nextRecords = saveTimerRecord(current.record);

      segment.current = null;
      setRecordState({ records: nextRecords, loadError: false });
      setRecordMessage("");

      return nextRecords;
    } catch {
      setRecordMessage("기록을 저장하지 못했습니다. 다시 시도해 주세요.");
      return null;
    }
  }, [records, userId]);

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

  return { records, loadError, startSegment, savePendingSegment, removeRecord, recordMessage };
}
