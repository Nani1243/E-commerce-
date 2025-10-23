import { NavLink } from 'react-router-dom';
import { CartContext } from './CartProvider';
import { useContext, useState } from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const Cart = () => {
  const { cart, setCart,count,setCount } = useContext(CartContext);
  const [count1, setCount1] = useState({}); 
  const handleContinue = (product) => {
    console.log("Proceeding with:", product);
  };

  const handleRemove = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    setCount(count-1)
  };

  return (
    <SkeletonTheme baseColor="rgba(32, 32, 32, 1)" highlightColor="rgba(68, 68, 68, 1)">
      <div className="font-[Poppins] grid grid-cols-4 gap-5 mt-12 p-2 text-white flex justify-center">
        {cart.length === 0 ? (
          Array(8).fill().map((_, i) => (
            <div
              className="flex flex-col items-center justify-center rounded-xl mt-3 gap-[10px] shadow-2xl p-3 text-center bg-transparent"
              key={i}
            >
              <Skeleton height={20} />
              <Skeleton height={200} width={200} />
              <p><Skeleton width={200} /></p>
              <p><Skeleton width={250} height={50} /></p>
              <p><Skeleton width={80} /></p>
              <Skeleton height={30} width={100} />
            </div>
          ))
        ) : (
          cart.map((product, i) => {
            const qty = count1[i] || 1;
            return (
              <div
                className="flex flex-col items-center mt-3 justify-center gap-[15px] rounded-xl shadow-2xl p-5 text-center text-black bg-transparent max-w-[350px]"
                key={i}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-[200px] h-[200px] object-contain mb-2"
                />
                <p className="font-bold text-white">{product.title.slice(0, 25)}</p>
                <p className="text-gray-300">{product.description.slice(0, 40)}...</p>
                <p className="text-lg font-semibold text-green-400">${product.price}</p>

                
                <div className="flex items-center gap-4 bg-white text-black rounded-full px-4 py-2 shadow">
                  <button
                    onClick={() => setCount1(prev => ({ ...prev, [i]: Math.max(qty - 1, 1) }))}
                    className="px-3 py-1 text-xl font-bold hover:bg-gray-200 rounded-full"
                  >
                    −
                  </button>
                  <span className="text-lg font-semibold w-8 text-center">{qty}</span>
                  <button
                    onClick={() => setCount1(prev => ({ ...prev, [i]: qty + 1 }))}
                    className="px-3 py-1 text-xl font-bold hover:bg-gray-200 rounded-full"
                  >
                    +
                  </button>
                </div>

                <p className="mt-2 text-white">
                  Subtotal ({qty} Items): ${(product.price * qty).toFixed(2)}
                </p>

                <div className="flex gap-3 mt-3">
                  <NavLink to={`/adress?id=${product.id}`}>
                    <button
                      onClick={() => handleContinue(product)}
                      className="px-5 py-2 cursor-pointer rounded-md bg-black text-white hover:bg-neutral-800 transition"
                    >
                      CheckOut
                    </button>
                  </NavLink>

                 
                  <button
                    onClick={() => handleRemove(i)}
                    className="px-5 cursor-pointer py-2 rounded-md bg-red-600 text-white hover:bg-red-800 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </SkeletonTheme>
  );
};

export default Cart;
