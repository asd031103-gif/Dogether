export function getHomePinType(goal) {
  if (goal.togetherGroupId != null) return "together";
  return goal.periodType === "week" ? "weekly" : null;
}

export function updateGoalForOwner(goals, id, userId, changes) {
  const goal = goals.find((item) => item.id === id && item.userId === userId);
  if (!goal) return goals;

  const updated = { ...goal, ...changes, id: goal.id, userId, togetherGroupId: goal.togetherGroupId };
  const pinType = getHomePinType(updated);
  updated.isShownOnHome = pinType !== null && (
    changes.isShownOnHome ?? (pinType === getHomePinType(goal) && goal.isShownOnHome === true)
  ) === true;
  if (typeof changes.isShownOnHome === "boolean" && pinType !== null) {
    updated.isHiddenOnHome = !changes.isShownOnHome;
  } else if (pinType !== getHomePinType(goal)) {
    updated.isHiddenOnHome = false;
  }

  return goals.map((item) => {
    if (item === goal) return updated;
    if (updated.isShownOnHome && item.userId === userId &&
      item.isShownOnHome && getHomePinType(item) === pinType) {
      return { ...item, isShownOnHome: false, isHiddenOnHome: true };
    }
    return item;
  });
}

export function canShowOnHome(goal) {
  return goal.isHiddenOnHome !== true;
}

export function compareHomeGoals(a, b) {
  return Number(b.isShownOnHome === true) - Number(a.isShownOnHome === true)
    || a.endDate.localeCompare(b.endDate);
}
