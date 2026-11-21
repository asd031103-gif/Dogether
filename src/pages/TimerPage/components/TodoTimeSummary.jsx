import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import TodoList from "../../TodoPage/components/TodoList";
import styles from "./TodoTimeSummary.module.css";

function TodoTimeSummary() {

  return (
    <>
        {/* 타이머 화면 안이라 ▶(타이머로 이동) 버튼은 숨김 — 유빈 추가 */}
        <TodoList className={styles.panel} showTimerButton={false} />
    </>
  );
}

export default TodoTimeSummary;
