import axios from 'axios'
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
 

const Addnewadress = () => {
  const notify = () => toast.success("Address Updated Successfully ✅")
    let navigate=useNavigate()
  const [state, setState] = useState({
    name: "",
    mobile: "",
    area: "",
    email: "",
    pincode: ""
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post("http://localhost:3000/posts", state)
      setState({
        name: "",
        mobile: "",
        area: "",
        email: "",
        pincode: ""
      })
      notify()
      setTimeout(() => {
  navigate('/adress')
}, 1500)
    } catch (err) {
      console.log(err)
      toast.error("❌ Adress not added")
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setState({ ...state, [name]: value })
  }

  return (
    <>
    <div>
      <NavLink to="/adress"><i className="fa-solid fa-arrow-left text-[30px] ml-[20px] mt-[10px] text-white font-bold  p-[20px]"></i></NavLink>
      <form
        onSubmit={handleSubmit}
        className='flex backdrop-blur-[50px] rounded-[20px] shadow-2xl flex-col max-w-[30%] m-auto mt-[50px] gap-[30px] font-[poppins] p-[30px] border border-white/20'
      >
        <h1 className='text-center uppercase text-[20px]'>Add New Address</h1>

        <input
          type="text"
          name='name'
          value={state.name}
          placeholder='Name'
          onChange={handleChange}
          required
          className='h-[50px] rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
        />

        <input
          type="number"
          name='mobile'
          value={state.mobile}
          placeholder='Mobile'
          onChange={handleChange}
          required
          className='h-[50px] rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
        />

        <input
          type="text"
          name='area'
          value={state.area}
          placeholder='Area'
          onChange={handleChange}
          required
          className='h-[50px] rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
        />

        <input
          type="email"
          name='email'
          value={state.email}
          placeholder='Email'
          onChange={handleChange}
          required
          className='h-[50px] rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
        />

        <input
          type="number"
          name='pincode'
          value={state.pincode}
          placeholder='Pincode'
          onChange={handleChange}
          required
          className='h-[50px] rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
        />

        <button
          type='submit'
          className='border h-[50px] cursor-pointer bg-white text-black font-semibold rounded-[10px] hover:bg-gray-200 transition'
        >
          Submit
        </button>
      </form>
    </div>
    <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />
    </>
    
  )
}

export default Addnewadress
