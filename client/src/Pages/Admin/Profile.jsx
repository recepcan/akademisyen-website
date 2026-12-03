import React, { useEffect, useRef, useState } from 'react';
import { Alert, Button, Modal, Spinner } from 'flowbite-react';
import { useSelector, useDispatch } from 'react-redux';
import {
  updateStart,
  updateSuccess,
  updateFailure,
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure,
  signoutSuccess,
} from '../../redux/userAuthSlice';
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FaArrowLeft,
  FaUser,
  FaEnvelope,
  FaLock,
  FaCamera,
  FaUserEdit,
  FaTrashAlt,
  FaSignOutAlt,
  FaNewspaper,
  FaCloudUploadAlt,
} from 'react-icons/fa';

export default function Profile() {
  const { currentUser, error, loading } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [imageFile, setImageFile] = useState(null);
  const [imageFileUrl, setImageFileUrl] = useState(null);
  const [imageFileUploadError, setImageFileUploadError] = useState(null);
  const [imageFileUploading, setImageFileUploading] = useState(false);
  const [updateUserSuccess, setUpdateUserSuccess] = useState(null);
  const [updateUserError, setUpdateUserError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({});

  const filePickerRef = useRef();

  useEffect(() => {
    if (imageFile) {
      uploadImage();
    }
  }, [imageFile]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      if (!file.type.startsWith('image/')) {
        setImageFileUploadError('Lütfen geçerli bir görsel dosyası seçin.');
        return;
      }

      setImageFile(file);
      setImageFileUrl(URL.createObjectURL(file));
      setImageFileUploadError(null);
    }
  };

  const uploadImage = async () => {
    if (!imageFile) return;

    setImageFileUploading(true);
    setImageFileUploadError(null);

    try {
      const imageData = new FormData();
      imageData.append('file', imageFile);
      imageData.append('upload_preset', 'products');
      imageData.append('folder', 'profiles');

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: imageData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error?.message || 'Görsel yüklenemedi.');
      }

      const downloadURL = data.secure_url.replace(/\.(heic|heif)$/i, '.jpg');

      setImageFileUrl(downloadURL);
      setFormData((prev) => ({
        ...prev,
        profilePicture: downloadURL,
      }));

      toast.success('Profil fotoğrafı yüklendi.');
    } catch (error) {
      setImageFileUploadError(error.message || 'Görsel yüklenemedi.');
      setImageFile(null);
      setImageFileUrl(null);
    } finally {
      setImageFileUploading(false);
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setUpdateUserError(null);
    setUpdateUserSuccess(null);

    if (Object.keys(formData).length === 0) {
      setUpdateUserError('Herhangi bir değişiklik yapmadınız.');
      return;
    }

    if (imageFileUploading) {
      setUpdateUserError('Lütfen görsel yüklemesinin tamamlanmasını bekleyin.');
      return;
    }

    try {
      dispatch(updateStart());

      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        dispatch(updateFailure(data.message));
        setUpdateUserError(data.message);
      } else {
        dispatch(updateSuccess(data));
        setUpdateUserSuccess('Profil bilgileriniz başarıyla güncellendi.');
        setFormData({});
      }
    } catch (error) {
      dispatch(updateFailure(error.message));
      setUpdateUserError(error.message);
    }
  };

  const handleDeleteUser = async () => {
    setShowModal(false);

    try {
      dispatch(deleteUserStart());

      const res = await fetch(`/api/user/delete/${currentUser._id}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (!res.ok) {
        dispatch(deleteUserFailure(data.message));
        toast.error(data.message || 'Hesap silinemedi.');
      } else {
        dispatch(deleteUserSuccess(data));
        toast.success('Hesabınız başarıyla silindi.');
      }
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
      toast.error(error.message);
    }
  };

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

  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f9f8] dark:bg-[#030620]">
        <Spinner size="xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-10 transition-colors duration-300 dark:bg-[#030620] sm:px-6 lg:py-14">
      <div className="mx-auto max-w-4xl">

        {/* Geri Dön */}
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-teal-600 dark:text-slate-300 dark:hover:bg-[#101a35] dark:hover:text-teal-400"
        >
          <FaArrowLeft />
          Ana Sayfaya Dön
        </Link>

        {/* Başlık */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-2xl text-white shadow-lg shadow-teal-500/20">
            <FaUserEdit />
          </div>

          <span className="mb-2 block text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            Hesap Yönetimi
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white sm:text-4xl">
            Profil Bilgilerim
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
            Profil bilgilerinizi görüntüleyebilir, kişisel bilgilerinizi
            güncelleyebilir ve hesap ayarlarınızı yönetebilirsiniz.
          </p>
        </div>

        {/* Profil Kartı */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-[#101a35] dark:shadow-black/20">

          <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <form onSubmit={handleSubmit} className="space-y-7 p-5 sm:p-8 lg:p-10">

            {/* Profil Fotoğrafı */}
            <div className="flex flex-col items-center border-b border-slate-100 pb-7 dark:border-white/10">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                ref={filePickerRef}
                hidden
              />

              <div
                className="group relative h-32 w-32 cursor-pointer overflow-hidden rounded-full border-4 border-white shadow-lg ring-4 ring-teal-100 dark:border-[#101a35] dark:ring-teal-500/20"
                onClick={() => filePickerRef.current?.click()}
              >
                <img
                  src={imageFileUrl || currentUser.profilePicture}
                  alt="Profil fotoğrafı"
                  className={`h-full w-full object-cover transition duration-300 group-hover:scale-110 ${
                    imageFileUploading ? 'opacity-40' : ''
                  }`}
                />

                {imageFileUploading ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Spinner size="xl" />
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/40">
                    <FaCamera className="text-2xl text-white opacity-0 transition group-hover:opacity-100" />
                  </div>
                )}
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-white">
                {currentUser.username}
              </h3>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Profil fotoğrafınızı değiştirmek için görsele tıklayın.
              </p>

              {imageFileUploadError && (
                <Alert color="failure" className="mt-4 w-full">
                  {imageFileUploadError}
                </Alert>
              )}
            </div>

            {/* Kullanıcı Bilgileri */}
            <div className="space-y-5">

              {/* Kullanıcı Adı */}
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  <FaUser className="text-teal-500" />
                  Kullanıcı Adı
                </label>

                <input
                  type="text"
                  id="username"
                  placeholder="Kullanıcı adınız"
                  defaultValue={currentUser.username}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              {/* E-posta */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  <FaEnvelope className="text-teal-500" />
                  E-posta Adresi
                </label>

                <input
                  type="email"
                  id="email"
                  placeholder="E-posta adresiniz"
                  defaultValue={currentUser.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              {/* Şifre */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  <FaLock className="text-teal-500" />
                  Yeni Şifre
                </label>

                <input
                  type="password"
                  id="password"
                  placeholder="Değiştirmek istemiyorsanız boş bırakın."
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Güncelle Butonu */}
            <div className="border-t border-slate-100 pt-6 dark:border-white/10">
              <Button
                type="submit"
                disabled={loading || imageFileUploading}
                gradientDuoTone="greenToBlue"
                size="xl"
                className="w-full"
              >
                <span className="flex items-center justify-center gap-2">
                  <FaUserEdit className="text-lg" />
                  {loading ? 'Güncelleniyor...' : 'Profili Güncelle'}
                </span>
              </Button>

              {currentUser.isAdmin && (
                <Link to="/create-post" className="mt-3 block">
                  <Button
                    type="button"
                    gradientDuoTone="purpleToBlue"
                    size="xl"
                    className="w-full"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <FaNewspaper />
                      Yeni Blog Yazısı Oluştur
                    </span>
                  </Button>
                </Link>
              )}
            </div>

          </form>
        </div>

        {/* İşlem Mesajları */}
        <div className="mt-5 space-y-3">
          {updateUserSuccess && (
            <Alert color="success">
              {updateUserSuccess}
            </Alert>
          )}

          {updateUserError && (
            <Alert color="failure">
              {updateUserError}
            </Alert>
          )}

          {error && (
            <Alert color="failure">
              {error}
            </Alert>
          )}
        </div>

        {/* Hesap İşlemleri */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#101a35]">
          <div className="p-5 sm:p-7">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">
              Hesap İşlemleri
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Hesabınızla ilgili diğer işlemleri buradan gerçekleştirebilirsiniz.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

              <button
                type="button"
                onClick={handleSignout}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 dark:border-white/10 dark:bg-[#030620] dark:text-slate-200 dark:hover:border-teal-500/50 dark:hover:bg-teal-500/10 dark:hover:text-teal-400"
              >
                <FaSignOutAlt />
                Oturumu Kapat
              </button>

              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
              >
                <FaTrashAlt />
                Hesabı Sil
              </button>

            </div>
          </div>
        </div>

      </div>

      {/* Hesap Silme Modalı */}
      <Modal
        show={showModal}
        onClose={() => setShowModal(false)}
        popup
        size="md"
      >
        <Modal.Header />

        <Modal.Body>
          <div className="px-3 pb-5 text-center">
            <HiOutlineExclamationCircle className="mx-auto mb-4 h-16 w-16 text-red-500" />

            <h3 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
              Hesabınızı silmek istediğinize emin misiniz?
            </h3>

            <p className="mb-6 text-sm leading-6 text-gray-500 dark:text-gray-400">
              Bu işlem hesabınızın silinmesine neden olacaktır. İşlemi
              gerçekleştirdikten sonra hesabınıza erişemeyebilirsiniz.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                color="failure"
                onClick={handleDeleteUser}
                className="sm:min-w-36"
              >
                Evet, hesabımı sil
              </Button>

              <Button
                color="gray"
                onClick={() => setShowModal(false)}
                className="sm:min-w-36"
              >
                Vazgeç
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}