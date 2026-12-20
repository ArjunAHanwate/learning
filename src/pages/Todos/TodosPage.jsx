import { useState } from "react";
import { Link } from "react-router-dom";
import AboutPage from "@/pages/About";
/**
 * Your playground. Nothing is implemented on purpose — this is the feature
 * you are going to build from scratch.
 *
 * Suggested order:
 *   1. Local state:   const [todos, setTodos] = useLocalStorage(STORAGE_KEYS.TODOS, [])
 *   2. A form that adds a todo
 *   3. A <TodoList /> + <TodoItem /> in ./components
 *   4. Toggle complete, delete, filter (all / active / done)
 *   5. Swap localStorage for `todosService` once you have an API
 *
 */
export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("");

  const change = (e) => {
    setTask(e.target.value);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const submit = (task) => {
    setTodos([
      ...todos,
      {
        id: crypto.randomUUID(),
        task: task,
        status: status,
      },
    ]);
  };

  const completeTodo = (ind) => {};
  return (
    <section class="container" style={style.container}>
      <h1>Todos</h1>
      <p>Nothing here yet — this is where you start building.</p>

      <div style={style.inputContainer}>
        <input style={style.inputField} type="text" value={task} onChange={change} />
        <select
          onChange={(e) => {
            setStatus(e.target.value);
          }}
        >
          <option value="in-process">In Process</option>
          <option value="completed">Completed</option>
        </select>

        <button onClick={() => submit(task)}>Add +</button>
      </div>

      {/* <AboutPage name={name} onNameChange={setName}></AboutPage> */}
      {todos.map((todo, index) => {
        console.log(todo);
        return (
          <div key={todo.id}>
            <span>{todo.task}</span>
            <select
              onChange={(e) => {
                setStatus(e.target.value);
              }}
              // value={todo.status}
            >
              <option value="in-process">In Process</option>
              <option value="completed">Completed</option>
            </select>
            <span></span>
            {/* <button onClick={() => completeTodo(index)}>✅</button> */}
            <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
          </div>
        );
      })}
    </section>
  );
}

const style = {
  container: {
    height: "100vh",
    backgroundColor: "#b5b3b3",
    padding: 40,
    borderRadius: 10,
  },
  inputContainer: {
    backgroundColor: "#3f3d3d",
    padding: 5,
    // flexDirection: "row",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inputField: {
    backgroundColor: "#d5d1d1",
    padding: 5,
    // flexDirection: "row",
  },
};
