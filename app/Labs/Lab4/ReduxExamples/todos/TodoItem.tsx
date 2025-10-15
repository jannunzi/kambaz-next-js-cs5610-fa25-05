import { ListGroupItem, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { setTodo, deleteTodo } from "./todosReducer";

export type Todo = { id: string; title: string };

export default function TodoItem({ todo }: { todo: Todo }) {
  const dispatch = useDispatch();
  return (
    <ListGroupItem key={todo.id}>
      <Button
        variant="danger"
        className="float-end"
        onClick={() => dispatch(deleteTodo(todo.id))}
      >
        Delete
      </Button>
      <Button
        onClick={() => dispatch(setTodo(todo))}
        variant="warning"
        className="float-end me-2"
      >
        Edit
      </Button>
      <span className="fs-2">{todo.title}</span>
    </ListGroupItem>
  );
}
