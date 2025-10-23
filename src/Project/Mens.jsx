import axios from 'axios';
import  { useContext, useEffect, useState } from 'react'
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { NavLink } from 'react-router-dom';
import { CartContext } from './CartProvider';

const Mens = () => {
const [data1, setData] = useState([]);
 const {cart,setCart,count,setCount}=useContext(CartContext)
  
let fun1=async()=>{
  try{
   const res= await axios.get("https://fakestoreapi.com/products")
    const limitedData = res.data.slice(1, 4);
 
    setTimeout(()=>{
      setData(limitedData)
    },1500)
 
  }
  catch(err){
    console.log(err)
  }
}

  useEffect(() => {
      fun1()
  }, []);

  return (
    <>
      <SkeletonTheme baseColor="rgba(32, 32, 32, 1)" highlightColor="rgba(68, 68, 68, 1)">
       
        

       
        <div className="font-[Poppins] mt-12 grid  grid-cols-4  gap-5 p-2 text-white">
          {data1.length === 0
            ? Array(12).fill().map((_, i) => (   
                <div
                  className="flex flex-col items-center justify-center rounded-xl mt-3 gap-[10px] shadow-2xl p-3 text-center bg-transparent"
                  key={i}
                >
                  <Skeleton height={20} />
                  <Skeleton height={200} width={200}/>
                  <p><Skeleton width={200} /></p>
                  <p><Skeleton width={250} height={50}/></p>
                  <p><Skeleton width={80} /></p>
                  <Skeleton height={30} width={100} />
                </div>
              ))
            : data1.map((product, i) => (   
                <div
                  className="flex flex-col items-center mt-3 justify-center gap-[10px] rounded-xl shadow-2xl p-3 text-center text-black  bg-transparent"
                  key={i}
                >
                  <img src={product.image} alt={product.title} className="w-[200px] h-[200px] object-contain mb-2" />
                  <p className='font-bold'>{product.title.slice(0, 25)}</p>
                  <p>{product.description.slice(0,40)}</p>
                  <p>${product.price}</p>
                 <NavLink to={`/knowmore?product=${product.id}`}><button className="mt-2 px-4 py-2 rounded-md border-none cursor-pointer bg-black text-white hover:bg-neutral-800 transition">
                    Know More
                  </button>
                  </NavLink>
                  
                </div>
              ))}
        </div>
      </SkeletonTheme>
    </>
  );
};

export default Mens;
