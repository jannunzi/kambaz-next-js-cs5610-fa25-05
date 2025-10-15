import { Button } from "react-bootstrap";
import { Todo } from "./TodoItem";
import { useSelector, useDispatch } from "react-redux";
import { setTodo, addTodo, updateTodo } from "./todosReducer";

export default function TodoForm() {
  const todo = useSelector((state: any) => state.todosReducer.todo) as Todo;
  const dispatch = useDispatch();
  return (
    <>
      <Button
        onClick={() => dispatch(addTodo(todo))}
        className="mb-2 w-25 float-end"
        variant="primary"
      >
        Add
      </Button>
      <Button
        onClick={() => dispatch(updateTodo(todo))}
        className="mb-2 w-25 float-end"
        variant="success"
      >
        Update
      </Button>
      <input
        className="form-control mb-2 w-50"
        value={todo.title}
        onChange={(e) => dispatch(setTodo({ ...todo, title: e.target.value }))}
      />
    </>
  );
}
