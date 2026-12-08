import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  FaHome,
  FaUserEdit,
  FaEnvelope,
  FaBriefcase,
  FaNewspaper,
  FaFileAlt,
  FaUserCircle,
  FaGraduationCap,
  FaImages,
  FaComments,
  FaPlus,
  FaInbox
} from 'react-icons/fa';

import AdminPostsComponent from './AdminPostsComponent';
import AdminTextsComponent from './AdminTextsComponent';
import SideBar from './SideBar';
import Profile from './Profile';
import AdminPublicationsComponent from './AdminPublicationsComponent';
import AdminServicesCompopnent from './AdminServicesComponent';
import AdminGaleriComponent from './AdminGaleriComponent';
import AdminHomeComponent from './AdminHomeComponent';
import AdminContactComponent from './AdminContactComponent';
import AdminAboutComponent from './AdminAboutComponent';
import AdminMessagesComponent from './AdminMessagesComponent';
import Dialog from '../../Components/Dialog';

function AdminPage() {
  const location = useLocation();
  const { adminMenu } = useSelector((state) => state.user);
  const [tab, setTab] = useState('home');

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');

    if (tabFromUrl) {
      setTab(tabFromUrl);
    } else {
      setTab('home');
    }
  }, [location.search]);

  const tabInfo = {
    home: {
      title: 'Ana Sayfa Yönetimi',
      description: 'Ana sayfanızda yayınlanan içerikleri yönetin.',
      icon: <FaHome />
    },
    about: {
      title: 'Hakkımda Yönetimi',
      description: 'Hakkımda sayfanızdaki içerikleri düzenleyin.',
      icon: <FaUserEdit />
    },
    contact: {
      title: 'İletişim Yönetimi',
      description: 'İletişim sayfanızdaki içerikleri yönetin.',
      icon: <FaEnvelope />
    },
    messages: {
      title: 'Gelen Mesajlar',
      description: 'İletişim formundan gönderilen mesajları görüntüleyin ve yönetin.',
      icon: <FaInbox />
    },
    services: {
      title: 'Çalışma Alanları',
      description: 'Sunduğunuz hizmetleri ve çalışma alanlarını yönetin.',
      icon: <FaBriefcase />
    },
    posts: {
      title: 'Blog Yönetimi',
      description: 'Blog yazılarınızı görüntüleyin ve yönetin.',
      icon: <FaNewspaper />
    },
    texts: {
      title: 'Metin Yönetimi',
      description: 'Web sitenizdeki metin içeriklerini düzenleyin.',
      icon: <FaFileAlt />
    },
    profile: {
      title: 'Profil Yönetimi',
      description: 'Hesap ve profil bilgilerinizi yönetin.',
      icon: <FaUserCircle />
    },
    publications: {
      title: 'Akademik Yayınlar',
      description: 'Akademik çalışmalarınızı yönetin.',
      icon: <FaGraduationCap />
    },
    galeri: {
      title: 'Galeri Yönetimi',
      description: 'Galeri görsellerinizi görüntüleyin ve yönetin.',
      icon: <FaImages />
    },
    dialog: {
      title: 'Görüşme Yönetimi',
      description: 'Görüşme ve iletişim kayıtlarınızı yönetin.',
      icon: <FaComments />
    }
  };

  const currentTab = tabInfo[tab] || tabInfo.home;

  const actionButtons = {
    posts: {
      label: 'Yeni Blog Yazısı',
      path: '/create-post'
    },
    publications: {
      label: 'Yeni Akademik Yayın',
      path: '/create-publication'
    },
    texts: {
      label: 'Yeni Metin Ekle',
      path: '/create-text'
    },
    services: {
      label: 'Yeni Çalışma Alanı',
      path: '/add-service'
    },
    galeri: {
      label: 'Yeni Görsel Ekle',
      path: '/add-image'
    }
  };

  const action = actionButtons[tab];

  return (
    <div className="min-h-screen flex-1 overflow-x-hidden bg-[#F7F8F5] text-[#344054] transition-colors duration-300 dark:bg-[#101C2B] dark:text-white">

      {/* SIDEBAR */}
      <div className="relative z-40 w-full">
        <SideBar adminMenu={adminMenu} />
      </div>

      {/* SAYFA İÇERİĞİ */}
      <main className="w-full px-3 py-5 sm:px-5 lg:px-8 lg:py-8">

        {/* SAYFA BAŞLIĞI */}
        <div className="mx-auto mb-6 max-w-7xl">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/30 dark:border-white/10 dark:bg-[#1B2B3D] dark:shadow-none">

            <div className="h-1.5 bg-gradient-to-r from-[#17324D] via-[#246B75] to-[#8FAF9D]" />

            <div className="flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center md:justify-between lg:p-8">

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#246B75]/10 text-2xl text-[#246B75] dark:bg-[#65B8B0]/10 dark:text-[#65B8B0] sm:h-16 sm:w-16 sm:text-3xl">
                  {currentTab.icon}
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
                    Yönetim Paneli
                  </span>

                  <h1 className="mt-1 text-xl font-extrabold text-[#17324D] dark:text-[#F1F5F9] sm:text-2xl lg:text-3xl">
                    {currentTab.title}
                  </h1>

                  <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400 sm:text-sm">
                    {currentTab.description}
                  </p>
                </div>
              </div>

              {/* EKLEME BUTONU */}
              {action && (
                <Link
                  to={action.path}
                  className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#246B75] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#246B75]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17324D] hover:shadow-lg md:w-auto"
                >
                  <FaPlus />
                  {action.label}
                </Link>
              )}

            </div>
          </div>
        </div>

        {/* AKTİF SEKME İÇERİĞİ */}
        <div className="mx-auto w-full max-w-7xl">

          {tab === 'about' && <AdminAboutComponent />}

          {tab === 'contact' && <AdminContactComponent />}

          {tab === 'messages' && <AdminMessagesComponent />}

          {(tab === 'home' || tab === '') && <AdminHomeComponent />}

          {tab === 'services' && <AdminServicesCompopnent />}

          {tab === 'posts' && <AdminPostsComponent />}

          {tab === 'texts' && <AdminTextsComponent />}

          {tab === 'profile' && <Profile />}

          {tab === 'publications' && <AdminPublicationsComponent />}

          {tab === 'galeri' && <AdminGaleriComponent />}

          {tab === 'dialog' && <Dialog />}

        </div>
      </main>
    </div>
  );
}

export default AdminPage;