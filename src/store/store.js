import { configureStore } from '@reduxjs/toolkit'
import counterSlice from '../reducers/todoslice'

export const store = configureStore({
    reducer: {
        counter: counterSlice,
    },
})