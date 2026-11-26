import { useGoals } from "../../../contexts/goalContext";
import { priorityLabels, getCategoryStyleKey } from "../../../data/todoData";
import { formatDuration, formatMonthDay } from "../../../utils/date";
import InfoIcon from "./InfoIcon";
import styles from "./TodoItem.module.css";

function ClockIcon() {
  return (
    <svg className={styles.clockIcon} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.5V8l2.5 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// 예상 시간 모래시계 (시계 아이콘과 같은 선 굵기·크기)
function HourglassIcon() {
  return (
    <svg className={styles.clockIcon} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 2h8M4 14h8M5 2v2.5L8 8l3-3.5V2M5 14v-2.5L8 8l3 3.5V14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg className={styles.playIcon} viewBox="0 0 16 16" aria-hidden="true">
      {/* 모서리가 둥근 재생 삼각형, 동그라미 가운데로 보이게 살짝 오른쪽 */}
      <path d="M6 4.8c0-.6.6-.9 1.1-.6l4.6 2.9c.5.3.5 1 0 1.3l-4.6 2.9c-.5.3-1.1 0-1.1-.6z" fill="currentColor" />
    </svg>
  );
}

// 할 일 줄 (1줄, 격자): [체크] 제목 [카테고리] ······ [시간] [중요도] [▶]
// 시간·중요도·▶는 줄마다 같은 오른쪽 열 → 위아래로 세로 정렬
// onStartTimer가 없으면(타이머 화면 안) ▶를 그리지 않는다
// isCompact: 좁은 자리(캘린더 오른쪽 패널)용 2줄 — [체크] 제목 [칩] ··· [중요도] / 아래 줄에 시간
export default function TodoItem({ todo, categoryName, onToggle, onOpen, onStartTimer, isCompact = false }) {
  // 카테고리가 없으면 "기타"로 보여 준다 (저장값 categoryId는 null 그대로)
  const shownCategory = categoryName ?? "기타";
  // 연결한 목표 (todo.goalId로 내 목표에서 찾기, 없으면 칩 안 보임)
  const { myGoals } = useGoals();
  const linkedGoal = myGoals.find((goal) => goal.id === todo.goalId);
  // 시각과 예상 시간 중 있는 것만 " · "로 잇는다 → "10:00 · 1시간 30분"
  // "~11월 25일 · 19:00 시작 · 예상 1시간 30분" (뜻을 글자로 붙여서 숫자만 보고 헷갈리지 않게)
  const duration = formatDuration(todo.allocatedTimeSeconds ?? 0);
  // 글자를 줄이려고 "시작·예상" 대신 아이콘으로 뜻 표시 (D23): "~11월 25일 · 🕑 19:00 · ⏳ 1시간 30분"
  // 마우스를 올리면 title로 "시작 시각 / 예상 시간" 글자가 뜬다
  const timeParts = [
    todo.startDate && { key: "due", title: "마감일", text: `~${formatMonthDay(todo.dueDate, false)}` }, // 기간 할 일만
    todo.scheduledTime && { key: "start", title: "시작 시각", icon: <ClockIcon />, text: todo.scheduledTime },
    duration && { key: "duration", title: "예상 시간", icon: <HourglassIcon />, text: duration },
  ].filter(Boolean);

  const categoryKey = getCategoryStyleKey(todo.categoryId);

  return (
    <li
      className={`${styles.item} ${todo.isCompleted ? styles.completed : ""} ${onStartTimer ? "" : styles.noTimer} ${
        isCompact ? styles.compact : ""
      }`}
      // 줄 아무 곳(칩·메모 아이콘·시간)을 눌러도 상세 창 (캘린더 일정 줄과 같게).
      // 체크·▶·제목은 자기 버튼이 따로 처리하니 건너뜀 (제목은 두 번 열리지 않게)
      onClick={(e) => {
        if (e.target.closest("input, label, button")) return;
        onOpen();
      }}
    >
      <label className={styles.checkArea}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={todo.isCompleted}
          onChange={() => onToggle(todo.id)}
          aria-label={`${todo.title} 완료`}
        />
      </label>

      {/* 왼쪽: 제목(긴 제목은 … 처리) + 카테고리 알약 칩 */}
      <div className={styles.main}>
        {/* 제목을 누르면 상세 창이 열린다 (수정·삭제도 상세 창에서) */}
        <button type="button" className={styles.titleButton} onClick={onOpen}>
          {todo.title}
        </button>
        <span className={`${styles.category} ${styles[categoryKey]}`}>{shownCategory}</span>
        {linkedGoal && (
          <span className={styles.goal} title={`연결 목표: ${linkedGoal.title}`}>
            <InfoIcon name="goal" className={styles.goalIcon} />
            <span className={styles.goalTitle}>{linkedGoal.title}</span>
          </span>
        )}
        {/* 메모가 있으면 회색 메모 아이콘만 (상세 창 메모 아이콘과 같은 그림, 마우스 올리면 내용) */}
        {todo.memo && (
          <span className={styles.memoIcon} title={todo.memo} role="img" aria-label="메모 있음">
            <InfoIcon name="memo" className={styles.clockIcon} />
          </span>
        )}
      </div>

      {/* 오른쪽 열 1: 시간 (오른쪽 맞춤) */}
      {timeParts.length > 0 && (
        <span className={styles.time}>
          {timeParts.map((part, i) => (
            <span key={part.key} className={styles.timePart} title={part.title}>
              {i > 0 && <span aria-hidden="true">·</span>}
              {part.icon}
              <span>
                <span className={styles.srOnly}>{part.title} </span>
                {part.text}
              </span>
            </span>
          ))}
        </span>
      )}

      {/* 오른쪽 열 2: 중요도 글자 (고정 폭). 완료하면 숨기지만 칸은 남아 시간 열이 안 어긋난다 */}
      {!todo.isCompleted && (
        <span className={`${styles.priority} ${styles[todo.priority]}`}>
          {priorityLabels[todo.priority]}
        </span>
      )}

      {/* 오른쪽 열 3: 타이머로 이동 (창호님 동의 2026-11-21). 끝난 할 일에는 없음, 칸은 유지 */}
      {onStartTimer && !todo.isCompleted && (
        <button
          type="button"
          className={styles.timerButton}
          onClick={onStartTimer}
          aria-label={`${todo.title} 타이머 시작`}
        >
          <span className={styles.playCircle}>
            <PlayIcon />
          </span>
        </button>
      )}
    </li>
  );
}
