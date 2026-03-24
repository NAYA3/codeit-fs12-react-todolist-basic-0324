import { useState } from 'react';
import './App.css'
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

function App() {
  const BASE_URL = "http://localhost:3000/todos";
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([

  ]);

  return (
    <>
      <h1>Todo List</h1>

      <form onSubmit={(e) => {
        e.preventDefault();

        if (title === "") {
          // alert("입력해주세요!");
          return;
        }

        const onAdd = async () => {
          await fetch(BASE_URL, {
            method: "POST",
            headers: { "content-Type": "application/json" },
            body: {
              id: newDate(),
              title,
              completed: false,
              createdAt: Date.now(),
            },
          })
        }

        setTodos(onAdd);

        setTitle("");
      }}>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />
        <button 
          type='submit'>추가</button>
      </form>


      <h2>할 일 목록</h2>
        <ul>
          {todos.filter(todo => !todo.completed).map((t) => {
            <li key={t.id}>
              <p>{t.title}</p>
              <button type='submit'>완료</button>
              <button>삭제</button>
            </li>

          })}

          {/* {todos.filter(todo => !todo.completed).map((t) => {
          })} */}
        </ul>
        <h2>완료 목록</h2>
        <ul>
          {todos.filter(todo => todo.completed).map((t) => {
            <li key={t.id}>
              <p>{t.title}</p>
              <button type='submit'>취소</button>
              <button
              onClick={async () => {
                await fetch(BASE_URL, {
                  method: "DELETE",
                })
              }}>삭제</button>
            </li>
          })}
        </ul>

    </>
  )
}

export default App
