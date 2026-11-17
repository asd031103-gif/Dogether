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

// 새로운 시간 기록 추가 및 저장 하기 return 기록 배열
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
  const newRecordsList = [timeRecord, ...records];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newRecordsList));
  return newRecordsList;
}

// 기록 삭제
export function deleteTimerRecord(recordId) {
  const nextRecords = loadTimerRecords().filter(
    (record) => record.id !== recordId
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecords));
  return nextRecords;
}

// todo 누적 기록 계산 및 남은 시간 계산 return {누적 시간, 남은 시간}
export function getTodoTimeUsage(todo, records) {
  const usedSeconds = records.reduce((total, record) => {
    return record.todoId === todo.id
      ? total + record.durationSeconds
      : total;
  }, 0);

  return {
    usedSeconds,
    remainingSeconds: Math.max(todo.allocatedTimeSeconds - usedSeconds, 0),
  };
}