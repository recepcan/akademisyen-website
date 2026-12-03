import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { AiFillCloseCircle } from 'react-icons/ai';
import { toast } from 'react-toastify';
import Loading from '../../Components/Loading';
import { fetchServices } from '../../redux/servicesSlice';
import {
  FaBriefcase,
  FaEdit,
  FaTrashAlt,
  FaRegCalendarAlt,
  FaRegImage,
  FaPlus
} from 'react-icons/fa';

export default function AdminServicesComponent() {
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.user);
  const { data, loading, error } = useSelector((state) => state.services);

  const [showModal, setShowModal] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const services = data?.services || [];

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleDeleteService = async () => {
    if (!serviceToDelete || !currentUser?._id) {
      toast.error('Silme işlemi gerçekleştirilemedi.');
      return;
    }

    setDeleting(true);

    try {
      const res = await fetch(
        `/api/service/deleteservice/${serviceToDelete._id}/${currentUser._id}`,
        {
          method: 'DELETE',
        }
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      toast.success('Çalışma alanı başarıyla silindi.');

      setShowModal(false);
      setServiceToDelete(null);

      dispatch(fetchServices());

    } catch (error) {
      toast.error('Çalışma alanı silinirken bir hata oluştu.');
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
            <FaBriefcase />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            Panel Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Çalışma Alanları
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Sunduğunuz psikolojik danışmanlık ve rehberlik hizmetlerini buradan görüntüleyebilir ve yönetebilirsiniz.
          </p>

        </div>

        {/* ANA KART */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <div className="p-5 sm:p-8 lg:p-10">

            {/* LİSTE BAŞLIĞI */}
            <div className="mb-7 flex flex-col gap-4 border-b border-slate-100 pb-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-xl font-bold text-[#102b3f] dark:text-white sm:text-2xl">
                  Hizmet Listesi
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Eklediğiniz çalışma alanlarını buradan düzenleyebilirsiniz.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start rounded-xl bg-teal-50 px-4 py-2.5 text-sm font-bold text-teal-700 dark:bg-teal-400/10 dark:text-teal-400 sm:self-auto">
                <FaBriefcase />
                <span>{services.length} Çalışma Alanı</span>
              </div>

            </div>

            {/* HATA DURUMU */}
            {error ? (

              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">

                <h3 className="font-bold text-red-700 dark:text-red-400">
                  Çalışma alanları yüklenemedi.
                </h3>

                <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                  {error}
                </p>

                <button
                  onClick={() => dispatch(fetchServices())}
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

            ) : services.length === 0 ? (

              /* BOŞ DURUM */
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-16 text-center dark:border-white/10 dark:bg-[#030620]/50">

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-teal-50 text-4xl text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                  <FaBriefcase />
                </div>

                <h3 className="text-lg font-bold text-[#102b3f] dark:text-white">
                  Henüz Çalışma Alanı Eklenmemiş
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Eklediğiniz çalışma alanları burada görüntülenecektir.
                </p>

                <Link
                  to="/add-service"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <FaPlus />
                  Çalışma Alanı Ekle
                </Link>

              </div>

            ) : (

              /* ÇALIŞMA ALANLARI */
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                {services.map((service) => (

                  <div
                    key={service._id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl dark:border-white/10 dark:bg-[#030620]/50 dark:hover:border-teal-500/40"
                  >

                    {/* GÖRSEL */}
                    <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-[#101a35]">

                      {service.image ? (

                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                      ) : (

                        <div className="flex h-full items-center justify-center text-5xl text-slate-300 dark:text-slate-600">
                          <FaRegImage />
                        </div>

                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#102b3f]/50 via-transparent to-transparent opacity-70" />

                      <span className="absolute bottom-4 left-4 rounded-lg border border-white/20 bg-[#102b3f]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                        Çalışma Alanı
                      </span>

                    </div>

                    {/* İÇERİK */}
                    <div className="p-5">

                      <h3 className="line-clamp-2 min-h-14 text-lg font-bold leading-7 text-[#102b3f] transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                        {service.title}
                      </h3>

                      <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">
                        <FaRegCalendarAlt />
                        <span>
                          {service.createdAt
                            ? new Date(service.createdAt).toLocaleDateString('tr-TR')
                            : 'Tarih belirtilmemiş'}
                        </span>
                      </div>

                      {/* İŞLEMLER */}
                      <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4 dark:border-white/10">

                        <Link
                          to={`/update-service/${service._id}`}
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-50 px-3 py-3 text-sm font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white dark:bg-teal-400/10 dark:text-teal-400 dark:hover:bg-teal-600 dark:hover:text-white"
                        >
                          <FaEdit />
                          Düzenle
                        </Link>

                        <button
                          type="button"
                          onClick={() => {
                            setServiceToDelete(service);
                            setShowModal(true);
                          }}
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
                        >
                          <FaTrashAlt />
                          Sil
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Çalışma alanlarınızda yaptığınız değişiklikler web sitenizin ilgili bölümüne yansıtılır.
        </p>

      </div>

      {/* SİLME ONAY MODALI */}
      {showModal && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => {
            if (!deleting) {
              setShowModal(false);
              setServiceToDelete(null);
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
                setServiceToDelete(null);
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
                Çalışma Alanını Silmek İstiyor musunuz?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  {serviceToDelete?.title}
                </span>{' '}
                başlıklı çalışma alanını silmek üzeresiniz. Bu işlem geri alınamaz.
              </p>

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">

                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => {
                    setShowModal(false);
                    setServiceToDelete(null);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:bg-[#030620] dark:text-slate-300 dark:hover:bg-white/5"
                >
                  Vazgeç
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDeleteService}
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