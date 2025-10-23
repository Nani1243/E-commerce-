import { createContext, useState } from 'react';


export const CartContext = createContext();


 const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [count,setCount]=useState(0)
  const [order,setOrder]=useState([])

  return (
    <CartContext.Provider value={{ cart, setCart,count,setCount,order,setOrder }}>
      {children}
    </CartContext.Provider>
  );
};
export default CartProvider
