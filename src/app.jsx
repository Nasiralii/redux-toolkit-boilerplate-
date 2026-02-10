import { useState } from 'preact/hooks'
import AddTodo from './components/addTodo'
import Todos from './components/Todos'
import './app.css'

export function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello World</h1>
      <AddTodo />
      <Todos />
    </>
  )
}
