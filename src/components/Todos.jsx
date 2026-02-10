
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, setEditingTodo } from '../feature/todo/todoSlice'

function Todos() {
  const todos = useSelector((state) => state.todos.todos) || []
  const dispatch = useDispatch()

  return (
    <div>
      {todos.map((todo) => {
        return (
          <div key={todo.id}>
            <span>{todo.text}</span>
            <button onClick={() => dispatch(removeTodo(todo.id))}>Remove</button>
            <button onClick={() => dispatch(setEditingTodo(todo))}>Update</button>
          </div>
        )
      })}
    </div>
  )
}

export default Todos