export const GOALS_KEY = "dogether-goals";
export const TODOS_KEY = "dogether-todos";

export function nextGoalId(goals, todos, goalRecords = []) {
  const ids = [...goals.map(({ id }) => id), ...todos.map(({ goalId }) => goalId),
    ...goalRecords.map(({ goalId }) => goalId)];
  return ids.reduce((max, id) => Number.isSafeInteger(id) ? Math.max(max, id) : max, 0) + 1;
}

// Record the plan before updating either list, so a reload can finish a partial write.
const MIGRATION_KEY = "dogether-goal-id-migration";

export function migrateStoredGoalIds(storage) {
  const goals = JSON.parse(storage.getItem(GOALS_KEY));
  if (!Array.isArray(goals)) return;
  const storedTodos = JSON.parse(storage.getItem(TODOS_KEY));
  const todos = Array.isArray(storedTodos) ? storedTodos : [];
  let replacements = JSON.parse(storage.getItem(MIGRATION_KEY));
  if (!replacements) {
    const legacyIds = goals.map(({ id }) => id).filter((id) => typeof id === "string");
    if (!legacyIds.length) return;
    const firstId = nextGoalId(goals, todos);
    replacements = [...new Set(legacyIds)].map((id, index) => [id, firstId + index]);
    storage.setItem(MIGRATION_KEY, JSON.stringify(replacements));
  }
  const ids = new Map(replacements);
  const resolve = (id) => ids.get(id) ?? id;
  if (Array.isArray(storedTodos)) {
    storage.setItem(TODOS_KEY, JSON.stringify(todos.map((todo) => ({ ...todo, goalId: resolve(todo.goalId) }))));
  }
  storage.setItem(GOALS_KEY, JSON.stringify(goals.map((goal) => ({
    ...goal, id: resolve(goal.id), togetherGroupId: resolve(goal.togetherGroupId),
  }))));
  storage.removeItem(MIGRATION_KEY);
}
