"use client";
import { useState } from "react";
import { Button, ListGroup, ListGroupItem } from "react-bootstrap";
import TodoItem, { Todo } from "./TodoItem";
import TodoForm from "./TodoForm";
import { useSelector } from "react-redux";
export default function TodoList() {
  const { todos } = useSelector((state: any) => state.todosReducer);
  //   const [todos, setTodos] = useState([
  //     { id: "1", title: "Learn React" },
  //     { id: "2", title: "Learn Node" },
  //   ]);
  //   const deleteTodo = (id: string) => {
  //     const newTodos = todos.filter((todo) => todo.id !== id);
  //     setTodos(newTodos);
  //   };
  //   const [todo, setTodo] = useState({ id: "1", title: "Learn Mongo" });
  //   const addTodo = () => {
  //     const timeStamp = new Date().toISOString();
  //     const newTodo = { id: timeStamp, title: todo.title };
  //     const newTodos = [...todos, newTodo];
  //     setTodos(newTodos);
  //     setTodo({ id: "", title: "" });
  //   };
  //   const updateTodo = () => {
  //     const newTodos = todos.map((t) => (t.id === todo.id ? todo : t));
  //     setTodos(newTodos);
  //     setTodo({ id: "", title: "" });
  //   };
  return (
    <div>
      <h2>Todo List</h2>
      <TodoForm />
      <ListGroup>
        {todos.map((todo: Todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ListGroup>
    </div>
  );
}
