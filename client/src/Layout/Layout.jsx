import React, { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Header from '../Components/Header';
import Footer from '../Components/Footer';
import ToggleMenu from '../Components/ToggleMenu';
import PrivateRoute from '../Components/PrivateRoute';
import Loading from '../Components/Loading';

// Genel sayfalar
const Anasayfa = lazy(() => import('../Pages/Anasayfa/Anasayfa'));
const Hakkinda = lazy(() => import('../Pages/Hakkinda/Hakkinda'));
const CalismaAlanlari = lazy(() => import('../Pages/CalismaAlanlari/CalismaAlanlari'));
const ServiceDetail = lazy(() => import('../Pages/CalismaAlanlari/ServiceDetail'));
const Blog = lazy(() => import('../Pages/Blog/Blog'));
const Iletisim = lazy(() => import('../Pages/Iletisim/Iletisim'));
const PostPage = lazy(() => import('../Pages/PostPage/PostPage'));

// Giriş ve kayıt sayfaları
const SignIn = lazy(() => import('../Pages/SignIn/SignIn'));
const SignUp = lazy(() => import('../Pages/SignUp/SignUp'));

// Yönetim paneli
const AdminPage = lazy(() => import('../Pages/Admin/AdminPage'));
const CreatePost = lazy(() => import('../Pages/Admin/CreatePost'));
const UpdatePost = lazy(() => import('../Pages/Admin/UpdatePost'));
const CreateText = lazy(() => import('../Pages/Admin/CreateText'));
const UpdateText = lazy(() => import('../Pages/Admin/UpdateText'));
const CreatePublication = lazy(() => import('../Pages/Admin/CreatePublication'));
const UpdatePublication = lazy(() => import('../Pages/Admin/UpdatePublication'));
const AddService = lazy(() => import('../Pages/Admin/AddService'));
const UpdateService = lazy(() => import('../Pages/Admin/UpdateService'));
const AddImage = lazy(() => import('../Pages/Admin/AddImage'));

const Uploadimage = lazy(() => import('../Components/Uploadimage'));

function Layout() {
  const { menu } = useSelector((state) => state.header);
  const location = useLocation();

  const hideFooterRoutes = [
    '/panel',
    '/giris-yap',
    '/kayit-ol',
  ];

  const shouldShowFooter = !hideFooterRoutes.includes(location.pathname);

  return (
    <div className="max-2xl:min-w-full max-w-[96rem]">
      <Header />

      {menu ? (
        <ToggleMenu />
      ) : (
        <Suspense fallback={<Loading />}>
          <Routes>
            {/* Genel sayfalar */}
            <Route path="/" element={<Anasayfa />} />
            <Route path="/hakkinda" element={<Hakkinda />} />

            <Route
              path="/egitim-koclugu"
              element={<CalismaAlanlari />}
            />

            <Route
              path="/egitim-koclugu/:serviceId"
              element={<ServiceDetail />}
            />

            <Route path="/blog" element={<Blog />} />
            <Route path="/iletisim" element={<Iletisim />} />

            <Route
              path="/post/:postSlug"
              element={<PostPage />}
            />

            {/* Giriş ve kayıt */}
            <Route path="/giris-yap" element={<SignIn />} />
            <Route path="/kayit-ol" element={<SignUp />} />

            {/* Görsel yükleme */}
            <Route
              path="/upload-image"
              element={<Uploadimage />}
            />

            {/* Yönetim paneli ve özel sayfalar */}
            <Route element={<PrivateRoute />}>
              <Route path="/panel" element={<AdminPage />} />

              <Route
                path="/create-post"
                element={<CreatePost />}
              />

              <Route
                path="/update-post/:postId"
                element={<UpdatePost />}
              />

              <Route
                path="/create-text"
                element={<CreateText />}
              />

              <Route
                path="/update-text/:textId"
                element={<UpdateText />}
              />

              <Route
                path="/create-publication"
                element={<CreatePublication />}
              />

              <Route
                path="/update-publication/:publicationId"
                element={<UpdatePublication />}
              />

              <Route
                path="/add-service"
                element={<AddService />}
              />

              <Route
                path="/update-service/:serviceId"
                element={<UpdateService />}
              />

              <Route
                path="/add-image"
                element={<AddImage />}
              />
            </Route>
          </Routes>
        </Suspense>
      )}

      {shouldShowFooter && <Footer />}
    </div>
  );
}

export default Layout;