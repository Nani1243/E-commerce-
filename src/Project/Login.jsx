import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from './firebase'
import { toast, ToastContainer } from 'react-toastify'

const Login = () => {
  const notify = () => toast.success("Login Successfully ✅")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [show, setShow] = useState(false)
  const navigate = useNavigate()

  const handleShow = (e) => setShow(e.target.checked)

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      await signInWithEmailAndPassword(auth, email, password)
      
      notify()
      setTimeout(()=>{
        navigate("/home")
      },1500)
    
    } catch (err) {
      toast.error("Login failed")
    }
  }

  return (
    <div>
      <form
        onSubmit={handleLogin}
        className='flex backdrop-blur-[50px] rounded-[20px] shadow-2xl flex-col max-w-[30%] m-auto mt-[100px] gap-[30px] font-[poppins] p-[30px] border border-white/20'
      >
        <h1 className='text-center uppercase text-[20px]'>Login</h1>

        <input
          className='h-[50px] rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
          type="email"
          placeholder='Email Address'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className='h-[50px] rounded-[10px] outline-none border pl-[10px] border-white bg-transparent text-white'
          type={show ? "text" : "password"}
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="flex gap-2 text-white items-center">
          <input type="checkbox" onChange={handleShow} />
          <label>Show Password</label>
        </div>

        <button
          className='border h-[50px] cursor-pointer bg-white text-black font-semibold rounded-[10px] hover:bg-gray-200 transition'
        >
          Login
        </button>

        <NavLink to='/signin'>
          <p>
            I don't have an account{" "}
            <span className='cursor-pointer p-[5px] underline text-blue-300'>
              Signup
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

export default Login
