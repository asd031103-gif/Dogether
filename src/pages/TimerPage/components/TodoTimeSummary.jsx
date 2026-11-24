import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import TodoList from "../../TodoPage/components/TodoList";
import styles from "./TodoTimeSummary.module.css";

function TodoTimeSummary({onTimerCallback}) {

  return (
    <>
        <TodoList onTimerClick={onTimerCallback} />
    </>
  );
}

export default TodoTimeSummary;
