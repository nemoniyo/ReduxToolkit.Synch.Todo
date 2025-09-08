import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    data: [
        { id: 1, name: "Nemon", status: true, description: "Lololololo" },
        { id: 2, name: "Ali", status: false, description: "Lololololo" },
        { id: 3, name: "Said", status: true, description: "Lololololo" },
        { id: 4, name: "Kim kardash", status: false, description: "Lololololo" },
        { id: 5, name: "Emma Ly", status: true, description: "Lololololo" },
    ],
    selectedUser: null,
    editUser: null,
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        deleteUser: (state, { payload }) => {
            state.data = state.data.filter((e) => e.id !== payload)
        },
        addUser: (state, { payload }) => {
            state.data.push(payload)
        },
        editUser: (state, { payload }) => {
            state.data = state.data.map((e) =>
                e.id === payload.id ? { ...e, ...payload } : e
            )
            state.editUser = null
        },
        toggleStatus: (state, { payload }) => {
            state.data = state.data.map((e) =>
                e.id === payload ? { ...e, status: !e.status } : e
            )
        },
        setInfo: (state, { payload }) => {
            state.selectedUser = state.data.find((e) => e.id === payload) || null
        },
        setEditUser: (state, { payload }) => {
            state.editUser = payload
        },
        clearEdit: (state) => {
            state.editUser = null
        },
        clearInfo: (state) => {
            state.selectedUser = null
        }
    },
})

export const {
    deleteUser,
    addUser,
    editUser,
    toggleStatus,
    setInfo,
    setEditUser,
    clearEdit,
    clearInfo
} = counterSlice.actions

export default counterSlice.reducer
