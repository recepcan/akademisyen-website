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
      id: "anasayfa",
      name: "Anasayfa",
      to: "/",
    },
    {
      id: "hakkinda",
      name: "Hakkımda",
      to: "/hakkinda",
    },
    {
      id: "egitimKoclugu",
      name: "Eğitim Koçluğu",
      to: "/egitim-koclugu",
    },
    {
      id: "blog",
      name: "Blog",
      to: "/blog",
    },
    {
      id: "iletisim",
      name: "İletişim",
      to: "/iletisim",
    },
  ];

  const closeMobileMenu = () => {
    if (menu) dispatch(toggleMenu());
  };

  const navLinkClass = ({ isActive }) =>
    `relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300
    ${
      isActive
        ? "bg-[#8FAF9D]/20 text-[#246B75] dark:bg-[#65B8B0]/15 dark:text-[#65B8B0]"
        : "text-[#344054] hover:bg-[#F7F8F5] hover:text-[#246B75] dark:text-[#CBD5E1] dark:hover:bg-white/5 dark:hover:text-[#65B8B0]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EDEAE1] bg-white/95 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#101C2B]/95">

      {/* Ana Header */}
      <div className="mx-auto flex min-h-[82px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#17324D] text-xl text-[#B8D0C0] shadow-md shadow-[#17324D]/15 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#246B75] dark:bg-[#246B75]/20 dark:shadow-none">
            <FaGraduationCap />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-extrabold leading-tight tracking-tight text-[#17324D] dark:text-white sm:text-2xl">
              Recep <span className="text-[#246B75] dark:text-[#65B8B0]">Can</span>
            </span>

            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-[#8A96A3] sm:text-[10px]">
              Eğitim Koçluğu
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

          {/* Bilgi Al */}
          <Link
            to="/iletisim"
            className="group hidden items-center gap-2 rounded-xl bg-[#17324D] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#17324D]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#246B75] hover:shadow-lg sm:flex dark:bg-[#246B75] dark:hover:bg-[#2D818B]"
          >
            Bilgi Al
            <FaChevronRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {/* Tema Değiştirme */}
          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            aria-label={theme === "light" ? "Koyu temaya geç" : "Açık temaya geç"}
            title={theme === "light" ? "Koyu tema" : "Açık tema"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EDEAE1] bg-[#F7F8F5] text-lg text-[#17324D] transition-all duration-300 hover:border-[#8FAF9D] hover:bg-[#8FAF9D]/15 hover:text-[#246B75] dark:border-white/10 dark:bg-white/5 dark:text-yellow-400 dark:hover:border-[#65B8B0]/30 dark:hover:bg-[#65B8B0]/10"
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>

          {/* Mobil Menü Butonu */}
          <button
            type="button"
            onClick={() => dispatch(toggleMenu())}
            aria-label={menu ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={!!menu}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EDEAE1] bg-[#F7F8F5] text-xl text-[#17324D] transition-all duration-300 hover:border-[#8FAF9D] hover:text-[#246B75] xl:hidden dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:text-[#65B8B0]"
          >
            {menu ? <AiOutlineClose /> : <AiOutlineMenu />}
          </button>

        </div>
      </div>

      {/* Mobil Navigasyon */}
      <div
        className={`overflow-hidden border-t border-[#EDEAE1] bg-white transition-all duration-300 xl:hidden dark:border-white/10 dark:bg-[#101C2B] ${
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
                    ? "bg-[#8FAF9D]/20 text-[#246B75] dark:bg-[#65B8B0]/15 dark:text-[#65B8B0]"
                    : "text-[#344054] hover:bg-[#F7F8F5] hover:text-[#246B75] dark:text-[#CBD5E1] dark:hover:bg-white/5 dark:hover:text-[#65B8B0]"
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
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#17324D] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#246B75] dark:bg-[#246B75] dark:hover:bg-[#2D818B]"
          >
            Bilgi Al
            <FaChevronRight className="text-xs" />
          </Link>
        </nav>
      </div>

    </header>
  );
}

export default Header;