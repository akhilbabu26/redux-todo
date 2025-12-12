import {createSlice} from '@reduxjs/toolkit'

const todoSlice = createSlice({
    name: "todo",
    initialState: {
        todos: []
    },

    reducers:{
        addToDo:(state, action)=>{
            state.todos.push({text: action.payload})
        },
        removeToDo: (state, action)=>{
        state.todos = state.todos.filter((_,index)=> index !== action.payload)
        },

        editToDo: (state,action)=>{
        const {newText, index} = action.payload
        state.todos[index].text = newText
        }
    }

    
})

export const {addToDo, removeToDo, editToDo}  = todoSlice.actions
export default todoSlice.reducer