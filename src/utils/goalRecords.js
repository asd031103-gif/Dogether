export const GOAL_RECORDS_KEY = "dogether-goal-records";

export function loadGoalRecords(storage) {
  try {
    const records = JSON.parse(storage.getItem(GOAL_RECORDS_KEY));
    return Array.isArray(records) ? records : [];
  } catch {
    return [];
  }
}
