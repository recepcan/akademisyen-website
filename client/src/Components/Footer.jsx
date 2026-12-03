import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaGithub,
  FaArrowRight,
  FaGraduationCap
} from 'react-icons/fa'

function Footer() {
  // Kendi sosyal medya profil adreslerini buraya ekleyebilirsin.
  const socialLinks = [
    {
      name: 'Instagram',
      icon: <FaInstagram />,
      url: 'https://www.instagram.com/recep.cn',
      color: 'hover:text-pink-400'
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedin />,
      url: 'www.linkedin.com/in/recep-can',
      color: 'hover:text-sky-400'
    },
    {
      name: 'GitHub',
      icon: <FaGithub />,
      url: 'https://github.com/recepcan',
      color: 'hover:text-purple-400'
    },
    {
      name: 'WhatsApp',
      icon: <FaWhatsapp />,
      url: 'https://wa.me/recep.cn',
      color: 'hover:text-green-400'
    }
  ]

  const informationLinks = [
    { title: 'Hakkımda', path: '/hakkinda' },
    { title: 'Akademik Çalışmalar', path: '/akademik' },
    { title: 'Blog Yazıları', path: '/blog' },
    { title: 'Galeri', path: '/galeri' }
  ]

  const serviceLinks = [
    { title: 'Çalışma Alanları', path: '/calisma-alanlari' },
    { title: 'Eğitim ve Sınav Süreci', path: '/calisma-alanlari' },
    { title: 'Akademik Gelişim', path: '/calisma-alanlari' },
    { title: 'İletişime Geçin', path: '/iletisim' }
  ]

  const careerLinks = [
    { title: 'Eğitim Koçluğu', path: '/calisma-alanlari' },
    { title: 'Psikolojik Danışmanlık', path: '/calisma-alanlari' },
    { title: 'Sınav Süreci Desteği', path: '/calisma-alanlari' },
    { title: 'Görüşme Talebi', path: '/iletisim' }
  ]

  const footerLinkClass =
    'block py-2 text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-teal-400'

  return (
    <footer className="w-full overflow-hidden bg-[#102b3f] text-white">

      {/* ÜST İLETİŞİM ALANI */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-12 text-center md:flex-row md:text-left">

          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-400">
              Birlikte ilerleyelim
            </span>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Gelişim yolculuğunuzda yanınızdayım.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
              Eğitim, akademik gelişim ve psikolojik danışmanlık
              konularında benimle iletişime geçebilirsiniz.
            </p>
          </div>

          <Link
            to="/iletisim"
            className="group flex shrink-0 items-center gap-3 rounded-xl bg-teal-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal-600 hover:shadow-lg hover:shadow-teal-500/20"
          >
            İletişime Geçin
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>
      </div>

      {/* FOOTER BAĞLANTILARI */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">

        {/* MARKA ALANI */}
        <div className="lg:col-span-2">

          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/15 text-2xl text-teal-400">
              <FaGraduationCap />
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-wide text-white">
                Recep Can
              </h2>
              <p className="text-xs tracking-wider text-teal-400">
                PSİKOLOJİK DANIŞMAN
              </p>
            </div>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-8 text-slate-400">
            Eğitim ve gelişim yolculuğunda bireysel farklılıkları
            önemseyen, hedef odaklı ve sürdürülebilir bir yaklaşım.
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
                className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 ${item.color}`}
              >
                {item.icon}
              </a>
            ))}
          </div>

        </div>

        {/* BİLGİ */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            Bilgi
          </h3>

          <div className="space-y-1">
            {informationLinks.map((item) => (
              <Link key={item.title} to={item.path} className={footerLinkClass}>
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        {/* HİZMETLER */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            Çalışma Alanları
          </h3>

          <div className="space-y-1">
            {serviceLinks.map((item) => (
              <Link key={item.title} to={item.path} className={footerLinkClass}>
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        {/* DESTEK */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            Destek
          </h3>

          <div className="space-y-1">
            {careerLinks.map((item) => (
              <Link key={item.title} to={item.path} className={footerLinkClass}>
                {item.title}
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* ALT BİLGİ */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:flex-row">

          <p className="text-xs text-slate-400 sm:text-sm">
            © {new Date().getFullYear()} Recep Can. Tüm hakları saklıdır.
          </p>

          <Link
            to="/"
            className="text-sm font-medium text-slate-400 transition-colors hover:text-teal-400"
          >
            Ana Sayfaya Dön ↑
          </Link>

        </div>
      </div>

    </footer>
  )
}

export default Footer