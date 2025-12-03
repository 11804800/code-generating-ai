import type React from "react";
import useTodoStore from "./zust/UseStore";
import { useEffect, useState } from "react";


type todo = {
  text: string,
  description: string,
  id: number
}
const App: React.FC = () => {
  const [state,setState]=useState("");

  useEffect(()=>{
    setState("i am rendering");
    console.log(state)
  })

  const { todoLists, addNewTask, updateTask, deleteTask } = useTodoStore()

  return (
    <div className="p-5">
      <div className="w-full h-[500px] overflow-y-auto rounded-md border-2 border-zinc-200 p-4">
        {todoLists.map((item: todo,index:number) => {
          return (
            <div key={index} className="p-2 font-medium">{item.text}</div>
          )
        })
        }
      </div>
      <pre>
        This is some preformatted text.
        It preserves     spaces and
        line breaks exactly as written.
      </pre>
      <div className="flex gap-10 p-5">
        <button onClick={() => {
          addNewTask({ id: todoLists.length, text: `I am testing zustand ${todoLists.length}`, description: "hello Test" })
        }} className="bg-black px-3 py-2 rounded-md shadow-xl text-white active:shadow-none hover:bg-black/90">Add New Task</button>
        <button onClick={() => deleteTask(todoLists.length - 1)} className="bg-zinc-50 border-2 border-zinc-400 px-3 py-2 rounded-md shadow-md active:shadow-none hover:bg-zinc-100">Delete Task</button>
        <button onClick={() => { updateTask(todoLists.length - 1, { id: todoLists.length, text: "Hello", description: "i am test" }) }} className="bg-black px-3 py-2 rounded-md shadow-xl text-white active:shadow-none hover:bg-black/90">Update Task</button>
      </div>
    </div>
  )
}

export default App