import { createUserWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { auth } from './firebase'
import { toast, ToastContainer } from 'react-toastify'

const Register = () => {
    const notify = () => toast.success("Registration Successfully ✅")
    let [firstname,setFirstname]=useState("")
    let [lastname,setLastname]=useState("")
    let [email,setEmail]=useState("")
    let [password,setPassword]=useState("")
    
    const [show,setShow]=useState(false)
      let handleShow=(e)=>{
            let value=e.target.value
            let checked=e.target.checked
            if(checked){
                setShow(true)
            }
            else
                setShow(false)
      }
      let handleRegister=async(e)=>{
        e.preventDefault()
        try{
           await createUserWithEmailAndPassword(auth,email,password)
           auth.currentUser
           
           notify()

        }
        catch(err){
           toast.error("Registration Failed")
        }
      }
  return (
    <div>
         <form onSubmit={handleRegister}
        className='flex backdrop-blur-[50px] rounded-[20px] shadow-2xl flex-col max-w-[30%] m-auto mt-[100px] gap-[30px] font-[poppins] p-[30px] border border-white/20'
      >
        <h1 className='text-center uppercase text-[20px]'>Register</h1>
        <input
          className='h-[50px]  rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
          type="text"
          placeholder='First Name'
          value={firstname}
          onChange={(e)=>{setFirstname(e.target.value)}}
          required
        />
        <input
          className='h-[50px]  rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
          type="text"
          placeholder='Last Name'
          value={lastname}
          onChange={(e)=>{setLastname(e.target.value)}}
          required
        />

        <input
          className='h-[50px]  rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
          type="email"
          placeholder='Email Adress'
          value={email}
          onChange={(e)=>{setEmail(e.target.value)}}
          required
        />
        <input
          className='h-[50px]  rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
          type={show?"text":"password"}
          placeholder='Password'
          value={password}
          onChange={(e)=>{setPassword(e.target.value)}}
          required
        />
        <div className="">
            <input type="checkbox" onChange={handleShow}/>show Password
        </div>
        <button
          className='border h-[50px] cursor-pointer bg-white text-black font-semibold rounded-[10px] hover:bg-gray-200 transition'
        >
          Submit
        </button>

       
        <NavLink to='/'> <p>
            I  have an account{" "}
            <span
             
              className='cursor-pointer p-[5px] underline text-blue-300'
            >
              Login
            </span>
          </p>
          
        </NavLink> 
      </form>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />
    </div>
  )
}

export default Register
