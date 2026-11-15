import Select from "../../../components/common/ui/Select";

function TodoSelector({ todos, selectedTodoId, onChange, disabled }) {
    const options = [
        { value: "", label: "선택 안 함" },
        ...todos.map(todo => ({
            value: String(todo.id),
            label: todo.title,
        })),
    ];


    return (
        <label>
            할 일 {" "}
            <Select
                options={options}
                value={selectedTodoId === null ? "" : String(selectedTodoId)}
                onChange={(value) => onChange(value === "" ? null : Number(value))}
                disabled={disabled}
            />

        </label>
    )
}

export default TodoSelector;