import { useState } from "react";

import Button from "../../components/common/ui/Button";
import Select from "../../components/common/ui/Select";
import Modal from "../../components/common/ui/Modal";

import styles from "./TodoPage.module.css";
import GreetingHeader from "./components/GreetingHeader";
import WeekPracticeStrip from "./components/WeekPracticeStrip";

const categoryOptions = [
  { value: "all", label: "전체" },
  { value: "study", label: "공부" },
  { value: "reading", label: "독서" },
  { value: "exercise", label: "운동" },
  { value: "hobby", label: "취미" },
  { value: "etc", label: "ETC" },
];

const weekDays = [
  { dayName: "월", date: 16, isPracticed: true, isToday: false },
  { dayName: "화", date: 17, isPracticed: true, isToday: false },
  { dayName: "수", date: 18, isPracticed: true, isToday: true },
  { dayName: "목", date: 19, isPracticed: false, isToday: false },
  { dayName: "금", date: 20, isPracticed: false, isToday: false },
  { dayName: "토", date: 21, isPracticed: false, isToday: false },
  { dayName: "일", date: 22, isPracticed: false, isToday: false },
];

function TodoPage() {
  const displayName = "유빈";
  const [category, setCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <GreetingHeader displayName={displayName} />

        <WeekPracticeStrip
          monthLabel={11}
          currentStreakDays={3}
          weekDays={weekDays}
        />

        <div className={styles.toolbar}>
          <Select
            options={categoryOptions}
            value={category}
            onChange={setCategory}
          />

          <Button onClick={() => setIsModalOpen(true)}>할 일 추가</Button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="할 일 추가"
        >
          <p>새로운 할 일을 입력하세요.</p>

          <input type="text" placeholder="할 일 입력" />

          <Button onClick={() => setIsModalOpen(false)}>추가하기</Button>
        </Modal>
      </div>
    </div>
  );
}

export default TodoPage;
