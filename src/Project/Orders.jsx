import React, { useContext } from 'react';
import { CartContext } from './CartProvider';

const Orders = () => {
  const { order } = useContext(CartContext);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-semibold mb-6 text-center">🛍️ Your Orders</h1>

      {order.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No orders yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {order.map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center text-center hover:shadow-xl transition-shadow"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-[120px] h-[120px] object-contain mb-4"
              />
              <h2 className="font-semibold text-gray-800 mb-2">{item.title}</h2>
              <p className="text-lg font-bold text-green-600">${item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
