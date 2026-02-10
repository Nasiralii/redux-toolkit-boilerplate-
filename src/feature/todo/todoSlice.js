import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  todos: [
    {
      id: 1,
      text: 'Buy groceries',
    },
  ],
  editingTodo: null,
}

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
      }
      state.todos.push(todo)
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload
      const todo = state.todos.find((todo) => todo.id === id)
      if (todo) {
        todo.text = text
      }
    },
    setEditingTodo: (state, action) => {
      state.editingTodo = action.payload
    },
    clearEditingTodo: (state) => {
      state.editingTodo = null
    },
  },
})

export const {
  addTodo,
  removeTodo,
  updateTodo,
  setEditingTodo,
  clearEditingTodo,
} = todoSlice.actions
export default todoSlice.reducer