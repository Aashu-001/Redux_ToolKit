import {configureStore} from '@reduxjs/toolkit'
import todoReducer from '../feature/todo/todoSlice'

export const store = configureStore({
    reducer:todoReducer
})

//addTodo ->how to take the data
//removeData -> how to send the data