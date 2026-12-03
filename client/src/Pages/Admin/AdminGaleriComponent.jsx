import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchImages } from '../../redux/galeriSlice';
import Loading from '../../Components/Loading';
import { toast } from 'react-toastify';
import { MdDelete } from 'react-icons/md';
import {
  FaImages,
  FaCloudUploadAlt,
  FaRegImage,
  FaTrashAlt
} from 'react-icons/fa';
import {
  HiOutlineExclamationCircle
} from 'react-icons/hi';
import { AiFillCloseCircle } from 'react-icons/ai';
import {
  getStorage,
  ref,
  deleteObject
} from 'firebase/storage';

function AdminGaleriComponent() {
  const { currentUser } = useSelector((state) => state.user);
  const { data, loading, error } = useSelector((state) => state.images);

  const [showModal, setShowModal] = useState(false);
  const [imageToDelete, setImageToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchImages());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const images = data?.images || [];

  const getFileNameFromUrl = (url) => {
    const decodedUrl = decodeURIComponent(url);
    const startIndex = decodedUrl.indexOf('/o/') + 3;
    const endIndex = decodedUrl.indexOf('?');

    if (startIndex < 3) {
      throw new Error('Görsel adresi çözümlenemedi.');
    }

    return decodedUrl.substring(
      startIndex,
      endIndex === -1 ? undefined : endIndex
    );
  };

  const handleDeleteImageFirebase = async (imageUrl) => {
    try {
      const fileName = getFileNameFromUrl(imageUrl);
      const storage = getStorage();
      const imageRef = ref(storage, fileName);

      await deleteObject(imageRef);

      return true;
    } catch (error) {
      console.error('Firebase silme hatası:', error);
      toast.error('Görsel veritabanından silindi ancak depolamadan silinemedi.');
      return false;
    }
  };

  const handleDeleteImage = async () => {
    if (!imageToDelete || !currentUser?._id) {
      toast.error('Silme işlemi gerçekleştirilemedi.');
      return;
    }

    setDeleting(true);

    try {
      const res = await fetch(
        `/api/image/deleteimage/${imageToDelete._id}/${currentUser._id}`,
        {
          method: 'DELETE',
        }
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      await handleDeleteImageFirebase(imageToDelete.image);

      toast.success('Görsel başarıyla silindi.');

      setShowModal(false);
      setImageToDelete(null);

      dispatch(fetchImages());

    } catch (error) {
      toast.error('Görsel silinirken bir hata oluştu.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-8 text-[#102b3f] transition-colors duration-300 dark:bg-[#030620] dark:text-white sm:px-6 lg:px-8 lg:py-12">

      <div className="mx-auto max-w-7xl">

        {/* BAŞLIK */}
        <div className="mb-8 text-center sm:mb-10">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
            <FaImages />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            İçerik Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Galeri Yönetimi
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Web sitenizin galeri bölümünde yayınlanan görselleri buradan görüntüleyebilir ve yönetebilirsiniz.
          </p>

        </div>

        {/* GALERİ KARTI */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <div className="p-5 sm:p-8 lg:p-10">

            {/* GALERİ ÜST BİLGİ */}
            <div className="mb-7 flex flex-col gap-4 border-b border-slate-100 pb-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-xl font-bold text-[#102b3f] dark:text-white sm:text-2xl">
                  Yüklenen Görseller
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Galerinizde bulunan görselleri buradan yönetebilirsiniz.
                </p>
              </div>

              <div className="flex w-fit items-center gap-2 rounded-xl bg-teal-50 px-4 py-2.5 text-sm font-bold text-teal-700 dark:bg-teal-400/10 dark:text-teal-400">
                <FaRegImage />
                {images.length} Görsel
              </div>

            </div>

            {/* HATA DURUMU */}
            {error ? (

              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">
                <FaRegImage className="mx-auto mb-4 text-4xl text-red-400" />

                <h3 className="font-bold text-red-700 dark:text-red-400">
                  Görseller yüklenemedi
                </h3>

                <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                  {error}
                </p>

                <button
                  onClick={() => dispatch(fetchImages())}
                  className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Tekrar Dene
                </button>
              </div>

            ) : images.length === 0 ? (

              /* BOŞ GALERİ */
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-16 text-center dark:border-white/10 dark:bg-[#030620]/50">

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-teal-50 text-4xl text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                  <FaCloudUploadAlt />
                </div>

                <h3 className="text-lg font-bold text-[#102b3f] dark:text-white">
                  Henüz görsel bulunmuyor
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Galerinizde henüz paylaşılmış bir görsel bulunmuyor.
                </p>

              </div>

            ) : (

              /* GÖRSEL LİSTESİ */
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

                {images.map((image) => (

                  <div
                    key={image._id}
                    className="group relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#030620]"
                  >

                    <img
                      loading="lazy"
                      src={image.image}
                      alt="Galeri görseli"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* HOVER KATMANI */}
                    <div className="absolute inset-0 flex items-center justify-center bg-[#102b3f]/0 transition-all duration-300 group-hover:bg-[#102b3f]/60">

                      <button
                        type="button"
                        onClick={() => {
                          setImageToDelete(image);
                          setShowModal(true);
                        }}
                        aria-label="Görseli sil"
                        className="flex h-12 w-12 scale-90 items-center justify-center rounded-xl bg-white text-2xl text-red-600 opacity-0 shadow-lg transition-all duration-300 hover:bg-red-600 hover:text-white group-hover:scale-100 group-hover:opacity-100"
                      >
                        <MdDelete />
                      </button>

                    </div>

                    {/* MOBİL SİLME BUTONU */}
                    <button
                      type="button"
                      onClick={() => {
                        setImageToDelete(image);
                        setShowModal(true);
                      }}
                      aria-label="Görseli sil"
                      className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-lg text-red-600 shadow-md transition hover:bg-red-600 hover:text-white sm:hidden"
                    >
                      <MdDelete />
                    </button>

                  </div>

                ))}

              </div>

            )}

          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Silinen görseller web sitenizin galeri bölümünden kaldırılır.
        </p>

      </div>

      {/* SİLME ONAY MODALI */}
      {showModal && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => {
            if (!deleting) {
              setShowModal(false);
              setImageToDelete(null);
            }
          }}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#101a35]"
          >

            <div className="h-1.5 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500" />

            <button
              type="button"
              disabled={deleting}
              onClick={() => {
                setShowModal(false);
                setImageToDelete(null);
              }}
              className="absolute right-4 top-4 rounded-full text-2xl text-slate-400 transition hover:text-red-500 disabled:opacity-40"
            >
              <AiFillCloseCircle />
            </button>

            <div className="p-7 text-center sm:p-9">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-4xl text-red-500 dark:bg-red-500/10 dark:text-red-400">
                <HiOutlineExclamationCircle />
              </div>

              <h3 className="text-xl font-extrabold text-[#102b3f] dark:text-white">
                Görseli Silmek İstiyor musunuz?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Bu görseli galeriden silmek üzeresiniz. Bu işlem geri alınamaz.
              </p>

              {imageToDelete?.image && (
                <div className="mx-auto mt-5 h-28 w-28 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                  <img
                    src={imageToDelete.image}
                    alt="Silinecek görsel"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">

                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => {
                    setShowModal(false);
                    setImageToDelete(null);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:bg-[#030620] dark:text-slate-300 dark:hover:bg-white/5"
                >
                  Vazgeç
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDeleteImage}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:from-red-700 hover:to-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FaTrashAlt />

                  {deleting ? 'Siliniyor...' : 'Evet, Sil'}
                </button>

              </div>

            </div>
          </div>

        </div>

      )}

    </div>
  );
}

export default AdminGaleriComponent;