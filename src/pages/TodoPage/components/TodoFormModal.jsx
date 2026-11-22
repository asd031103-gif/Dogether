import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import Select from "../../../components/common/ui/Select";
import { useTodos, useCategories } from "../../../contexts/todoContext";
import { useGoals } from "../../../contexts/goalContext";
import { formatDate } from "../../../utils/date";
import InfoIcon from "./InfoIcon";
import styles from "./TodoFormModal.module.css";

const priorityOptions = [
  { value: "high", label: "높음" },
  { value: "medium", label: "보통" },
  { value: "low", label: "낮음" },
];

// todo를 받으면 "수정", 안 받으면 "추가"
export default function TodoFormModal({ todo, onClose }) {
  const { addTodo, updateTodo } = useTodos();
  const categories = useCategories();
  const { myGoals } = useGoals();
  const [goalId, setGoalId] = useState(String(todo?.goalId ?? ""));
  const [goalAmount, setGoalAmount] = useState(todo?.goalAmount ?? 1);
  const selectedGoal = myGoals.find((goal) => String(goal.id) === goalId);
  const isEdit = Boolean(todo);

  const [title, setTitle] = useState(todo?.title ?? "");
  const [dueDate, setDueDate] = useState(todo?.dueDate ?? formatDate());
  const [scheduledTime, setScheduledTime] = useState(todo?.scheduledTime ?? "");
  const [priority, setPriority] = useState(todo?.priority ?? "medium");
  // 기본은 "선택 안 함"(null 저장, 명세). 화면에서는 null을 "기타"로 보여 준다
  const [categoryId, setCategoryId] = useState(
    todo?.categoryId ? String(todo.categoryId) : ""
  );
  const [memo, setMemo] = useState(todo?.memo ?? "");

  const categoryOptions = [
    { value: "", label: "선택 안 함" },
    ...categories.map((category) => ({
      value: String(category.id),
      label: category.name,
    })),
  ];

  function handleSubmit(event) {
    event.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 것을 막는다
    if (!title.trim()) return;

    const todoInput = {
      title: title.trim(),
      goalId: selectedGoal?.id ?? null,
      goalAmount: selectedGoal?.type === "quantity" ? Number(goalAmount) : undefined,
      dueDate,
      priority,
      categoryId: categoryId ? Number(categoryId) : null,
      // 비어 있으면 필드를 생략한다 (팀 규칙). undefined는 저장할 때 빠진다.
      scheduledTime: scheduledTime || undefined,
      memo: memo.trim() || undefined,
    };

    if (isEdit) {
      updateTodo(todo.id, todoInput);
    } else {
      addTodo(todoInput);
    }
    onClose();
  }

  return (
    <Modal isOpen onClose={onClose} title={isEdit ? "할 일 수정" : "할 일 추가"}>
      {/* 상세 팝업과 같은 모양: 아이콘 + 고정 폭 라벨 + 입력칸 */}
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <label className={styles.row}>
            <span className={styles.label}>
              <InfoIcon name="title" className={styles.icon} />
              제목
            </span>
            <input
              className={styles.input}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="할 일을 입력하세요"
              required
              autoFocus
            />
          </label>

          <div className={styles.row}>
            <span className={styles.label}>
              <InfoIcon name="date" className={styles.icon} />
              날짜
            </span>
            <div className={styles.pair}>
              <input
                type="date"
                className={styles.input}
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                aria-label="날짜"
                required
              />
              <input
                type="time"
                className={styles.input}
                value={scheduledTime}
                onChange={(event) => setScheduledTime(event.target.value)}
                aria-label="시간 (선택)"
              />
            </div>
          </div>

          <label className={styles.row}>
            <span className={styles.label}>
              <InfoIcon name="priority" className={styles.icon} />
              중요도
            </span>
            <Select options={priorityOptions} value={priority} onChange={setPriority} />
          </label>

          <label className={styles.row}>
            <span className={styles.label}>
              <InfoIcon name="category" className={styles.icon} />
              카테고리
            </span>
            <Select options={categoryOptions} value={categoryId} onChange={setCategoryId} />
          </label>

          <label className={styles.row}>
            <span className={styles.label}>연결 목표</span>
            <select className={styles.input} value={selectedGoal ? goalId : ""} onChange={(event) => setGoalId(event.target.value)}>
              <option value="">선택 안 함</option>
              {myGoals.map((goal) => <option key={goal.id} value={goal.id}>{goal.title}</option>)}
            </select>
          </label>
          {selectedGoal?.type === "quantity" && (
            <label className={styles.row}>
              <span className={styles.label}>기여량 ({selectedGoal.unit})</span>
              <input className={styles.input} type="number" min="0.01" step="any" required
                value={goalAmount} onChange={(event) => setGoalAmount(event.target.value)} />
            </label>
          )}

          <label className={`${styles.row} ${styles.topAligned}`}>
            <span className={styles.label}>
              <InfoIcon name="memo" className={styles.icon} />
              메모
            </span>
            <textarea
              className={`${styles.input} ${styles.textarea}`}
              rows={3}
              value={memo}
              onChange={(event) => setMemo(event.target.value)}
              placeholder="메모 (선택)"
            />
          </label>
        </div>

        <div className={styles.actions}>
          <button type="button" className={`${styles.actionButton} ${styles.cancel}`} onClick={onClose}>
            취소
          </button>
          <button
            type="submit"
            className={`${styles.actionButton} ${styles.submit}`}
            disabled={!title.trim()}
          >
            {isEdit ? "저장하기" : "추가하기"}
          </button>
        </div>
      </form>
    </Modal>
  );
}