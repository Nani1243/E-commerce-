import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Home from './Project/Home';

import Mens from './Project/Mens';
import Womens from './Project/Womens';
import Accessories from './Project/Accessories';
import Electronics from './Project/Electronics';
import Login from './Project/Login';
import Adress from './Project/Adress';
import Addnewadress from './Project/Addnewadress';
import Update from './Project/Update';
import Layout from './Project/Layout';
import Cart from './Project/Cart';
import CartProvider from './Project/CartProvider';
import Register from './Project/Register';
import Knowmore from './Project/Knowmore';
import OrderCompleted from './Project/OrderCompleted';
import Orders from './Project/Orders';
 

function App() {
  const x = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { path: '/home', element: <Home /> },
        { path: '/men', element: <Mens /> },
        { path: '/women', element: <Womens /> },
        { path: '/accessories', element: <Accessories /> },
        { path: '/electronics', element: <Electronics /> },
        { path: '/', element: <Login /> },
        { path: '/adress', element: <Adress /> },
        { path: '/addnewadress', element: <Addnewadress /> },
        { path: '/update', element: <Update /> },
        { path: '/cart', element: <Cart /> },
        { path: '/signin', element: <Register /> },
        { path: '/knowmore', element: <Knowmore /> },
        { path: '/order', element: <OrderCompleted /> },
        { path: '/orders', element: <Orders/> },

      ],
    },
  ]);

  return (
    <>
      
      <CartProvider>
        <RouterProvider router={x} />
      </CartProvider>
    </>
  );
}

export default App;
// import { useEffect, useState } from 'react'
// import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
// import { onAuthStateChanged } from 'firebase/auth'
// import { auth } from './Project/firebase'

// import './App.css'
// import Home from './Project/Home'
// import Mens from './Project/Mens'
// import Womens from './Project/Womens'
// import Accessories from './Project/Accessories'
// import Electronics from './Project/Electronics'
// import Login from './Project/Login'
// import Adress from './Project/Adress'
// import Addnewadress from './Project/Addnewadress'
// import Update from './Project/Update'
// import Layout from './Project/Layout'
// import Cart from './Project/Cart'
// import CartProvider from './Project/CartProvider'
// import Register from './Project/Register'

// function App() {
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser)
//       setLoading(false)
//     })
//     return () => unsubscribe()
//   }, [])

//   if (loading) return <p className='text-center mt-20 text-white'>Loading...</p>

//   const router = createBrowserRouter([
//     {
//       path: '/',
//       element: <Layout />,
//       children: [
//         // 👇 Only logged-in users can access these pages
//         { path: '/home', element: user ? <Home /> : <Navigate to='/' /> },
//         { path: '/men', element: user ? <Mens /> : <Navigate to='/' /> },
//         { path: '/women', element: user ? <Womens /> : <Navigate to='/' /> },
//         { path: '/accessories', element: user ? <Accessories /> : <Navigate to='/' /> },
//         { path: '/electronics', element: user ? <Electronics /> : <Navigate to='/' /> },
//         { path: '/adress', element: user ? <Adress /> : <Navigate to='/' /> },
//         { path: '/addnewadress', element: user ? <Addnewadress /> : <Navigate to='/' /> },
//         { path: '/update', element: user ? <Update /> : <Navigate to='/' /> },
//         { path: '/cart', element: user ? <Cart /> : <Navigate to='/' /> },

//         // 👇 Public routes
//         { path: '/', element: user ? <Navigate to='/home' /> : <Login /> },
//         { path: '/signin', element: user ? <Navigate to='/home' /> : <Register /> },
//       ],
//     },
//   ])

//   return (
//     <CartProvider>
//       <RouterProvider router={router} />
//     </CartProvider>
//   )
// }

// export default App
