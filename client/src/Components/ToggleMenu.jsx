import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { toggleMenu, toggleTheme } from '../redux/headerEventsSlice';
import {
  FaHome,
  FaInfoCircle,
  FaGraduationCap,
  FaRegNewspaper,
  FaPhoneAlt,
  FaMoon,
} from 'react-icons/fa';
import { IoCloseSharp } from 'react-icons/io5';
import { BiSolidSun } from 'react-icons/bi';
import { motion } from 'framer-motion';

function ToggleMenu() {
  const { theme } = useSelector((state) => state.header);
  const dispatch = useDispatch();

  const Links = [
    {
      id: 'anasayfa',
      name: 'Anasayfa',
      to: '/',
      icon: <FaHome />,
    },
    {
      id: 'hakkinda',
      name: 'Hakkımda',
      to: '/hakkinda',
      icon: <FaInfoCircle />,
    },
    {
      id: 'egitimKoclugu',
      name: 'Eğitim Koçluğu',
      to: '/calisma-alanlari',
      icon: <FaGraduationCap />,
    },
    {
      id: 'blog',
      name: 'Blog',
      to: '/blog',
      icon: <FaRegNewspaper />,
    },
    {
      id: 'iletisim',
      name: 'İletişim',
      to: '/iletisim',
      icon: <FaPhoneAlt />,
    },
  ];

  const closeMenu = () => {
    dispatch(toggleMenu());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-0 z-[100] box-border flex h-[100dvh] w-full max-w-full flex-col overflow-x-hidden overflow-y-auto bg-[#F7F8F5] px-5 pb-8 pt-8 text-[#17324D] transition-colors duration-300 dark:bg-[#101C2B] dark:text-white sm:px-8"
    >
      {/* Arka plan dekorasyonu */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#8FAF9D]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#246B75]/15 blur-3xl" />
      </div>

      {/* Üst alan */}
      <div className="relative mx-auto mb-7 flex w-full max-w-xl items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#17324D] dark:text-white">
            Recep Can
          </h2>

          <p className="mt-1 text-xs font-medium tracking-wide text-[#246B75] dark:text-[#8FAF9D]">
            Eğitim Koçluğu
          </p>
        </div>

        <button
          type="button"
          aria-label="Menüyü kapat"
          onClick={closeMenu}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EDEAE1] bg-white text-2xl text-[#17324D] shadow-sm transition-all duration-300 hover:rotate-90 hover:border-[#8FAF9D] hover:bg-[#F7F8F5] dark:border-white/10 dark:bg-[#1B2B3D] dark:text-white dark:hover:bg-[#246B75]/20"
        >
          <IoCloseSharp />
        </button>
      </div>

      {/* Menü bağlantıları */}
      <nav className="relative mx-auto flex w-full max-w-xl flex-col gap-3">
        {Links.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.09,
              duration: 0.5,
              ease: 'easeOut',
            }}
            className="w-full min-w-0"
          >
            <NavLink
              to={item.to}
              end={item.to === '/'}
              onClick={closeMenu}
              className={({ isActive }) =>
                `group box-border flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-300 sm:px-5 sm:py-4 ${
                  isActive
                    ? 'border-[#8FAF9D]/60 bg-[#8FAF9D]/15 text-[#17324D] shadow-sm dark:border-[#65B8B0]/30 dark:bg-[#65B8B0]/10 dark:text-[#65B8B0]'
                    : 'border-[#EDEAE1] bg-white text-[#344054] hover:border-[#8FAF9D]/60 hover:bg-[#F7F8F5] dark:border-white/10 dark:bg-[#1B2B3D] dark:text-slate-200 dark:hover:border-[#65B8B0]/30 dark:hover:bg-[#246B75]/10'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex min-w-0 items-center gap-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#246B75] text-white dark:bg-[#65B8B0] dark:text-[#101C2B]'
                          : 'bg-[#F7F8F5] text-[#246B75] group-hover:bg-[#8FAF9D]/20 dark:bg-white/5 dark:text-[#8FAF9D] dark:group-hover:bg-[#65B8B0]/10'
                      }`}
                    >
                      {item.icon}
                    </div>

                    <span className="truncate font-semibold">
                      {item.name}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 text-lg transition-transform duration-300 group-hover:translate-x-1 ${
                      isActive
                        ? 'text-[#246B75] dark:text-[#65B8B0]'
                        : 'text-slate-300 dark:text-slate-600'
                    }`}
                  >
                    →
                  </span>
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* Tema değiştirme */}
      <div className="relative mx-auto mt-7 w-full max-w-xl">
        <button
          type="button"
          onClick={() => dispatch(toggleTheme())}
          className="box-border flex w-full items-center justify-between gap-3 rounded-2xl border border-[#EDEAE1] bg-white px-4 py-4 text-[#17324D] shadow-sm transition-all duration-300 hover:border-[#8FAF9D]/60 hover:bg-[#F7F8F5] dark:border-white/10 dark:bg-[#1B2B3D] dark:text-white dark:hover:border-[#65B8B0]/30 dark:hover:bg-[#246B75]/10 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F8F5] text-xl dark:bg-white/5">
              {theme === 'dark' ? (
                <BiSolidSun className="text-orange-400" />
              ) : (
                <FaMoon className="text-[#246B75]" />
              )}
            </div>

            <div className="min-w-0 text-left">
              <p className="truncate font-semibold">
                Görünüm Ayarları
              </p>

              <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                {theme === 'dark'
                  ? 'Açık temaya geç'
                  : 'Koyu temaya geç'}
              </p>
            </div>
          </div>

          <div
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
              theme === 'dark' ? 'bg-[#246B75]' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-300 ${
                theme === 'dark' ? 'left-6' : 'left-1'
              }`}
            />
          </div>
        </button>
      </div>

      {/* Alt bilgi */}
      <div className="relative mx-auto mt-9 w-full max-w-xl border-t border-[#EDEAE1] pt-6 text-center dark:border-white/10">
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
          Recep Can · Eğitim Koçluğu
        </p>
      </div>
    </motion.div>
  );
}

export default ToggleMenu;