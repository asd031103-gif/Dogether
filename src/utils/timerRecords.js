const STORAGE_KEY = "dogether-timer-records";

// 시간 기록 불러오기 
export function loadTimerRecords() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === null) return [];

  const records = JSON.parse(stored);
  if (!Array.isArray(records)) {
    throw new Error("타이머 기록 형식이 올바르지 않습니다.");
  }

  return records;
}

// 시간 기록 저장 하기
export function saveTimerRecord({ todoId, startedAt, endedAt, durationSeconds }) {
  const records = loadTimerRecords();
  const lastId = records.reduce((maxId, record) => Math.max(maxId, record.id), 0);

  const timeRecord = {
    id: lastId + 1,
    todoId,
    startedAt,
    endedAt,
    durationSeconds,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([timeRecord, ...records]));
}