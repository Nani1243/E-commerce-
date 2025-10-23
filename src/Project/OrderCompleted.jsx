import React, { useContext, useEffect } from 'react';
import axios from 'axios';
import orderVideo from "../assets/order1.mp4";
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CartContext } from './CartProvider';

const OrderCompleted = () => {
  const navigate = useNavigate();
  const { order, setOrder } = useContext(CartContext);
  const [getId] = useSearchParams();
  const pid = getId.get('id'); 

  useEffect(() => {
    console.log("pid:", pid);

    if (pid) {
      axios.get(`https://fakestoreapi.com/products/${pid}`)
        .then(res => {
          console.log("Fetched product:", res.data);
          setOrder(prev => [...(prev || []), res.data]);
        })
        .catch(err => console.error(err));
    }

    const timer = setTimeout(() => {
      navigate('/home');
    }, 5000);

    return () => clearTimeout(timer);
  }, [pid, navigate, setOrder]);

  useEffect(() => {
    console.log("Updated order array:", order);
  }, [order]);

  return (
    <div className='w-[100%] h-[100vh] flex flex-col justify-center items-center bg-white'>
      <video 
        src={orderVideo} 
        autoPlay 
        playsInline 
        className="w-[400px] h-[400px] rounded-lg shadow-lg"
      />
      <p className="text-xl font-semibold text-green-400 mt-4">🎉 Order placed successfully!</p>
    </div>
  );
};

export default OrderCompleted;
