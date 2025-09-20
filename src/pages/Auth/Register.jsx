import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../../component/Loader';
import { setCredentials } from '../../redux/features/authSlice';
import { toast } from 'react-toastify';
import { useRegisterMutation } from '../../redux/api/usersApiSlice';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [register, { isLoading }] = useRegisterMutation();
  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      const result = await register({ username, email, password }).unwrap();
      dispatch(setCredentials({ ...result }));
      toast.success('Registration successful');
      navigate(redirect);
    } catch (error) {
      toast.error(error?.data?.message || error.message);
    }
  };

  return (
    <section className='pl-[10rem] flex flex-wrap'>
      <div className='mr-[4rem] mt-[5rem]'>
        <h1 className='text-[2rem] font-bold mb-4'>Register</h1>

        <form onSubmit={submitHandler} className="container w-[40rem]">
          <div>
            <label htmlFor="username" className='block text-2xl font-medium text-black mb-2'>Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className='mt-1 rounded border w-full p-2'
              placeholder='Enter your username'
              required
            />
          </div>

          <div>
            <label htmlFor="email" className='block text-2xl font-medium text-black mb-2'>Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='mt-1 rounded border w-full p-2'
              placeholder='Enter your email'
              required
            />
          </div>

          <div>
            <label htmlFor="password" className='block text-2xl font-medium text-black mb-2'>Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='mt-1 rounded border w-full p-2'
              placeholder='Enter your password'
              required
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className='block text-2xl font-medium text-black mb-2'>Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className='mt-1 rounded border w-full p-2'
              placeholder='Confirm your password'
              required
            />
          </div>

          <button
            disabled={isLoading}
            type="submit"
            className='w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 mt-4'
          >
            {isLoading ? 'Registering...' : 'Register'}
          </button>

          {isLoading && <Loader />}

          <div className='mt-4 text-center'>
            <p>
              Already have an account?{' '}
              <Link
                to={redirect ? `/login?redirect=${redirect}` : '/Login'}
                className='text-blue-500 hover:underline'
              >
                Sign In
              </Link>
            </p>
          </div>
        </form>
      </div>
          <img
        src="https://images.unsplash.com/photo-1576502200916-3808e07386a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2065&q=80"
        alt=""
        className="h-[40rem] w-[50%] xl:block md:hidden sm:hidden rounded-lg"
      />
    </section>
  );
};

export default Register;
