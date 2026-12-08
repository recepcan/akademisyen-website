import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { signoutSuccess } from '../../redux/userAuthSlice';
import { toggleTheme } from '../../redux/headerEventsSlice';
import { toast } from 'react-toastify';

import { TiHome } from 'react-icons/ti';
import {
  FaInfoCircle,
  FaMoon,
  FaSignOutAlt,
  FaPhoneAlt,
  FaImages,
  FaBriefcase,
  FaNewspaper,
  FaUserCircle,
  FaSun,
  FaInbox,
} from 'react-icons/fa';

function SideBar({ adminMenu }) {
  const location = useLocation();
  const dispatch = useDispatch();

  const { theme } = useSelector((state) => state.header);
  const { currentUser } = useSelector((state) => state.user);

  const [tab, setTab] = useState('home');

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');

    setTab(tabFromUrl || 'home');
  }, [location.search]);

  const handleSignout = async () => {
    try {
      const res = await fetch('/api/auth/sign-out', {
        method: 'POST',
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'Oturum kapatılamadı.');
      } else {
        dispatch(signoutSuccess());
        toast.success('Oturumunuz kapatıldı.');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const tabs = [
    {
      title: 'home',
      label: 'Ana Sayfa',
      icon: <TiHome />,
    },
    {
      title: 'about',
      label: 'Hakkımda',
      icon: <FaInfoCircle />,
    },
    {
      title: 'publications',
      label: 'Akademik',
      icon: <FaNewspaper />,
    },
    {
      title: 'services',
      label: 'Çalışma Alanları',
      icon: <FaBriefcase />,
    },
    {
      title: 'posts',
      label: 'Blog',
      icon: <FaNewspaper />,
    },
    {
      title: 'galeri',
      label: 'Galeri',
      icon: <FaImages />,
    },
    {
      title: 'contact',
      label: 'İletişim',
      icon: <FaPhoneAlt />,
    },
    {
      title: 'messages',
      label: 'Gelen Mesajlar',
      icon: <FaInbox />,
    },
    {
      title: 'profile',
      label: 'Profil',
      icon: <FaUserCircle />,
    },
  ];

  return (
    <div className="w-full border-b border-slate-200 bg-white shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#1B2B3D]">

      <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center gap-3 px-3 sm:px-5 lg:px-7">

        {/* Sol Taraf - Sekmeler */}
        <div className="flex min-w-0 flex-1 items-center overflow-x-auto py-3 scrollbar-hide">
          <nav className="flex min-w-max items-center gap-2">

            {tabs.map((item) => {
              const isActive = tab === item.title && location.pathname === '/panel';

              return (
                <Link
                  key={item.title}
                  to={`/panel?tab=${item.title}`}
                  className={`group relative flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-4 ${
                    isActive
                      ? 'border-[#246B75] bg-[#246B75] text-white shadow-md shadow-[#246B75]/20'
                      : 'border-slate-200 bg-[#F7F8F5] text-slate-600 hover:border-[#8FAF9D] hover:bg-[#8FAF9D]/10 hover:text-[#17324D] dark:border-white/10 dark:bg-[#101C2B] dark:text-slate-300 dark:hover:border-[#65B8B0]/40 dark:hover:bg-[#65B8B0]/10 dark:hover:text-[#65B8B0]'
                  }`}
                >
                  <span className="text-lg">
                    {item.icon}
                  </span>

                  <span className="hidden whitespace-nowrap sm:inline">
                    {item.label}
                  </span>

                  {isActive && (
                    <span className="absolute -bottom-3 left-1/2 h-1 w-5 -translate-x-1/2 rounded-t-full bg-[#246B75] sm:hidden" />
                  )}
                </Link>
              );
            })}

          </nav>
        </div>

        {/* Sağ Taraf - Tema ve Oturum */}
        <div className="flex shrink-0 items-center gap-2 border-l border-slate-200 pl-3 dark:border-white/10">

          {/* Tema Değiştir */}
          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            title={theme === 'light' ? 'Karanlık Mod' : 'Aydınlık Mod'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-[#F7F8F5] text-lg text-slate-600 transition-all duration-300 hover:border-[#8FAF9D] hover:bg-[#8FAF9D]/10 hover:text-[#246B75] dark:border-white/10 dark:bg-[#101C2B] dark:text-slate-300 dark:hover:border-[#65B8B0]/40 dark:hover:text-[#65B8B0]"
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>

          {/* Oturumu Kapat */}
          {location.pathname === '/panel' && currentUser && (
            <button
              type="button"
              onClick={handleSignout}
              title="Oturumu Kapat"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-lg text-red-500 transition-all duration-300 hover:border-red-400 hover:bg-red-500 hover:text-white dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white"
            >
              <FaSignOutAlt />
            </button>
          )}

        </div>
      </div>
    </div>
  );
}

export default SideBar;