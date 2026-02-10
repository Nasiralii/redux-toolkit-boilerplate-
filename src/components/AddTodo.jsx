import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addTodo,
  updateTodo,
  clearEditingTodo,
} from '../feature/todo/todoSlice'

function AddTodo() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()
  const editingTodo = useSelector((state) => state.todos.editingTodo)

  useEffect(() => {
    if (editingTodo) {
      setInput(editingTodo.text)
    }
  }, [editingTodo])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    if (editingTodo) {
      dispatch(updateTodo({ id: editingTodo.id, text: input }))
      dispatch(clearEditingTodo())
    } else {
      dispatch(addTodo(input))
    }

    setInput('')
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add a new todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">{editingTodo ? 'Update' : 'Add'}</button>
      </form>
    </div>
  )
}

export default AddTodo