import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaArrowRight,
  FaGraduationCap,
} from "react-icons/fa";

function Footer() {
  const socialLinks = [
    {
      name: "Instagram",
      icon: <FaInstagram />,
      url: "https://www.instagram.com/recep.cn",
      color: "hover:text-pink-400",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      url: "https://www.linkedin.com/in/recep-can",
      color: "hover:text-sky-400",
    },
    {
      name: "GitHub",
      icon: <FaGithub />,
      url: "https://github.com/recepcan",
      color: "hover:text-white",
    },
  ];

  const navigationLinks = [
    { title: "Anasayfa", path: "/" },
    { title: "Hakkımda", path: "/hakkinda" },
    { title: "Eğitim Koçluğu", path: "/egitim-koclugu" },
    { title: "Blog", path: "/blog" },
    { title: "İletişim", path: "/iletisim" },
  ];

  const coachingLinks = [
    { title: "Eğitim Koçluğu", path: "/calisma-alanlari" },
    { title: "Hedef Belirleme", path: "/calisma-alanlari" },
    { title: "Akademik Gelişim", path: "/calisma-alanlari" },
    { title: "Sınav Süreci Planlama", path: "/calisma-alanlari" },
  ];

  const footerLinkClass =
    "block py-2 text-sm text-slate-300/70 transition-all duration-300 hover:translate-x-1 hover:text-[#8FAF9D]";

  return (
    <footer className="w-full overflow-hidden bg-[#17324D] text-white">

      {/* ÜST İLETİŞİM ALANI */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-12 text-center md:flex-row md:text-left">

          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-[#8FAF9D]">
              Birlikte ilerleyelim
            </span>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Hedeflerinize giden yolda ilk adımı atın.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
              Eğitim hedeflerinizi, beklentilerinizi ve merak ettiklerinizi
              paylaşarak eğitim koçluğu süreci hakkında bilgi alabilirsiniz.
            </p>
          </div>

          <Link
            to="/iletisim"
            className="group flex shrink-0 items-center gap-3 rounded-xl bg-[#246B75] px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2D818B] hover:shadow-lg hover:shadow-[#246B75]/20"
          >
            İletişime Geçin
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>
      </div>

      {/* FOOTER BAĞLANTILARI */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

        {/* MARKA ALANI */}
        <div className="lg:col-span-2">

          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8FAF9D]/15 text-2xl text-[#B8D0C0] transition-colors duration-300 hover:bg-[#8FAF9D]/25">
              <FaGraduationCap />
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-wide text-white">
                Recep Can
              </h2>

              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[2px] text-[#8FAF9D]">
                EĞİTİM KOÇLUĞU
              </p>
            </div>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-8 text-slate-300/70">
            Her öğrencinin öğrenme sürecini ve bireysel farklılıklarını
            önemseyen, hedef odaklı ve sürdürülebilir bir eğitim koçluğu
            yaklaşımı.
          </p>

          {/* SOSYAL MEDYA İKONLARI */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#8FAF9D]/40 hover:bg-white/10 ${item.color}`}
              >
                {item.icon}
              </a>
            ))}
          </div>

        </div>

        {/* SAYFA BAĞLANTILARI */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            Sayfalar
          </h3>

          <div className="space-y-1">
            {navigationLinks.map((item) => (
              <Link
                key={item.title}
                to={item.path}
                className={footerLinkClass}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        {/* EĞİTİM KOÇLUĞU */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            Eğitim Koçluğu
          </h3>

          <div className="space-y-1">
            {coachingLinks.map((item) => (
              <Link
                key={item.title}
                to={item.path}
                className={footerLinkClass}
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-sm leading-7 text-slate-300/70">
              Eğitim süreci hakkında sorularınız mı var?
            </p>

            <Link
              to="/iletisim"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#8FAF9D] transition-colors hover:text-white"
            >
              Bize ulaşın
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>

      </div>

      {/* ALT BİLGİ */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:flex-row">

          <p className="text-xs text-slate-300/60 sm:text-sm">
            © {new Date().getFullYear()} Recep Can. Tüm hakları saklıdır.
          </p>

          <Link
            to="/"
            className="text-sm font-medium text-slate-300/70 transition-colors hover:text-[#8FAF9D]"
          >
            Ana Sayfaya Dön ↑
          </Link>

        </div>
      </div>

    </footer>
  );
}

export default Footer;