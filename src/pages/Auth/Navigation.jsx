import React, { useState } from 'react';
import {
  AiOutlineHome,
  AiOutlineShopping,
  AiOutlineLogin,
  AiOutlineUserAdd,
  AiOutlineShoppingCart
} from 'react-icons/ai';

import { FaHeart } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import {useSelector , useDispatch} from 'react-redux';
import { logout } from '../../redux/features/authSlice';
import { useLogoutMutation} from '../../redux/api/usersApiSlice';
import FavoritesCount from "../products/FavoritesCount"
import '../Auth/Navigation.css';

const Navigation = () => {
 const {userInfo} = useSelector((state) => state.auth);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const { cartItems } = useSelector((state) => state.cart);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  const closeSidebar = () => {
    setShowSidebar(false);
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const LogoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate('/Login');
    } catch (error) {
      console.error('Logout failed:', error);
    } 
  }

  return (

    <div
      style={{ zIndex: 9999 }}
      className={`${
        showSidebar ? "hidden" : "flex"
      } xl:flex lg:flex md:hidden sm:hidden flex-col justify-between p-4 text-white bg-[#000] w-[16%] hover:w-[120%] h-[100vh]  fixed `}
      id="navigation-container"
    >
      <div className="flex flex-col justify-center space-y-4">
         <Link
          to="/"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <AiOutlineHome className="mr-2 mt-[3rem]" size={26} />
          <span className="hidden nav-item-name mt-[3rem]">HOME</span>{" "}
        </Link>
         <Link
          to="/Shop"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <AiOutlineShopping className="mr-2 mt-[3rem]" size={26} />
          <span className="hidden nav-item-name mt-[3rem]">SHOP</span>{" "}
        </Link>
         <Link
           to="/favorites"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <FaHeart className="mr-2 mt-[3rem]" size={26} />
          <span className="hidden nav-item-name mt-[3rem]">FAVOURITES</span>
          {" "}
           <FavoritesCount/>
        </Link>
         <Link
          to="/Cart"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <AiOutlineShoppingCart className="mr-2 mt-[3rem]" size={26} />
          <span className="hidden nav-item-name mt-[3rem]">CART</span>{" "}
        </Link>

        {/* Add more nav links here if needed */}

        <div className = "">
        {cartItems.length > 0 && (
          <span className="text-white bg-pink-400 rounded-full px-2">
            {cartItems.reduce((acc, item) => acc + item.qty, 0 )}
          </span>
        )}
        </div>
      </div>

     <div className="relative">
      <button
        onClick={toggleDropdown}
        className="flex items-center transition-transform transform hover:translate-x-2 mb-30"
      >
        {userInfo ? <span className="text-white">{userInfo.username}</span> : null}

        {userInfo && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 ml-1 transition-transform duration-200 ${
              dropdownOpen ? 'rotate-180' : ''
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        )}
      </button>

      {dropdownOpen && userInfo && (
        <ul
          className={`absolute right-0  w-48 bg-white text-black rounded-md shadow-lg  ${
            userInfo.isAdmin ? 'top-5 ' : ''
          }`}
        >
          {userInfo.isAdmin && (
            <>
              <li>
                <Link
                  to="/Admin/dashboard"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/Admin/ProductList"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Products List
                </Link>
              </li>
              <li>
                <Link
                  to="/Admin/categoryList"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/Admin/ordersList"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Orders
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/UserList"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Users
                </Link>
              </li>
            </>
          )}
          <li>
            <Link
              to="/profile"
              className="block px-4 py-2 text-blue-600 hover:bg-gray-100"
            >
              Profiles
            </Link>
          </li>
          <li>
            <button
              onClick={LogoutHandler}
              className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </li>
        </ul>
      )}
    </div>
    ;
        {!userInfo &&(
        <ul>
        <li>
          <Link
            to="/Login"
            className="flex items-center transition-transform transform hover:translate-x-2"
          >
            <AiOutlineLogin className="mr-2 mt-[3rem]" size={26} />
            <span className="hidden nav-item-name mt-[3rem] ">LOGIN</span>{" "}
          </Link>
        </li>
        <li>
          <Link
            to="/Register"
            className="flex items-center transition-transform transform hover:translate-x-2"
          >
            <AiOutlineUserAdd className="mr-2 mt-[3rem]" size={26} />
            <span className="hidden nav-item-name mt-[3rem]">REGISTER</span>{" "}
          </Link>
        </li>
      </ul>
        )}
    </div>
  );
};

export default Navigation;
