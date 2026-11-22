const STORAGE_KEY = "dogether-timer-records";
const RECORDS_CHANGED = "dogether-timer-records-changed";
let lastRaw;
let lastSnapshot = [];

export function getTimerRecordSnapshot() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== lastRaw) {
    lastRaw = raw;
    try {
      lastSnapshot = loadTimerRecords();
    } catch {
      lastSnapshot = [];
    }
  }
  return lastSnapshot;
}

export function subscribeToTimerRecords(listener) {
  function onStorage(event) {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  }
  window.addEventListener(RECORDS_CHANGED, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(RECORDS_CHANGED, listener);
    window.removeEventListener("storage", onStorage);
  };
}

function persistTimerRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  window.dispatchEvent(new Event(RECORDS_CHANGED));
}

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
export function saveTimerRecord({ todoId, startedAt, endedAt, durationSeconds, userId }) {

  const records = loadTimerRecords();
  const lastId = records.reduce((maxId, record) => Math.max(maxId, record.id), 0);

  const timeRecord = {
    id: lastId + 1,
    todoId,
    userId,
    startedAt,
    endedAt,
    durationSeconds,
  };
  const newRecordsList = [timeRecord, ...records];

  persistTimerRecords(newRecordsList);
  return newRecordsList;
}

// 기록 삭제
export function deleteTimerRecord(recordId) {
  const nextRecords = loadTimerRecords().filter(
    (record) => record.id !== recordId
  );

  persistTimerRecords(nextRecords);
  return nextRecords;
}

export function getUserTimerRecords(records, userId) {
  // 사용자 구분을 도입하기 전의 기록은 기존 테스트 사용자 A 소유다.
  return records.filter((record) => (record.userId ?? 101) === userId);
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