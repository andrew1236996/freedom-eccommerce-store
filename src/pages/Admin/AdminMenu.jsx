import React from 'react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaTimes } from 'react-icons/fa'

const AdminMenu = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }
  return (
    <>
      <button className={`${isMenuOpen ? "top-2 right-2": 'top-5 right-7'} bg-black p-2 fixed rounded-lg`} onClick={toggleMenu}>
        {isMenuOpen ? (
            <FaTimes color='white'/>
        ):(
            <>
             <div className='w-6 h-0 5 bg-white-my-1'></div>
             <div className='w-6 h-0 5 bg-white-my-1'></div>
             <div className='w-6 h-0 5 bg-white-my-1'></div>
            </>
        )}
        {
            isMenuOpen && (
                <section className='bg-black p-4 fixed right-7 top-5'>
                   <ul className='list-none mt-2'>
                    <li>
                        <NavLink className="list-item py-2 px-3 mb-5 hover:bg-black rounded-sm"
                         to="/admin/dashboard" style={({ isActive }) => ({
                            color: isActive ? "greenYellow" : "white",
                         })}>

                        Admin Dashboard</NavLink>
                    </li>
                      <li>
                        <NavLink className="list-item py-2 px-3 mb-5 hover:bg-black rounded-sm"
                         to="/admin/categorylist" style={({ isActive }) => ({
                            color: isActive ? "greenYellow" : "white",
                         })}>

                        Create category</NavLink>
                    </li>
                      <li>
                        <NavLink className="list-item py-2 px-3 mb-5 hover:bg-black rounded-sm"
                         to="/admin/productlist" style={({ isActive }) => ({
                            color: isActive ? "greenYellow" : "white",
                         })}>

                        create productlist</NavLink>
                    </li>
                      <li>
                        <NavLink className="list-item py-2 px-3 mb-5 hover:bg-black rounded-sm"
                         to="/admin/allproductslist" style={({ isActive }) => ({
                            color: isActive ? "greenYellow" : "white",
                         })}>

                        All product</NavLink>
                    </li>
                    <li>
                        <NavLink className="list-item py-2 px-3 mb-5 hover:bg-black rounded-sm"
                         to="/admin/userlist" style={({ isActive }) => ({
                            color: isActive ? "greenYellow" : "white",
                         })}>

                        all user</NavLink>
                    </li>
                    <li>
                        <NavLink className="list-item py-2 px-3 mb-5 hover:bg-black rounded-sm"
                         to="/admin/orderlist" style={({ isActive }) => ({
                            color: isActive ? "greenYellow" : "white",
                         })}>

                        All orders</NavLink>
                    </li>
                   </ul>

                </section>
            )
        }

      </button>
    </>
  )
}

export default AdminMenu
