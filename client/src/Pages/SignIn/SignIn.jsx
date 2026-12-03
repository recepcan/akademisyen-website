import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { signInFailure, signInStart, signInSuccess } from '../../redux/userAuthSlice'
import { toast } from 'react-toastify'
import Oauth from '../../Components/Oauth'

function SignIn() {

  const dispatch = useDispatch()
  const { error: errorMessage, loading, currentUser } = useSelector(state => state.user)

  const navigate = useNavigate()
  const [formdata, setformData] = useState({ email: "", password: "" })
  const handleChange = (e) => {
      setformData({ ...formdata, [e.target.id]: e.target.value.trim() })
  }
  const handleSubmit = async (e) => {
      e.preventDefault();
      if (!formdata.email || !formdata.password) {
          return dispatch(signInFailure(toast.error('Lütfen bütün alanları doldurun')))
      }

      try {
          dispatch(signInStart())
          const res = await fetch('/api/auth/sign-in', {
              method: "POST",
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(formdata)

          })
          const data = await res.json()
          if (data.success === false) {
              dispatch(signInFailure(data.message))
              toast.error(data.message)
          }

          if (res.ok) {
              // Admin değilse girişi reddet
              if (data.isAdmin !== true) {
                  const message = 'Yetkiniz yok'
                  dispatch(signInFailure(message))
                  toast.error(message)
                  return
              }

              dispatch(signInSuccess(data))
              navigate('/panel')
              toast.success('Hoşgeldiniz')
          }
      } catch (error) {
          dispatch(signInFailure(error))
          toast.error(error)
      }



  }

  const inputClass = 'mt-1 w-full rounded-lg border border-gray-300 dark:dark:bg-[#030620]  bg-white p-3 font-normal text-gray-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200'

  return (
      <div className='flex min-h-screen w-full items-center  justify-center dark:dark:bg-[#030620]  px-4 py-10 font-inter'>
          <div className='w-full max-w-md rounded-2xl dark:border-2 border bg-white dark:dark:bg-[#030620]  p-6 shadow-xl sm:p-8'>

              <div className='mb-6 text-center'>
                  <h1 className='inline-block rounded-2xl bg-gradient-to-br from-green-300 via-teal-500 to-green-900 px-6 py-3 text-2xl font-bold text-white'>
                      Recep Can
                  </h1>
                  <p className='mt-4 text-sm text-gray-600'>
                      Bu sayfaya yalnızca site sahibi erişebilir.
                  </p>
              </div>

              <Oauth />

              <div className='my-6 flex items-center gap-3 text-xs text-gray-500'>
                  <span className='h-px flex-1 bg-gray-200' />
                  veya e-posta ile
                  <span className='h-px flex-1 bg-gray-200' />
              </div>

              <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                  <label htmlFor='email' className='text-sm font-semibold text-gray-700'>
                      E-posta
                      <input
                          id='email'
                          type='email'
                          autoComplete='email'
                          placeholder='ornek@mail.com'
                          onChange={handleChange}
                          className={inputClass}
                      />
                  </label>

                  <label htmlFor='password' className='text-sm font-semibold text-gray-700'>
                      Şifre
                      <input
                          id='password'
                          type='password'
                          autoComplete='current-password'
                          placeholder='••••••••'
                          onChange={handleChange}
                          className={inputClass}
                      />
                  </label>

                  <Link to='/forgot-password' className='self-end text-sm text-teal-700 hover:underline'>
                      Şifremi unuttum
                  </Link>

                  <button
                      type='submit'
                      disabled={loading}
                      className='w-full rounded-lg bg-gradient-to-br from-teal-600 to-green-900 p-3 font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60'
                  >
                      {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                  </button>
              </form>
          </div>
      </div>
  )
}

export default SignIn