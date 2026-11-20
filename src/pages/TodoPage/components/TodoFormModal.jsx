import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import Button from "../../../components/common/ui/Button";
import Select from "../../../components/common/ui/Select";
import { useTodos, useCategories } from "../../../contexts/todoContext";
import { formatDate } from "../../../utils/date";
import styles from "./TodoFormModal.module.css";

const priorityOptions = [
  { value: "high", label: "높음" },
  { value: "medium", label: "보통" },
  { value: "low", label: "낮음" },
];

// todo를 받으면 "수정", 안 받으면 "추가"
// shortcut: 목표 연결(goalId) 선택은 태규님 목표 데이터 연동 때 추가 (6단계)
export default function TodoFormModal({ todo, onClose }) {
  const { addTodo, updateTodo } = useTodos();
  const categories = useCategories();
  const isEdit = Boolean(todo);

  const [title, setTitle] = useState(todo?.title ?? "");
  const [dueDate, setDueDate] = useState(todo?.dueDate ?? formatDate());
  const [scheduledTime, setScheduledTime] = useState(todo?.scheduledTime ?? "");
  const [priority, setPriority] = useState(todo?.priority ?? "medium");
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
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.field}>
          <span className={styles.label}>제목</span>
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
          <label className={styles.field}>
            <span className={styles.label}>날짜</span>
            <input
              type="date"
              className={styles.input}
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              required
            />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>시간 (선택)</span>
            <input
              type="time"
              className={styles.input}
              value={scheduledTime}
              onChange={(event) => setScheduledTime(event.target.value)}
            />
          </label>
        </div>

        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>중요도</span>
            <Select
              options={priorityOptions}
              value={priority}
              onChange={setPriority}
            />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>카테고리</span>
            <Select
              options={categoryOptions}
              value={categoryId}
              onChange={setCategoryId}
            />
          </label>
        </div>

        <label className={styles.field}>
          <span className={styles.label}>메모 (선택)</span>
          <textarea
            className={`${styles.input} ${styles.textarea}`}
            rows={3}
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
          />
        </label>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            취소
          </Button>
          <Button type="submit" disabled={!title.trim()}>
            {isEdit ? "저장" : "추가하기"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}