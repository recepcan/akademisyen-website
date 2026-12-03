import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTexts } from '../../redux/textsSlice';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import Loading from '../../Components/Loading';
import {
  FaFileAlt,
  FaEdit,
  FaRegImage,
  FaHashtag
} from 'react-icons/fa';

function AdminTextsComponent() {
  const dispatch = useDispatch();

  const { data, loading, error } = useSelector((state) => state.texts);
  const { currentUser } = useSelector((state) => state.user);

  const texts = data?.texts || [];

  useEffect(() => {
    dispatch(fetchTexts());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-8 text-[#102b3f] transition-colors duration-300 dark:bg-[#030620] dark:text-white sm:px-6 lg:px-8 lg:py-12">

      <div className="mx-auto max-w-7xl">

        {/* BAŞLIK */}
        <div className="mb-8 text-center sm:mb-10">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
            <FaFileAlt />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            İçerik Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Metin İçerikleri
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Web sitenizde kullanılan metinleri buradan görüntüleyebilir ve içeriklerini güncelleyebilirsiniz.
          </p>

        </div>

        {/* ANA KART */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <div className="p-5 sm:p-8 lg:p-10">

            {/* LİSTE BAŞLIĞI */}
            <div className="mb-7 flex flex-col gap-3 border-b border-slate-100 pb-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-xl font-bold text-[#102b3f] dark:text-white sm:text-2xl">
                  Kayıtlı Metinler
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  İçerik bilgilerini inceleyebilir ve düzenleyebilirsiniz.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start rounded-xl bg-teal-50 px-4 py-2.5 text-sm font-bold text-teal-700 dark:bg-teal-400/10 dark:text-teal-400 sm:self-auto">
                <FaFileAlt />
                <span>{texts.length} İçerik</span>
              </div>

            </div>

            {/* HATA DURUMU */}
            {error ? (

              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">

                <h3 className="font-bold text-red-700 dark:text-red-400">
                  İçerikler yüklenemedi.
                </h3>

                <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                  {error}
                </p>

                <button
                  onClick={() => dispatch(fetchTexts())}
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

            ) : texts.length === 0 ? (

              /* BOŞ DURUM */
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-16 text-center dark:border-white/10 dark:bg-[#030620]/50">

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-teal-50 text-4xl text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                  <FaFileAlt />
                </div>

                <h3 className="text-lg font-bold text-[#102b3f] dark:text-white">
                  Henüz Metin Bulunmuyor
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Web sitenizde kullanılan metin içerikleri burada görüntülenecektir.
                </p>

              </div>

            ) : (

              /* METİN KARTLARI */
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                {texts.map((text) => (

                  <div
                    key={text._id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-teal-300 hover:shadow-lg dark:border-white/10 dark:bg-[#030620]/50 dark:hover:border-teal-500/40"
                  >

                    <div className="p-5 sm:p-6">

                      {/* ÜST BİLGİ */}
                      <div className="mb-5 flex items-start justify-between gap-3">

                        <div className="flex min-w-0 items-center gap-3">

                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-lg text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
                            <FaFileAlt />
                          </div>

                          <div className="min-w-0">
                            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                              Metin İçeriği
                            </span>

                            <h3 className="mt-1 truncate text-lg font-bold text-[#102b3f] dark:text-white">
                              {text.title || 'Başlıksız İçerik'}
                            </h3>
                          </div>

                        </div>

                        <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-bold text-slate-500 dark:bg-white/5 dark:text-slate-400">
                          İçerik
                        </span>

                      </div>

                      {/* METİN ID */}
                      <div className="mb-5 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-[#101a35]">

                        <FaHashtag className="shrink-0 text-xs text-teal-500" />

                        <span className="text-xs font-semibold text-slate-400">
                          Metin ID:
                        </span>

                        <span className="min-w-0 break-all font-mono text-xs text-slate-600 dark:text-slate-300">
                          {text._id}
                        </span>

                      </div>

                      {/* İÇERİK */}
                      <div className="mb-5">

                        <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                          İçerik Açıklaması
                        </span>

                        <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#101a35]">

                          <p className="line-clamp-4 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-300">
                            {text.content || 'Bu içerik için henüz bir açıklama eklenmemiş.'}
                          </p>

                        </div>

                      </div>

                      {/* GÖRSEL */}
                      {text.image && (

                        <div className="mb-5">

                          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                            İçerik Görseli
                          </span>

                          <div className="relative h-44 overflow-hidden rounded-xl bg-slate-100 dark:bg-[#101a35] sm:h-52">

                            <img
                              src={text.image}
                              alt={text.title || 'İçerik görseli'}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                          </div>

                        </div>

                      )}

                      {/* GÖRSEL YOK */}
                      {!text.image && (

                        <div className="mb-5 flex items-center gap-3 rounded-xl border border-dashed border-slate-200 p-4 dark:border-white/10">

                          <FaRegImage className="text-xl text-slate-300 dark:text-slate-600" />

                          <span className="text-xs text-slate-400 dark:text-slate-500">
                            Bu içerikte görsel bulunmuyor.
                          </span>

                        </div>

                      )}

                      {/* DÜZENLE */}
                      <div className="border-t border-slate-100 pt-4 dark:border-white/10">

                        <Link
                          to={`/update-text/${text._id}`}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                        >
                          <FaEdit />
                          İçeriği Düzenle
                        </Link>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Metin içeriklerinde yaptığınız değişiklikler web sitenizin ilgili alanlarına yansıtılır.
        </p>

      </div>

    </div>
  );
}

export default AdminTextsComponent;