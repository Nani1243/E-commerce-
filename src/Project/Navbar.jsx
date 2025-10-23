
import { NavLink, useLocation, useNavigate } from 'react-router-dom'

import { CartContext } from './CartProvider'
import { useContext } from 'react'
import { ToastContainer,toast } from 'react-toastify'
import { signOut } from 'firebase/auth'
import { auth } from './firebase'

const Navbar = () => {
  let navigate=useNavigate()
  const notify=()=>toast.success("Logout Successfully ✅")
  let handleLogout= async()=>{
    try {
      await signOut(auth)
      notify()
      setTimeout(()=>{
        navigate("/")
      },1500)
      
    } catch (err) {
      toast.error("Failed")
      
    }
  }
    let location=useLocation()
   
    const {cart,setCart,count,SetCount}=useContext(CartContext)
    
    if(location.pathname==="/adress" ||location.pathname==="/"|| location.pathname==="/signin" || location.pathname==="/addnewadress" || location.pathname==="/update" || location.pathname==="/order"){
      ""
    }
    else{
      return (
    <div className='flex justify-around mt-[20px] items-center p-[20px]'>
       <NavLink to="/home">Ecommerce </NavLink>
   <div className='flex justify-around ml-[300px] w-[700px] items-center'>
     <NavLink to="/men">Men</NavLink>
     <NavLink to="/women">Women</NavLink>
     <NavLink to="/accessories">Accessories</NavLink>
     <NavLink to="/electronics">Electronics</NavLink>
     <NavLink to="/orders">My Orders</NavLink>
    
     
    
     <NavLink to="/cart"><i className="fa-solid fa-cart-shopping font-2xl"></i><sup>{count}</sup></NavLink>
      <button onClick={handleLogout} className='border text-white border-solid p-[5px] pl-[10px] bg-red-700 text-black cursor-pointer rounded-xs'>Logout<i className="fa-solid fa-right-from-bracket text-white"></i></button>
     

    </div>
    <ToastContainer 
    position='top-left'
    autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"/>
  </div>
  
  )
    }
    
      
    }


export default Navbar
