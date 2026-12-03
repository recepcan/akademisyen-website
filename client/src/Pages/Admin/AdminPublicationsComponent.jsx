import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPublications } from '../../redux/publicationSlice';
import { Link } from 'react-router-dom';
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { AiFillCloseCircle } from 'react-icons/ai';
import { toast } from 'react-toastify';
import Loading from '../../Components/Loading';
import {
  FaGraduationCap,
  FaEdit,
  FaTrashAlt,
  FaRegCalendarAlt,
  FaBookOpen,
  FaFileAlt,
  FaMicrophone
} from 'react-icons/fa';

function AdminPublicationsComponent() {
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.user);
  const { data, loading, error } = useSelector(
    (state) => state.publications
  );

  const [category, setCategory] = useState('makale');
  const [showModal, setShowModal] = useState(false);
  const [publicationToDelete, setPublicationToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const publications = data?.publications || [];

  useEffect(() => {
    dispatch(fetchPublications({ category }));
  }, [dispatch, category]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleDeletePublication = async () => {
    if (!publicationToDelete || !currentUser?._id) {
      toast.error('Silme işlemi gerçekleştirilemedi.');
      return;
    }

    setDeleting(true);

    try {
      const res = await fetch(
        `/api/publication/deletePublication/${publicationToDelete._id}/${currentUser._id}`,
        {
          method: 'DELETE',
        }
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      toast.success('Akademik yayın başarıyla silindi.');

      setShowModal(false);
      setPublicationToDelete(null);

      dispatch(fetchPublications({ category }));

    } catch (error) {
      toast.error('Yayın silinirken bir hata oluştu.');
    } finally {
      setDeleting(false);
    }
  };

  const categoryInfo = {
    makale: {
      label: 'Makaleler',
      icon: <FaFileAlt />
    },
    bildiri: {
      label: 'Bildiriler',
      icon: <FaMicrophone />
    },
    kitap: {
      label: 'Kitaplar',
      icon: <FaBookOpen />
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
            <FaGraduationCap />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            İçerik Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Akademik Yayınlar
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Akademik makalelerinizi, bildirilerinizi ve kitaplarınızı buradan görüntüleyebilir ve yönetebilirsiniz.
          </p>

        </div>

        {/* YAYIN KARTI */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <div className="p-5 sm:p-8 lg:p-10">

            {/* ÜST BİLGİ VE KATEGORİ */}
            <div className="mb-7 flex flex-col gap-5 border-b border-slate-100 pb-6 dark:border-white/10 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <h2 className="text-xl font-bold text-[#102b3f] dark:text-white sm:text-2xl">
                  Yayın Listesi
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Görüntülemek istediğiniz yayın kategorisini seçin.
                </p>
              </div>

              <div className="w-full lg:w-64">

                <label
                  htmlFor="publication-category"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Yayın Kategorisi
                </label>

                <div className="relative">

                  <select
                    id="publication-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold text-[#102b3f] outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white"
                  >
                    <option value="makale">Makaleler</option>
                    <option value="bildiri">Bildiriler</option>
                    <option value="kitap">Kitaplar</option>
                  </select>

                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    {categoryInfo[category]?.icon}
                  </span>

                </div>

              </div>

            </div>

            {/* HATA DURUMU */}
            {error ? (

              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">

                <FaGraduationCap className="mx-auto mb-4 text-4xl text-red-400" />

                <h3 className="font-bold text-red-700 dark:text-red-400">
                  Yayınlar yüklenemedi
                </h3>

                <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                  {error}
                </p>

                <button
                  onClick={() => dispatch(fetchPublications({ category }))}
                  className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Tekrar Dene
                </button>

              </div>

            ) : !currentUser?.isAdmin ? (

              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">
                <h3 className="font-bold text-red-700 dark:text-red-400">
                  Bu alanı görüntüleme yetkiniz bulunmuyor.
                </h3>
              </div>

            ) : publications.length === 0 ? (

              /* BOŞ DURUM */
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-16 text-center dark:border-white/10 dark:bg-[#030620]/50">

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-teal-50 text-4xl text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                  {categoryInfo[category]?.icon}
                </div>

                <h3 className="text-lg font-bold text-[#102b3f] dark:text-white">
                  {categoryInfo[category]?.label} Bulunamadı
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Bu kategoride henüz yayınlanmış bir içerik bulunmuyor.
                </p>

              </div>

            ) : (

              /* YAYIN LİSTESİ */
              <div className="space-y-4">

                {publications.map((pub) => (

                  <div
                    key={pub._id}
                    className="group flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-teal-300 hover:shadow-lg dark:border-white/10 dark:bg-[#030620]/50 dark:hover:border-teal-500/40 sm:p-5 lg:flex-row lg:items-center"
                  >

                    {/* YAYIN İÇERİĞİ */}
                    <div className="min-w-0 flex-1">

                      <div className="mb-3 flex items-center gap-2">

                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-sm text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
                          {categoryInfo[category]?.icon}
                        </span>

                        <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                          {categoryInfo[category]?.label}
                        </span>

                      </div>

                      <Link
                        to={`/publication/${pub.slug}`}
                        className="block max-h-32 overflow-hidden text-sm leading-7 text-slate-700 transition-colors hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
                      >
                        <div
                          className="post-content"
                          dangerouslySetInnerHTML={{
                            __html: pub.content || ''
                          }}
                        />
                      </Link>

                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">

                        <FaRegCalendarAlt />

                        {pub.tarih
                          ? new Date(pub.tarih).toLocaleDateString('tr-TR')
                          : 'Tarih belirtilmemiş'}

                      </div>

                    </div>

                    {/* KATEGORİ */}
                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10 lg:w-36 lg:flex-col lg:justify-center lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">

                      <span className="text-xs font-semibold text-slate-400 lg:hidden">
                        Kategori
                      </span>

                      <span className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-bold capitalize text-slate-600 dark:bg-white/5 dark:text-slate-300">
                        {pub.category}
                      </span>

                    </div>

                    {/* İŞLEMLER */}
                    <div className="flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-white/10 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">

                      <Link
                        to={`/update-publication/${pub._id}`}
                        title="Yayını düzenle"
                        className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-teal-50 px-4 text-sm font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white dark:bg-teal-400/10 dark:text-teal-400 dark:hover:bg-teal-600 dark:hover:text-white lg:flex-none"
                      >
                        <FaEdit />
                        <span>Düzenle</span>
                      </Link>

                      <button
                        type="button"
                        title="Yayını sil"
                        onClick={() => {
                          setPublicationToDelete(pub);
                          setShowModal(true);
                        }}
                        className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white lg:flex-none"
                      >
                        <FaTrashAlt />
                        <span>Sil</span>
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Akademik yayınlarınızda yaptığınız değişiklikler web sitenizin ilgili bölümüne yansıtılır.
        </p>

      </div>

      {/* SİLME ONAY MODALI */}
      {showModal && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => {
            if (!deleting) {
              setShowModal(false);
              setPublicationToDelete(null);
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
                setPublicationToDelete(null);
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
                Akademik Yayını Silmek İstiyor musunuz?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Bu yayını silmek üzeresiniz. Bu işlem geri alınamaz.
              </p>

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">

                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => {
                    setShowModal(false);
                    setPublicationToDelete(null);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:bg-[#030620] dark:text-slate-300 dark:hover:bg-white/5"
                >
                  Vazgeç
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDeletePublication}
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

export default AdminPublicationsComponent;