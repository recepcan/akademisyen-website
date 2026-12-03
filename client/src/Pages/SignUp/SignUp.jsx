import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Oauth from '../../Components/Oauth';
import { toast } from 'react-toastify';
import { Spinner } from 'flowbite-react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserPlus,
  FaArrowRight,
  FaShieldAlt,
} from 'react-icons/fa';

function SignUp() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: id === 'password' ? value : value.trim(),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      toast.error('Lütfen tüm alanları doldurun.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/sign-up', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        toast.error(data.message || 'Kayıt işlemi başarısız oldu.');
        return;
      }

      toast.success('Hesabınız başarıyla oluşturuldu.');
      navigate('/giris-yap');
    } catch (error) {
      toast.error('Bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500';

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9f8] px-4 py-12 transition-colors duration-300 dark:bg-[#030620] sm:px-6">

      {/* Arka Plan Dekorasyonu */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* Sol Tanıtım Alanı */}
        <div className="text-center lg:text-left">

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-2xl text-white shadow-lg shadow-teal-500/20 lg:mx-0">
            <FaUserPlus />
          </div>

          <span className="mb-3 block text-xs font-bold uppercase tracking-[0.25em] text-teal-600 dark:text-teal-400">
            Recep Can
          </span>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-800 dark:text-white sm:text-4xl lg:text-5xl">
            Gelişim Yolculuğunuza
            <span className="mt-2 block bg-gradient-to-r from-teal-500 to-cyan-600 bg-clip-text text-transparent">
              Birlikte Başlayalım.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400 lg:mx-0 sm:text-base">
            Hesabınızı oluşturarak platforma katılabilir, kişisel
            hesabınız üzerinden size sunulan içeriklere erişebilirsiniz.
          </p>

          <div className="mx-auto mt-8 flex max-w-md items-center gap-3 rounded-2xl border border-teal-100 bg-white/70 p-4 text-left shadow-sm dark:border-teal-500/10 dark:bg-[#101a35] lg:mx-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-lg text-teal-600 dark:bg-teal-500/10 dark:text-teal-400">
              <FaShieldAlt />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                Güvenli Hesap Oluşturma
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                Bilgilerinizi kullanarak kişisel hesabınızı oluşturabilirsiniz.
              </p>
            </div>
          </div>
        </div>

        {/* Kayıt Formu */}
        <div className="w-full">

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-[#101a35] dark:shadow-black/20">

            <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

            <div className="p-6 sm:p-8">

              <div className="mb-7">
                <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">
                  Hesap Oluştur
                </h2>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Kayıt olmak için aşağıdaki bilgileri doldurun.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Kullanıcı Adı */}
                <div>
                  <label
                    htmlFor="username"
                    className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200"
                  >
                    Kullanıcı Adı
                  </label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                    <input
                      type="text"
                      id="username"
                      placeholder="Kullanıcı adınızı girin"
                      value={formData.username}
                      onChange={handleChange}
                      autoComplete="username"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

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
                      type="email"
                      id="email"
                      placeholder="ornek@mail.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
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
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      placeholder="Şifrenizi girin"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-12 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-500"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {/* Kayıt Butonu */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-700 p-3.5 font-bold text-white shadow-lg shadow-teal-600/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-600/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <Spinner size="sm" light />
                      Kaydediliyor...
                    </>
                  ) : (
                    <>
                      Hesap Oluştur
                      <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                {/* Ayırıcı */}
                <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
                  VEYA
                  <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
                </div>

                {/* OAuth */}
                <Oauth />

              </form>

              {/* Giriş Bağlantısı */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-6 text-sm dark:border-white/10">
                <span className="text-slate-500 dark:text-slate-400">
                  Zaten hesabınız var mı?
                </span>

                <button
                  type="button"
                  onClick={() => navigate('/giris-yap')}
                  className="font-bold text-teal-600 transition hover:text-teal-700 hover:underline dark:text-teal-400"
                >
                  Giriş Yap
                </button>
              </div>

            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} Recep Can. Tüm hakları saklıdır.
          </p>

        </div>
      </div>
    </div>
  );
}

export default SignUp;