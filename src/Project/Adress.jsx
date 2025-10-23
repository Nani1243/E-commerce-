import axios from 'axios'
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import React, { useEffect, useState } from 'react'
import { NavLink, useSearchParams } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'

const Adress = () => {
  const [state, setState] = useState([])
  let [getId]=useSearchParams()
  let pid=getId.get('id')
  
  const [selectedId, setSelectedId] = useState(null)  

  const notify = () => toast.success("Address Deleted Successfully ✅")

  const fecthapi = async () => {
    try {
      const res = await axios.get("http://localhost:3000/posts")
      setTimeout(() => {
        setState(res.data)
      }, 1500)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    fecthapi()
  }, [])

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/posts/${id}`)
      setState(prev => prev.filter(item => item.id !== id))
      notify()
    } catch (err) {
      console.log(err)
      toast.error("❌ Failed to delete address")
    }
  }

  return (
    <>
      <SkeletonTheme baseColor="rgba(32, 32, 32, 1)" highlightColor="rgba(68, 68, 68, 1)">
        <div className='flex justify-around p-4'>
          <NavLink to="/cart">
            <i className="fa-solid fa-arrow-left text-[30px] text-white font-bold"></i>
          </NavLink>
          <NavLink to="/" className='text-blue-600 font-semibold'>Ecommerce</NavLink>
          <NavLink className='text-blue-600 font-semibold'>Adress</NavLink>
        </div>

        <NavLink
          className="flex justify-center mt-[100px] border p-[20px] max-w-[30%] m-auto rounded-[10px] backdrop-blur-[50px] bg-transparent border-white/20"
          to='/addnewadress'
        >
          + Add New Adress
        </NavLink>

        <div className='mt-[50px] grid grid-cols-3 gap-[20px] px-6'>
          {state.length === 0
            ? Array(6).fill().map((_, i) => (
              <div
                key={i}
                className='flex items-center justify-center rounded-xl mt-3 gap-[10px] shadow-2xl p-3 text-center bg-transparent border border-white/20'
              >
                <input type="radio" disabled />
                <div className='text-left w-full'>
                  <p><Skeleton width={120} /></p>
                  <p><Skeleton width={180} /></p>
                  <p><Skeleton width={150} /></p>
                  <p><Skeleton width={130} /></p>
                  <p><Skeleton width={100} /></p>
                </div>
              </div>
            ))
            : state.map(({ id, name, area, email, mobile, pincode }) => (
              <div
                key={id}
                className='flex items-center justify-center rounded-xl mt-3 gap-[10px] shadow-2xl p-3 text-center bg-transparent border border-white/20'
              >
                <input
                  type="radio"
                  name="address"
                  onChange={() => setSelectedId(id)}  
                  checked={selectedId === id}
                />
                <div className='text-left ml-[5px]'>
                  <p><strong>Name:</strong> {name}</p>
                  <p><strong>Area:</strong> {area}</p>
                  <p><strong>Email:</strong> {email}</p>
                  <p><strong>Mobile:</strong> {mobile}</p>
                  <p><strong>Pincode:</strong> {pincode}</p>
                  <div className='flex p-[10px] w-[300px] gap-2'>
                    <button
                      onClick={() => handleDelete(id)}
                      className='border rounded-[10px] border-white/20 px-[10px] py-[5px] cursor-pointer'
                    >
                      <i className="fa-solid fa-trash"></i> Delete
                    </button>
                    <NavLink to={`/update?id=${id}`}>
                      <button className='border rounded-[10px] border-white/20 px-[10px] py-[5px] cursor-pointer'>
                        <i className="fa-solid fa-pen-to-square"></i> Edit
                      </button>
                    </NavLink>
                    {selectedId === id && (    
                     <NavLink to={`/order?id=${pid}`}><button className='border rounded-[10px] border-white/20 px-[10px] py-[5px] cursor-pointer'>
                        <i className="fa-solid fa-truck"></i> Place Order
                      </button>
                      </NavLink> 
                    )}
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </SkeletonTheme>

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

export default Adress
