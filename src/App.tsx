import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import Login from './page/Login'
import AddProducts from './page/AddProducts'
import Banners from './page/Banners'
import Brands from './page/Brands'
import Categories from './page/Categories'
import Dashboard from './page/Dashboard'
import Orders from './page/Orders'
import Products from './page/Products'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    path: '/',
    element: <Layout />, 
    children: [
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'products', element: <Products /> },
      { path: 'orders', element: <Orders /> },
      { path: 'AddProducts', element: <AddProducts /> },
      { path: 'banners', element: <Banners /> },
      { path: 'brand', element: <Brands /> },
      { path: 'categories', element: <Categories /> },
    ],
  },
])




const App = () => {
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App