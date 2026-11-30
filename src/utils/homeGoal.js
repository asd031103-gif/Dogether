export function getHomePinType(goal, goals = []) {
  if (goal.togetherGroupId != null || goals.some((item) => item.togetherGroupId === goal.id)) {
    return "together";
  }
  return goal.periodType === "week" ? "weekly" : null;
}

export function updateGoalForOwner(goals, id, userId, changes) {
  const goal = goals.find((item) => item.id === id && item.userId === userId);
  if (!goal) return goals;

  const updated = { ...goal, ...changes, id: goal.id, userId, togetherGroupId: goal.togetherGroupId };
  const previousPinType = getHomePinType(goal, goals);
  const pinType = getHomePinType(updated, goals);
  updated.isShownOnHome = pinType !== null && (
    changes.isShownOnHome ?? (pinType === previousPinType && goal.isShownOnHome === true)
  ) === true;
  if (typeof changes.isShownOnHome === "boolean" && pinType !== null) {
    updated.isHiddenOnHome = !changes.isShownOnHome;
  } else if (pinType !== previousPinType) {
    updated.isHiddenOnHome = false;
  }

  return goals.map((item) => {
    if (item === goal) return updated;
    if (updated.isShownOnHome && item.userId === userId &&
      item.isShownOnHome && getHomePinType(item, goals) === pinType) {
      return { ...item, isShownOnHome: false, isHiddenOnHome: true };
    }
    return item;
  });
}

export function clearChangedHomePins(previous, next) {
  const oldGoals = new Map(previous.map((goal) => [goal.id, goal]));
  return next.map((goal) => {
    const old = oldGoals.get(goal.id);
    return old && getHomePinType(old, previous) !== getHomePinType(goal, next)
      ? { ...goal, isShownOnHome: false, isHiddenOnHome: false }
      : goal;
  });
}

export function canShowOnHome(goal) {
  return goal.isHiddenOnHome !== true;
}

export function compareHomeGoals(a, b) {
  return Number(b.isShownOnHome === true) - Number(a.isShownOnHome === true)
    || a.endDate.localeCompare(b.endDate);
}
