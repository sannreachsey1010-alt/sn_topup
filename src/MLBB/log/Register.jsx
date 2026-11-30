
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { CiUser, CiMail, CiLock, CiLogin } from 'react-icons/ci'
import { FiEye, FiEyeOff } from 'react-icons/fi'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    console.log({
      name,
      email,
      password
    })
  }

  return (
    <div className='w-full min-h-screen flex justify-center items-center bg-gray-50 px-4 py-8'>

      <div className='w-full max-w-[400px] bg-white rounded-2xl shadow-xl p-8'>

        {/* Logo */}
        <Link to='/'>
          <div className='w-[80px] h-[80px] mx-auto mb-4'>
            <img
              className='w-full h-full object-contain'
              src={logo}
              alt='logo'
            />
          </div>
        </Link>

        {/* Title */}
        <h1 className='text-2xl font-bold text-center'>
          Create Account
        </h1>

        <p className='text-gray-500 text-center mb-6'>
          Sign up to get started
        </p>

        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>

          {/* Full Name */}
          <div>
            <label className='text-sm font-medium'>
              Full Name
            </label>

            <div className='flex items-center gap-2 border rounded-xl px-3 py-2 mt-1 focus-within:border-black'>
              <CiUser className='text-xl text-gray-500' />

              <input
                type='text'
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder='Enter your name'
                required
                className='w-full outline-none'
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className='text-sm font-medium'>
              Email
            </label>

            <div className='flex items-center gap-2 border rounded-xl px-3 py-2 mt-1 focus-within:border-black'>
              <CiMail className='text-xl text-gray-500' />

              <input
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder='you@example.com'
                required
                className='w-full outline-none'
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className='text-sm font-medium'>
              Password
            </label>

            <div className='flex items-center gap-2 border rounded-xl px-3 py-2 mt-1 focus-within:border-black'>
              <CiLock className='text-xl text-gray-500' />

              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Enter password'
                required
                minLength={8}
                className='w-full outline-none'
              />

              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='text-gray-500'
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className='text-sm font-medium'>
              Confirm Password
            </label>

            <div className='flex items-center gap-2 border rounded-xl px-3 py-2 mt-1 focus-within:border-black'>
              <CiLock className='text-xl text-gray-500' />

              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder='Confirm password'
                required
                minLength={8}
                className='w-full outline-none'
              />

              <button
                type='button'
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className='text-gray-500'
              >
                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {/* Sign Up Button */}
          <button
            type='submit'
            className='w-full h-[45px] rounded-2xl flex justify-center items-center gap-3 text-[18px] text-amber-50 bg-black hover:bg-gray-600 mt-2 transition'
          >
            <CiLogin className='text-xl' />
            Sign Up
          </button>

        </form>

        {/* Login Link */}
        <p className='text-sm text-center text-gray-500 mt-6'>
          Already have an account?{' '}
          <Link
            to='/login'
            className='text-black font-semibold hover:underline'
          >
            Log in
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Register
