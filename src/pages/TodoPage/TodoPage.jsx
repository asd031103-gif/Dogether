import Button from "../../components/common/ui/Button";
import Select from "../../components/common/ui/Select";
import Modal from "../../components/common/ui/Modal";

import { useState } from "react";


function TodoPage() {
  const [category, setCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const options = [
    { value: "all", label: "전체" },
    { value: "study", label: "공부" },
    { value: "exercise", label: "독서" },
    { value: "exercise", label: "운동" },
    { value: "exercise", label: "취미" },
    { value: "exercise", label: "ETC" }
  ];

  const handleClick = () => {
    alert("버튼 클릭!");
  };


  return (
    <main>
      <h1>Todo 페이지</h1>

      <Button onClick={handleClick}>
        테스트
      </Button>

      <Button disabled>
        비활성화
      </Button>

      <Select
        options={options}
        value={category}
        onChange={setCategory}
      />

      <Button onClick={() => setIsModalOpen(true)}>
        할 일 추가
      </Button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="할 일 추가"
      >
        <p>새로운 할 일을 입력하세요.</p>

        <input type="text" placeholder="할 일 입력" />

        <Button onClick={() => setIsModalOpen(false)}>
          추가하기
        </Button>
      </Modal>

    </main>)
}

export default TodoPage;