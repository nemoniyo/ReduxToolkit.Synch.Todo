import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { CircleCheck, Edit, Trash, Info } from 'lucide-react'
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import {
  deleteUser,
  addUser,
  editUser,
  toggleStatus,
  setInfo,
  setEditUser,
  clearEdit,
  clearInfo
} from "./reducers/todoslice"

const App = () => {
  const { data, selectedUser, editUser: editUserData } = useSelector((state) => state.counter)
  const dispatch = useDispatch()
  const [addUserModal, setAddUserModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const handleAdd = (e) => {
    e.preventDefault()
    if (!e.target.addName.value.trim() || !e.target.addDescription.value.trim()) {
      toast.error("Заполни все поля!")
      return
    }
    const newUser = {
      id: Date.now(),
      name: e.target.addName.value,
      description: e.target.addDescription.value,
      status: e.target.addStatus.value === "true",
    }
    dispatch(addUser(newUser))
    setAddUserModal(false)
  }

  const handleEdit = (e) => {
    e.preventDefault()
    if (!e.target.editName.value.trim() || !e.target.editDescription.value.trim()) {
      toast.error("Заполни все поля!")
      return
    }
    dispatch(editUser({
      id: editUserData.id,
      name: e.target.editName.value,
      description: e.target.editDescription.value,
      status: e.target.editStatus.value === "true"
    }))
  }

  const filteredData = data.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div className='p-[25px] flex gap-[100px] items-center'>
        <button
          onClick={() => setAddUserModal(true)}
          className='w-[150px] h-[55px] bg-[dodgerblue] text-[whitesmoke] text-[22px] rounded hover:opacity-75 transition-all duration-500'
        >
          Add +
        </button>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-[250px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500"
        />
      </div>

      <div className='flex flex-wrap gap-[70px] p-[20px]'>
        {filteredData.map((element) => (
          <div
            key={element.id}
            className='w-[400px] h-[200px] border-[2px] border-[whitesmoke] rounded flex gap-[50px] p-[25px] shadow-lg'
          >
            <div className='flex flex-col gap-[20px] w-[50%]'>
              <h1 className='text-[24px] font-[500]'>{element.name}</h1>
              <p className='text-[20px] font-[500]'>{element.status ? "ACTIVE" : "INACTIVE"}</p>
              <p className='text-[18px] font-[400]'>{element.description}</p>
            </div>
            <div className='flex gap-[20px]'>
              <button className='text-[crimson]' onClick={() => dispatch(deleteUser(element.id))}>
                <Trash />
              </button>
              <button className='text-[cornflowerblue]' onClick={() => dispatch(setEditUser(element))}>
                <Edit />
              </button>
              <button className='text-[cadetblue]' onClick={() => dispatch(toggleStatus(element.id))}>
                <CircleCheck />
              </button>
              <button className='text-[darkorange]' onClick={() => dispatch(setInfo(element.id))}>
                <Info />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editUserData && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <form
            onSubmit={handleEdit}
            className='bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]'
          >
            <h2 className='text-[22px] font-[600]'>Edit User</h2>
            <input
              name="editName"
              defaultValue={editUserData.name}
              className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500'
            />
            <input
              name="editDescription"
              defaultValue={editUserData.description}
              className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500'
            />
            <select
              name="editStatus"
              defaultValue={editUserData.status ? "true" : "false"}
              className='border p-[8px]'
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
            <div className='flex gap-[5px]'>
              <button
                type="button"
                onClick={() => dispatch(clearEdit())}
                className='w-1/2 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500'
              >
                Close
              </button>
              <button
                type="submit"
                className='w-1/2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition-all duration-500'
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedUser && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className='bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]'>
            <h2 className='text-[22px] font-[600]'>User Info</h2>
            <p><b>Name: </b>{selectedUser.name}</p>
            <p><b>Status: </b>{selectedUser.status ? "ACTIVE" : "INACTIVE"}</p>
            <p><b>Description: </b>{selectedUser.description}</p>
            <button
              onClick={() => dispatch(clearInfo())}
              className='bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500 w-full'
            >
              Close
            </button>
          </div>
        </div>
      )}

      {addUserModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <form
            onSubmit={handleAdd}
            className='bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]'
          >
            <h2 className='text-[22px] font-[600]'>Add User</h2>
            <input
              name="addName"
              placeholder="Name"
              className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500'
            />
            <input
              name="addDescription"
              placeholder="Description"
              className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500'
            />
            <select name="addStatus" className='border p-[8px]'>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
            <div className='flex gap-[5px]'>
              <button
                type="button"
                onClick={() => setAddUserModal(false)}
                className='w-1/2 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500'
              >
                Close
              </button>
              <button
                type="submit"
                className='w-1/2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition-all duration-500'
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  )
}

export default App
