import { useState } from "react";
import { useLocation } from "react-router-dom";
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
export default function AboutPage({ name, onNameChange }) {
  const location = useLocation();
  const [newname, setNewName] = useState(name);
  return (
    <section>
      <h1>Hello, {name}! this is the About page.</h1>
      <h1>{name}</h1>
      <input type="text" value={name} onChange={(e) => onNameChange(e.target.value)} />
      <h1>About</h1>
      <p>Nothing here yet — this is where you start building.</p>
    </section>
  );
}
