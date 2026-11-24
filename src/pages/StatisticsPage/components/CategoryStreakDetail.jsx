function CategoryStreakDetail({ item }) {
  if (!item) return null;

  return (
    <div>
      <h3>{item.categoryName} 실천 기록</h3>

      <dl>
        <div>
          <dt>현재 연속</dt>
          <dd>{item.currentStreak}일</dd>
        </div>
        <div>
          <dt>최장 연속</dt>
          <dd>{item.longestStreak}일</dd>
        </div>
        <div>
          <dt>총 실천 일수</dt>
          <dd>{item.practicedDayCount}일</dd>
        </div>
      </dl>

      <p>
        {item.practicedToday
          ? "오늘도 실천했어요!"
          : item.currentStreak > 0
            ? "오늘 할 일을 완료하면 연속 기록이 이어져요."
            : "할 일 하나를 완료하고 실천을 시작해 보세요."}
      </p>

      {item.lastPracticedDate && (
        <p>최근 실천일 {item.lastPracticedDate}</p>
      )}
    </div>
  );
}

export default CategoryStreakDetail;