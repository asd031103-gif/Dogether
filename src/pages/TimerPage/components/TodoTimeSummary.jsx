import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import TodoList from "../../TodoPage/components/TodoList";
import styles from "./TodoTimeSummary.module.css";

function TodoTimeSummary() {

  return (
    <>
        <TodoList className={styles.panel}/>
    </>
  );
}

export default TodoTimeSummary;
