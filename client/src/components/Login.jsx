import React, { useEffect, useState, useContext } from 'react';
import assets from '../assets/assets.js';
import { AppContext } from '../context/AppContext.jsx';
import { motion } from 'motion/react';
import { toast } from 'react-toastify';
import axios from 'axios';

const Login = () => {
  const [state, setState] = useState('Login');

  const { setShowLogin, setToken, setUser, backendUrl } =
    useContext(AppContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      let response;

      const payload =
        state === 'Login'
          ? { email, password }
          : { name, email, password };

      const apiPath =
        state === 'Login'
          ? `${backendUrl}/api/users/login`
          : `${backendUrl}/api/users/register`;

      response = await axios.post(apiPath, payload);

      const data = response.data;

      console.log('Response Data:', data);

      if (data.success) {
        // Save token and user to context
        setToken(data.token);
        setUser(data.user);

        // Save token and user to localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        // Set axios default Authorization header
        axios.defaults.headers.common[
          'Authorization'
        ] = `Bearer ${data.token}`;

        // Close login modal
        setShowLogin(false);

        // Success toast
        toast.success(
          state === 'Login'
            ? 'Login successful'
            : 'Account created successfully'
        );

        // Optional page reload to update UI immediately
        window.location.reload();
      } else {
        toast.error(data.message || 'Authentication failed');
      }
    } catch (error) {
      console.log(
        'Auth Error:',
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
          'An error occurred. Please try again.'
      );
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center">
      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white p-10 rounded-xl text-slate-500"
      >
        <h1 className="text-center text-2xl text-neutral-700 font-medium">
          {state}
        </h1>

        <p className="text-sm">
          Welcome back! Please sign in to continue.
        </p>

        {/* Name field for Sign Up */}
        {state !== 'Login' && (
          <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-5">
            <img
              src={assets.profile}
              alt=""
              className="w-5 h-5"
            />
            <input
              type="text"
              placeholder="Username"
              className="outline-none text-sm"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        {/* Email field */}
        <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-4">
          <img
            src={assets.email}
            alt=""
            className="w-5 h-5"
          />
          <input
            type="email"
            placeholder="Email"
            className="outline-none text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password field */}
        <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-4">
          <img
            src={assets.lock}
            alt=""
            className="w-5 h-5"
          />
          <input
            type="password"
            placeholder="Password"
            className="outline-none text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <p className="text-sm text-blue-600 my-4 cursor-pointer">
          Forgot Password?
        </p>

        {/* Submit button */}
        <button
          type="submit"
          className="bg-blue-700 w-full text-white py-2 rounded-full cursor-pointer"
        >
          {state === 'Login' ? 'Login' : 'Create Account'}
        </button>

        {/* Toggle Login / Sign Up */}
        {state === 'Login' ? (
          <p className="mt-5 text-center">
            Don&apos;t have an account?{' '}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setState('Sign Up')}
            >
              Sign Up
            </span>
          </p>
        ) : (
          <p className="mt-5 text-center">
            Already have an account?{' '}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setState('Login')}
            >
              Login
            </span>
          </p>
        )}

        {/* Close button */}
        <img
          src={assets.cross}
          alt=""
          onClick={() => setShowLogin(false)}
          className="w-5 h-5 absolute top-3 right-3 cursor-pointer"
        />
      </motion.form>
    </div>
  );
};

export default Login;