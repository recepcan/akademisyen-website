import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  signInFailure,
  signInStart,
  signInSuccess,
} from '../../redux/userAuthSlice';
import { toast } from 'react-toastify';
import { Spinner } from 'flowbite-react';
import Oauth from '../../Components/Oauth';
import {
  FaLock,
  FaEnvelope,
  FaShieldAlt,
  FaArrowRight,
} from 'react-icons/fa';

function SignIn() {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.user);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      toast.error('Lütfen bütün alanları doldurun.');
      return;
    }

    try {
      dispatch(signInStart());

      const res = await fetch('/api/auth/sign-in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        const message = data.message || 'Giriş yapılamadı.';
        dispatch(signInFailure(message));
        toast.error(message);
        return;
      }

      // Yalnızca yönetici hesabının girişine izin ver.
      if (data.isAdmin !== true) {
        const message = 'Bu sayfaya erişim yetkiniz bulunmuyor.';
        dispatch(signInFailure(message));
        toast.error(message);
        return;
      }

      dispatch(signInSuccess(data));
      toast.success('Hoş geldiniz!');
      navigate('/panel');

    } catch (error) {
      dispatch(signInFailure(error.message));
      toast.error(error.message || 'Bir hata oluştu.');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500';

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9f8] px-4 py-12 transition-colors duration-300 dark:bg-[#030620] sm:px-6">

      {/* Arka Plan Dekorasyonu */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">

        {/* Üst Bilgi */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-2xl text-white shadow-lg shadow-teal-500/20">
            <FaShieldAlt />
          </div>

          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-teal-600 dark:text-teal-400">
            Yönetim Paneli
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white sm:text-4xl">
            Recep Can
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Yönetim paneline erişmek için hesabınızla giriş yapın.
          </p>
        </div>

        {/* Giriş Kartı */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-[#101a35] dark:shadow-black/20">

          <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <div className="p-6 sm:p-8">

            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                Giriş Yap
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Bu alana yalnızca site sahibi erişebilir.
              </p>
            </div>

            {/* Google OAuth */}
            <Oauth />

            {/* Ayırıcı */}
            <div className="my-6 flex items-center gap-3 text-xs font-medium text-slate-400">
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
              VEYA E-POSTA İLE
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* E-posta */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  E-posta Adresi
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="ornek@mail.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Şifre */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  Şifre
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Şifrenizi girin"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Şifremi Unuttum */}
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-teal-600 transition hover:text-teal-700 hover:underline dark:text-teal-400 dark:hover:text-teal-300"
                >
                  Şifremi Unuttum
                </Link>
              </div>

              {/* Giriş Butonu */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-700 p-3.5 font-bold text-white shadow-lg shadow-teal-600/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-600/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? (
                  <>
                    <Spinner size="sm" light />
                    Giriş Yapılıyor...
                  </>
                ) : (
                  <>
                    Giriş Yap
                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>

            </form>

            {/* Güvenlik Bilgisi */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/70 p-4 dark:border-teal-500/10 dark:bg-teal-500/5">
              <FaShieldAlt className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400" />

              <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
                Bu giriş alanı yönetim paneline özel olarak hazırlanmıştır.
                Yetkili olmayan kullanıcılar panele erişemez.
              </p>
            </div>

          </div>
        </div>

        {/* Alt Bilgi */}
        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} Recep Can. Tüm hakları saklıdır.
        </p>

      </div>
    </div>
  );
}

export default SignIn;