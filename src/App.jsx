import React, { useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { addToDo, removeToDo, editToDo } from './fetures/todo/todoSlice'

function App() {

  const todo = useSelector(state => state.todo.todos)
  const dispatch = useDispatch()

  const [text, setText] = useState("")
  const [edit, setEdit] = useState(null)
  const [newText, setNewText] = useState('')

 const handleAdd = ()=>{
  dispatch(addToDo(text))
  setText("")
 }

  const handleSave = ()=>{
    dispatch(editToDo({newText, index: edit}))
    setNewText("")
    setEdit(null)
  }


  return (
    <div>

      <div>
        <input type="text"
        value={text}
        onChange={e=> setText(e.target.value)}
        />
        <button onClick={handleAdd}>ADD</button>
      </div>

      <div>
        <ol>
           {todo.map((value, index)=>(
            <li key={index}>
              {index == edit ? (
              <>
                <input type="text" 
                value={newText}
                onChange={e=> setNewText(e.target.value)}
                />
                <button onClick={handleSave}>save</button>
                <button onClick={()=> setEdit(null)}>cancel</button>
              </>
              ):(
              <>
                <span>{value.text}</span>
                <button onClick={()=> dispatch(removeToDo(index))}>remove</button>
                <button onClick={()=>{setEdit(index); setNewText(value.text)}}>Edit</button>
              </>
            )}
            </li>
        ))}
        </ol>
       

        
      </div>
    </div>
  )
}

export default App