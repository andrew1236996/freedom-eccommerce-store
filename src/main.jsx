import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  Route,
  RouterProvider,
  createRoutesFromElements,
  createBrowserRouter
} from 'react-router-dom'

import { Provider } from 'react-redux'
import store from './redux/store.js'

import Login from './pages/Auth/Login.jsx'
import Register from './pages/Auth/Register.jsx'
import Profile from './pages/User/Profile.jsx'
import PrivateRoute from './component/PrivateRoute.jsx'
import AdminRoute from './pages/Admin/AdminRoute.jsx'
import UserList from './pages/Admin/UserList.jsx'
import CategoryList from './pages/Admin/CategoryList.jsx'
import ProductList from "./pages/Admin/ProductList.jsx"
import ProductUpdate from './pages/Admin/productUpdate.jsx'
import AllProducts from './pages/Admin/AllProducts.jsx'
import Home from '../src/pages/Home.jsx' 
import Favorites from './pages/products/Favorites.jsx'
import ProductDetails from './pages/products/ProductDetails.jsx'
import Cart from "../src/pages/cart.jsx"
import Shop from '../src/pages/User/Shop.jsx'
import Shipping from './pages/Orders/shipping.jsx'
import PlaceOrder from './pages/Orders/placeOrder.jsx'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import Order from './pages/Orders/order.jsx'
import UserOrder from './pages/User/userOrder.jsx'
import OrderList from './pages/Admin/OrderList.jsx'
import AdminDashboard from './pages/Admin/AdminDashboard.jsx'


// ✅ FIX 1: use `createBrowserRouter` from `react-router-dom`, not `react-router`
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      
      {/* ✅ FIX 2: wrap protected routes in <PrivateRoute> properly */}
      <Route  path="" element={<PrivateRoute />}>
        <Route path="/profile" element={<Profile />} />
         <Route path="/shipping" element={<Shipping />} />
         <Route path="/placeorder" element={<PlaceOrder />} />
         <Route path="/order/:id" element={<Order />} />
      </Route>

      {/* Public Routes */}
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route index={true} path="/" element={<Home />}  />
     <Route path="/favorites" element={<Favorites />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/user-orders" element={<UserOrder />} />





      {/* Admin Routes */} 
    <Route path="admin" element={<AdminRoute />}>
  <Route path="userlist" element={<UserList />} />
  <Route path="categorylist" element={<CategoryList />} />
  <Route path="allproductslist" element={<AllProducts />} />
  
  {/* allow both with and without :pageNumber */}
  <Route path="productlist" element={<ProductList />} />
  <Route path="productlist/:pageNumber" element={<ProductList />} />
 <Route path="orderslist" element={<OrderList />} />
  <Route path="product/update/:_id" element={<ProductUpdate />} />
  <Route path="dashboard" element={<AdminDashboard />} />
</Route>



      </Route> 
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PayPalScriptProvider>
      <RouterProvider router={router} />
      </PayPalScriptProvider>
    </Provider>
  </StrictMode>
)
