import React from 'react'
import { useState } from 'react'

function App() {

  const [list,setlist]= useState([])
  const [item,setitem]= useState("")

  const Addtask = () =>  {
    list.push(item)
    setlist([...list])
  }

  const Deletetask = (index) =>{
      list.splice(index,1)
      setlist([...list])
  }
  return (
    <div>

      <ul>
        {
          list.length !== 0 ? (
            list.map((element,index) =>{
              return <ul >  <li>{element}</li> <button onClick={()=>{Deletetask(index) }}>delete</button></ul>
              
            })
          ):(<p>No task</p>
            
          )
          
        }
      </ul>
      <p>{list.length}</p>
      <input  onChange={(e) => setitem(e.target.value)} placeholder='task'  />
      <button onClick={Addtask}>Add Task</button>

    </div>
  )
}

export default App