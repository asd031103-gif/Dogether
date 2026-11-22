function BestStreak({ item }) {
  return (
    <div>
      <h3>최고 연속 실천</h3>

      {item?.longestStreak > 0 ? (
        <p>
          {item.categoryName} · <strong>{item.longestStreak}일</strong>
        </p>
      ) : (
        <p>아직 완료한 할 일이 없어요.</p>
      )}
    </div>
  );
}

export default BestStreak;