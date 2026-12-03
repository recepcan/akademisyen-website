import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { toggleMenu, toggleTheme } from '../redux/headerEventsSlice'
import {
  FaHome,
  FaInfoCircle,
  FaGraduationCap,
  FaBriefcase,
  FaRegNewspaper,
  FaImages,
  FaPhoneAlt,
  FaUserShield,
  FaMoon
} from 'react-icons/fa'
import { IoCloseSharp } from 'react-icons/io5'
import { BiSolidSun } from 'react-icons/bi'
import { motion } from 'framer-motion'

function ToggleMenu() {
  const { theme } = useSelector(state => state.header)
  const dispatch = useDispatch()

  const Links = [
    {
      id: 'Anasayfa',
      name: 'Anasayfa',
      to: '/',
      icon: <FaHome />
    },
    {
      id: 'hakkinda',
      name: 'Hakkında',
      to: '/hakkinda',
      icon: <FaInfoCircle />
    },
    {
      id: 'akademik',
      name: 'Akademik',
      to: '/akademik',
      icon: <FaGraduationCap />
    },
    {
      id: 'calismaAlanlari',
      name: 'Çalışma Alanları',
      to: '/calisma-alanlari',
      icon: <FaBriefcase />
    },
    {
      id: 'blog',
      name: 'Blog',
      to: '/blog',
      icon: <FaRegNewspaper />
    },
    {
      id: 'galeri',
      name: 'Galeri',
      to: '/galeri',
      icon: <FaImages />
    },
    {
      id: 'iletisim',
      name: 'İletişim',
      to: '/iletisim',
      icon: <FaPhoneAlt />
    },
    {
      id: 'panel',
      name: 'Panel',
      to: '/panel',
      icon: <FaUserShield />
    }
  ]

  const closeMenu = () => {
    dispatch(toggleMenu())
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -25 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="fixed inset-0 z-[100] flex min-h-screen flex-col overflow-y-auto bg-[#f7f9f8] px-5 pb-10 pt-24 text-[#102b3f] transition-colors duration-300 dark:bg-[#030620] dark:text-white sm:px-8"
    >

      {/* ARKA PLAN DEKORASYONU */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />

      {/* ÜST ALAN */}
      <div className="absolute left-5 right-5 top-5 flex items-center justify-between sm:left-8 sm:right-8">

        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#102b3f] dark:text-white">
            Recep Can
          </h2>

          <p className="mt-0.5 text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
            Psikolojik Danışman
          </p>
        </div>

        <button
          type="button"
          aria-label="Menüyü kapat"
          onClick={closeMenu}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-2xl text-[#102b3f] shadow-sm transition-all duration-300 hover:rotate-90 hover:border-teal-400 hover:bg-teal-50 dark:border-white/10 dark:bg-[#101a35] dark:text-white dark:hover:bg-teal-400/10"
        >
          <IoCloseSharp />
        </button>

      </div>

      {/* MENÜ BAŞLIĞI */}
      <div className="relative mx-auto mb-7 w-full max-w-xl">

        <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
          Navigasyon
        </span>

        <h3 className="mt-2 text-2xl font-extrabold text-[#102b3f] dark:text-white sm:text-3xl">
          Size nasıl yardımcı olabilirim?
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          Sayfalar arasında kolayca geçiş yapabilirsiniz.
        </p>

      </div>

      {/* MENÜ LİNKLERİ */}
      <nav className="relative mx-auto flex w-full max-w-xl flex-col gap-3">

        {Links.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04, duration: 0.2 }}
          >
            <NavLink
              to={item.to}
              end={item.to === '/'}
              onClick={closeMenu}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-2xl border px-5 py-4 transition-all duration-300 ${
                  isActive
                    ? 'border-teal-500/30 bg-teal-50 text-teal-800 shadow-sm dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300'
                    : 'border-slate-200 bg-white text-[#102b3f] hover:border-teal-400/50 hover:bg-teal-50/60 dark:border-white/10 dark:bg-[#101a35] dark:text-slate-200 dark:hover:border-teal-400/30 dark:hover:bg-[#142443]'
                }`
              }
            >

              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-4">

                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg transition-colors duration-300 ${
                      isActive
                        ? 'bg-teal-600 text-white dark:bg-teal-400 dark:text-[#030620]'
                        : 'bg-slate-100 text-slate-600 group-hover:bg-teal-100 group-hover:text-teal-700 dark:bg-white/5 dark:text-slate-400 dark:group-hover:bg-teal-400/10 dark:group-hover:text-teal-300'
                    }`}>
                      {item.icon}
                    </div>

                    <span className="font-semibold">
                      {item.name}
                    </span>

                  </div>

                  <span className={`text-lg transition-transform duration-300 group-hover:translate-x-1 ${
                    isActive
                      ? 'text-teal-600 dark:text-teal-400'
                      : 'text-slate-300 dark:text-slate-600'
                  }`}>
                    →
                  </span>
                </>
              )}

            </NavLink>
          </motion.div>
        ))}

      </nav>

      {/* TEMA DEĞİŞTİRME */}
      <div className="relative mx-auto mt-7 w-full max-w-xl">

        <button
          type="button"
          onClick={() => dispatch(toggleTheme())}
          className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-[#102b3f] shadow-sm transition-all duration-300 hover:border-teal-400/50 hover:bg-teal-50/50 dark:border-white/10 dark:bg-[#101a35] dark:text-white dark:hover:border-teal-400/30 dark:hover:bg-[#142443]"
        >

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xl dark:bg-white/5">
              {theme === 'dark' ? (
                <BiSolidSun className="text-orange-400" />
              ) : (
                <FaMoon className="text-purple-600" />
              )}
            </div>

            <div className="text-left">
              <p className="font-semibold">
                Görünüm Ayarları
              </p>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
              </p>
            </div>

          </div>

          <div className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${
            theme === 'dark' ? 'bg-teal-500' : 'bg-slate-300'
          }`}>
            <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-300 ${
              theme === 'dark' ? 'left-6' : 'left-1'
            }`} />
          </div>

        </button>

      </div>

      {/* ALT BİLGİ */}
      <div className="relative mx-auto mt-10 w-full max-w-xl border-t border-slate-200 pt-6 text-center dark:border-white/10">
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
          Recep Can · Psikolojik Danışman
        </p>
      </div>

    </motion.div>
  )
}

export default ToggleMenu