import styles from "./TodoFilter.module.css";

const filterOptions = [
  { value: "all", label: "전체" },
  { value: "important", label: "중요" },
  { value: "today", label: "오늘" },
  { value: "completed", label: "완료" },
];

// 선택된 탭만 연한 파란 배경, 나머지는 글자만 (디자인 수정 D5)
// 공통 Button 모양을 페이지 CSS로 바꾸면 안 돼서(협업 규칙) 홈 전용 탭 버튼으로 만든다
export default function TodoFilter({ filter, onFilterChange }) {
  return (
    <div className={styles.filter}>
      {filterOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`${styles.tab} ${filter === option.value ? styles.active : ""}`}
          aria-pressed={filter === option.value}
          onClick={() => onFilterChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
