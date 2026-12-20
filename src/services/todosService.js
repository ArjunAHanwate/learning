import { api } from './apiClient'

/**
 * One file per resource. Components never call `fetch` directly — they call
 * these functions, so the network shape can change without touching the UI.
 *
 * These are stubs pointing at VITE_API_BASE_URL. Until you have a backend,
 * you can keep todos in localStorage (see src/utils/storage.js) instead.
 */

export function getTodos() {
  return api.get('/todos')
}

export function createTodo(todo) {
  return api.post('/todos', todo)
}

export function updateTodo(id, changes) {
  return api.patch(`/todos/${id}`, changes)
}

export function deleteTodo(id) {
  return api.delete(`/todos/${id}`)
}
