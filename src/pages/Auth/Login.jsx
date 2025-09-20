import React from 'react'
import { useState , useEffect } from 'react'
import {Link , useLocation, useNavigate} from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import { useLoginMutation } from '../../redux/api/usersApiSlice';
import {setCredentials} from '../../redux/features/authSlice';

import { toast } from 'react-toastify';
import Loader from '../../component/Loader';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const {Search} = useLocation();

  const sp = new URLSearchParams(Search);
  const redirect = sp.get('redirect') || '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const result = await login({ email, password }).unwrap();
      dispatch(setCredentials({ ...result }));
      toast.success('Login successful');
    } catch (error) {
      toast.error(error?.data?.message || error.message);
    }
  };

  return (
    <section className='pl-[10rem] flex flex-wrap'>
     <div className = "mr-[4rem] mt-[5rem]">
       <h1 className='text-3xl font-bold'>Sign In</h1>



      <form className="container w-[400px] mt-4" onSubmit={submitHandler}>
        <div className="my-[4rem]">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
          disabled={isLoading}
        >
          {isLoading ? 'Loading...' : 'Sign In'}
        </button>

        {isLoading && <Loader/>}
      </form>

      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{' '}
          <Link
        to={redirect ? `/register?redirect=${redirect}` : '/register'}
        className="text-blue-500 hover:underline"
      >
       Register
      </Link>
        </p>
      </div>
     </div>
     <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1964&q=80"
          alt=""
          className="h-[40rem] w-[50%] xl:block md:hidden sm:hidden rounded-lg"
        />
    </section>
  )
}

export default Login
