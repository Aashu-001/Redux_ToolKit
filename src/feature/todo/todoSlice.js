import {createSlice,nanoId} from '@reduxjs/toolkit'

const initialState = {
    todos:[{id:1,text:"Hello World"}]
}


export const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers:{
         addTodo:(state,action)=>{
            const todo  ={
                id:nanoid(),
                text:action.payload
            }

            state.todos.push(todo);
         },
         removeTodo:(state,action)=>{
            state.todos = state.todos.filter(
                todo=>todo.id !== action.payload
            )
         },
         updateTodo:(state,action)=>{
            for(let todo in state.todos){
                if(todo.id === action.payload.id){
                    todo.text = action.payload.text
                }
            }
         }
    }
})
export const {addTodo,removeTodo} = todoSlice.actions
//because these are take part in the components 


export default todoSlice.reducers
//just need to export all the reducers 
//as we can perdform operation over the store with reducers only