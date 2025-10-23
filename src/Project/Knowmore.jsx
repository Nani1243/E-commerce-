import React, { useContext, useEffect, useState } from 'react'
import { NavLink, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { CartContext } from './CartProvider'

const Knowmore = () => {
  const [searchParams] = useSearchParams()
  const productId = searchParams.get('product')
  const [product, setProduct] = useState(null)
  const {cart,setCart,count,setCount}=useContext(CartContext)

  useEffect(() => {
    if (productId) {
      axios.get(`https://fakestoreapi.com/products/${productId}`)
        .then(res => setProduct(res.data))
        .catch(err => console.log(err))
    }
  }, [productId])
  let handleSubmit=(product)=>{
    const updatedCart = [...cart, product];
    setCount(count+1)
    setCart(updatedCart);
}

  return (
    <SkeletonTheme baseColor="rgba(32, 32, 32, 1)" highlightColor="rgba(68, 68, 68, 1)">
      <div className="font-[Poppins] mt-12 flex justify-center text-white">
        {!product ? (
          <div className="flex flex-col items-center justify-center rounded-xl mt-3 gap-[10px] shadow-2xl p-3 text-center bg-transparent max-w-[300px]">
            <Skeleton height={20} width={200} />
            <Skeleton height={200} width={200} />
            <Skeleton width={200} />
            <Skeleton width={250} height={50} />
            <Skeleton width={80} />
            <Skeleton height={30} width={100} />
          </div>
        ) : (
          <div className="flex flex-col items-center mt-3 justify-center gap-[10px] rounded-xl shadow-2xl p-3 text-center max-w-[50%] text-black bg-transparent ">
            <img src={product.image} alt={product.title} className="w-[200px] h-[200px] object-contain mb-2" />
            <p className="font-bold">{product.title}</p>
            <p className='text-justify'>{product.description}</p>
            <p className="font-bold text-lg">${product.price}</p>
            <div className='flex gap-[20px] justify-center items-center'>
            <button onClick={() => handleSubmit(product)}
             className=" px-4 py-2 rounded-md border-none cursor-pointer bg-black text-white hover:bg-neutral-800 transition">
              Add to Cart
            </button>
           
              <NavLink to="/home"><i className="fa-solid  px-8 py-2 text-center fa-trash text-[20px]"></i></NavLink>
           
            </div>
            
          </div>
        )}
      </div>
    </SkeletonTheme>
  )
}

export default Knowmore
