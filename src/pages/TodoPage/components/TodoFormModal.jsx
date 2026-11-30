import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import Button from "../../../components/common/ui/Button";
import Select from "../../../components/common/ui/Select";
import { useTodos, useCategories } from "../../../contexts/todoContext";
import { useGoals } from "../../../contexts/goalContext";
import { formatDate } from "../../../utils/date";
import segmentedStyles from "../../../components/common/ui/Segmented.module.css";
import InfoIcon from "./InfoIcon";
import styles from "./TodoFormModal.module.css";

const NEW_CATEGORY = "new";
const CATEGORY_NAME_MAX = 10;

const priorityOptions = [
  { value: "high", label: "높음" },
  { value: "medium", label: "보통" },
  { value: "low", label: "낮음" },
];

export default function TodoFormModal({ todo, onClose, date, kindTabs }) {
  const { addTodo, updateTodo, addCategory } = useTodos();
  const categories = useCategories();
  const { myGoals } = useGoals();
  const [goalId, setGoalId] = useState(String(todo?.goalId ?? ""));
  const [goalAmount, setGoalAmount] = useState(todo?.goalAmount ?? 1);
  const selectedGoal = myGoals.find((goal) => String(goal.id) === goalId);
  const goalOptions = [
    { value: "", label: "선택 안 함" },
    ...myGoals.map((goal) => ({ value: String(goal.id), label: goal.title })),
  ];
  const isEdit = Boolean(todo);

  const [title, setTitle] = useState(todo ? todo.title : "");
  const [dueDate, setDueDate] = useState((todo && todo.dueDate) || date || formatDate());
  const [isRange, setIsRange] = useState(Boolean(todo && todo.startDate));
  const [startDate, setStartDate] = useState((todo && (todo.startDate || todo.dueDate)) || date || formatDate());
  const [scheduledTime, setScheduledTime] = useState((todo && todo.scheduledTime) || "");
  const allocatedMinutes = Math.round(((todo && todo.allocatedTimeSeconds) || 0) / 60);
  const [estimateHours, setEstimateHours] = useState(allocatedMinutes >= 60 ? String(Math.floor(allocatedMinutes / 60)) : "");
  const [estimateMinutes, setEstimateMinutes] = useState(allocatedMinutes % 60 ? String(allocatedMinutes % 60) : "");
  const [priority, setPriority] = useState((todo && todo.priority) || "medium");
  const [categoryId, setCategoryId] = useState(
    todo && todo.categoryId ? String(todo.categoryId) : ""
  );
  const [memo, setMemo] = useState((todo && todo.memo) || "");
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  const categoryOptions = [
    { value: "", label: "선택 안 함" },
    ...categories.map((category) => ({
      value: String(category.id),
      label: category.name,
    })),
    { value: NEW_CATEGORY, label: "+ 직접 입력" },
  ];

  function handleCategoryChange(value) {
    if (value === NEW_CATEGORY) {
      setIsAddingCategory(true);
      return;
    }
    setCategoryId(value);
  }

  // 카테고리 직접 추가
  function handleAddCategory() {
    const id = addCategory(newCategoryName);
    if (id === null) return;
    setCategoryId(String(id));
    setNewCategoryName("");
    setIsAddingCategory(false);
  }

  // 저장
  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;

    const todoInput = {
      title: title.trim(),
      goalId: selectedGoal?.id ?? null,
      goalAmount: selectedGoal?.type === "quantity" ? Number(goalAmount) : undefined,
      dueDate,
      startDate: isRange && startDate < dueDate ? startDate : undefined,
      priority,
      categoryId: categoryId ? Number(categoryId) : null,
      scheduledTime: scheduledTime || undefined,
      allocatedTimeSeconds: Math.max(0, Math.round(Number(estimateHours || 0) * 60 + Number(estimateMinutes || 0))) * 60,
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
      <form className={styles.form} onSubmit={handleSubmit}>
        {kindTabs}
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
            {isRange ? (
              <div className={styles.dateRange}>
                <input
                  type="date"
                  className={styles.input}
                  value={startDate}
                  onChange={(event) => {
                    const next = event.target.value;
                    setStartDate(next);
                    if (next > dueDate) setDueDate(next);
                  }}
                  aria-label="시작일"
                  required
                />
                <span aria-hidden="true">~</span>
                <input
                  type="date"
                  className={styles.input}
                  value={dueDate}
                  min={startDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  aria-label="마감일"
                  required
                />
              </div>
            ) : (
              <input
                type="date"
                className={styles.input}
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                aria-label="날짜"
                required
              />
            )}
          </div>

          <label className={`${styles.row} ${styles.rangeToggle}`}>
            <span />
            <span className={styles.rangeToggleText}>
              <input
                type="checkbox"
                checked={isRange}
                onChange={(event) => {
                  if (event.target.checked) setStartDate(dueDate);
                  setIsRange(event.target.checked);
                }}
              />
              여러 날에 걸쳐 하기
            </span>
          </label>

          <label className={styles.row}>
            <span className={styles.label}>
              <InfoIcon name="clock" className={styles.icon} />
              시작 시각
            </span>
            <input
              type="time"
              className={styles.input}
              value={scheduledTime}
              onChange={(event) => setScheduledTime(event.target.value)}
            />
          </label>

          <div className={styles.row}>
            <span className={styles.label}>
              <InfoIcon name="timer" className={styles.icon} />
              예상 시간
            </span>
            <div className={styles.duration}>
              <input
                type="number"
                className={styles.input}
                min="0"
                max="23"
                value={estimateHours}
                onChange={(event) => setEstimateHours(event.target.value)}
                aria-label="예상 시간 (시간)"
                placeholder="0"
              />
              <span className={styles.unit}>시간</span>
              <input
                type="number"
                className={styles.input}
                min="0"
                max="59"
                value={estimateMinutes}
                onChange={(event) => setEstimateMinutes(event.target.value)}
                aria-label="예상 시간 (분)"
                placeholder="0"
              />
              <span className={styles.unit}>분</span>
            </div>
          </div>

          <div className={styles.row}>
            <span className={styles.label} id="priority-label">
              <InfoIcon name="priority" className={styles.icon} />
              중요도
            </span>
            <div className={segmentedStyles.segmented} role="group" aria-labelledby="priority-label">
              {priorityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`${segmentedStyles.segment} ${priority === option.value ? segmentedStyles.active : ""}`}
                  aria-pressed={priority === option.value}
                  onClick={() => setPriority(option.value)}
                >
                  <span className={`${styles.priorityDot} ${styles[option.value]}`} aria-hidden="true" />
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <label className={styles.row}>
            <span className={styles.label}>
              <InfoIcon name="category" className={styles.icon} />
              카테고리
            </span>
            <Select options={categoryOptions} value={categoryId} onChange={handleCategoryChange} />
          </label>

          {isAddingCategory && (
            <div className={styles.row}>
              <span aria-hidden="true" />
              <div className={styles.newCategory}>
                <input
                  className={styles.input}
                  value={newCategoryName}
                  onChange={(event) => setNewCategoryName(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      handleAddCategory();
                    }
                  }}
                  maxLength={CATEGORY_NAME_MAX}
                  placeholder={`새 카테고리 (${CATEGORY_NAME_MAX}자 이내)`}
                  aria-label="새 카테고리 이름"
                  autoFocus
                />
                <Button variant="secondary" onClick={handleAddCategory} disabled={!newCategoryName.trim()}>
                  추가
                </Button>
                <Button variant="text" onClick={() => setIsAddingCategory(false)}>
                  취소
                </Button>
              </div>
            </div>
          )}

          <label className={styles.row}>
            <span className={styles.label}>
              <InfoIcon name="goal" className={styles.icon} />
              연결 목표
            </span>
            <Select options={goalOptions} value={selectedGoal ? goalId : ""} onChange={setGoalId} />
          </label>

          {selectedGoal && selectedGoal.type === "quantity" && (
            <label className={styles.row}>
              <span className={styles.label}>기여량 ({selectedGoal.unit})</span>
              <input
                className={styles.input}
                type="number"
                min="0.01"
                step="any"
                required
                value={goalAmount}
                onChange={(event) => setGoalAmount(event.target.value)}
              />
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
            {isEdit ? "저장" : "추가"}
          </button>
        </div>
      </form>
    </Modal>
  );
}