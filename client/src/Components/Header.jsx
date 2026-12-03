import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaMoon,
  FaSun,
  FaGraduationCap,
  FaChevronRight,
} from "react-icons/fa";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { useSelector, useDispatch } from "react-redux";
import { toggleMenu, toggleTheme } from "../redux/headerEventsSlice";

function Header() {
  const { menu, theme } = useSelector((state) => state.header);
  const dispatch = useDispatch();

  const Links = [
    {
      id: "Anasayfa",
      name: "Anasayfa",
      to: "/",
    },
    {
      id: "hakkinda",
      name: "Hakkında",
      to: "/hakkinda",
    },
    {
      id: "akademik",
      name: "Akademik",
      to: "/akademik",
    },
    {
      id: "calismaAlanlari",
      name: "Çalışma Alanları",
      to: "/calisma-alanlari",
    },
    {
      id: "blog",
      name: "Blog",
      to: "/blog",
    },
    {
      id: "galeri",
      name: "Galeri",
      to: "/galeri",
    },
    {
      id: "iletisim",
      name: "İletişim",
      to: "/iletisim",
    },
    // {
    //   id: "panel",
    //   name: "Panel",
    //   to: "/panel",
    // },
  ];

  const closeMobileMenu = () => {
    if (menu) dispatch(toggleMenu());
  };

  const navLinkClass = ({ isActive }) =>
    `relative rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-300
    ${
      isActive
        ? "bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300"
        : "text-gray-600 hover:bg-gray-100 hover:text-[#102b3f] dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-teal-300"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#030620]/95">

      {/* Ana Header */}
      <div className="mx-auto flex min-h-[82px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="group flex shrink-0 items-center gap-2"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102b3f] text-xl text-teal-300 shadow-md shadow-[#102b3f]/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-teal-700 dark:bg-teal-500/10 dark:shadow-none">
            <FaGraduationCap />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-extrabold leading-tight tracking-tight text-[#102b3f] dark:text-white sm:text-2xl">
              Recep <span className="text-teal-600 dark:text-teal-400">Can</span>
            </span>

            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-gray-400 sm:text-[10px]">
              Psikolojik Danışman
            </span>
          </div>
        </Link>

        {/* Masaüstü Navigasyon */}
        <nav className="hidden items-center gap-1 xl:flex">
          {Links.map((item) => (
            <NavLink
              key={item.id}
              id={item.id}
              to={item.to}
              end={item.to === "/"}
              className={navLinkClass}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Sağ Alan */}
        <div className="flex shrink-0 items-center gap-3">

          {/* Online Görüşme */}
          <Link
            to="/iletisim"
            className="group hidden items-center gap-2 rounded-xl bg-[#102b3f] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#102b3f]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-lg sm:flex dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            Online Görüşme
            <FaChevronRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {/* Tema Değiştirme */}
          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            aria-label={theme === "light" ? "Koyu temaya geç" : "Açık temaya geç"}
            title={theme === "light" ? "Koyu tema" : "Açık tema"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-lg text-[#102b3f] transition-all duration-300 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 dark:border-white/10 dark:bg-white/5 dark:text-yellow-400 dark:hover:border-teal-400/30 dark:hover:bg-teal-400/10"
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>

          {/* Mobil Menü Butonu */}
          <button
            type="button"
            onClick={() => dispatch(toggleMenu())}
            aria-label={menu ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={!!menu}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-xl text-[#102b3f] transition-all duration-300 hover:border-teal-300 hover:text-teal-700 xl:hidden dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:text-teal-300"
          >
            {menu ? <AiOutlineClose /> : <AiOutlineMenu />}
          </button>

        </div>
      </div>

      {/* Mobil Navigasyon */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 xl:hidden dark:border-white/10 dark:bg-[#030620] ${
          menu
            ? "max-h-[650px] opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
          {Links.map((item) => (
            <NavLink
              key={item.id}
              id={`mobile-${item.id}`}
              to={item.to}
              end={item.to === "/"}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300"
                    : "text-gray-600 hover:bg-gray-50 hover:text-[#102b3f] dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-teal-300"
                }`
              }
            >
              {item.name}
              <FaChevronRight className="text-xs opacity-50" />
            </NavLink>
          ))}

          <Link
            to="/iletisim"
            onClick={closeMobileMenu}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#102b3f] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            Online Görüşme
            <FaChevronRight className="text-xs" />
          </Link>
        </nav>
      </div>

    </header>
  );
}

export default Header;