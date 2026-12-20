import { useState } from 'react'
import './App.css'

function App() {
  const [todo , setTodo] = useState([]);

  const onChange = (event) => {
    event.preventDefault()
    const input = event.target.children[0].value
    setTodo([...todo, input]) 

  }

  return (
    <>
        <h1 className="mb-8 text-5xl font-extrabold tracking-tight text-slate-900">
          Todo List
        </h1>

        <form
          className="flex items-center gap-2 rounded-full bg-white p-2 pl-6 shadow-[0_12px_32px_-12px_rgba(79,70,229,0.35)] ring-1 ring-slate-200 transition focus-within:ring-2 focus-within:ring-indigo-500"
          onSubmit={onChange}
        >
          <input
            className="min-w-0 flex-1 bg-transparent py-2 text-base text-slate-900 outline-none placeholder:text-slate-400"
            type="text"
            placeholder="What needs doing?"
          />
          <button className="cursor-pointer rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-95">
            Add
          </button>
        </form>

        <ul className="mt-8 space-y-3 empty:before:block empty:before:rounded-2xl empty:before:border-2 empty:before:border-dashed empty:before:border-slate-300 empty:before:px-6 empty:before:py-10 empty:before:text-center empty:before:text-sm empty:before:text-slate-500 empty:before:content-['Nothing_to_do_yet._Type_a_task_above_and_hit_Add.']">
          {todo.map((ele)=> {
            return (
              <li className="flex items-center gap-4 break-words rounded-2xl bg-white px-5 py-4 text-slate-800 shadow-sm ring-1 ring-slate-200/70 transition duration-300 starting:translate-y-3 starting:opacity-0 hover:-translate-y-0.5 hover:shadow-md before:size-5 before:shrink-0 before:rounded-full before:border-2 before:border-indigo-500 before:content-['']">
                {ele}
              </li>
            )
          })}
        </ul>
    </>
  )
}

export default App
