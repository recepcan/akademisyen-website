import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FaHome,
  FaEdit,
  FaInfoCircle
} from 'react-icons/fa';

const textIds = [
  '6b0b532f7380ca19a3b71f1a',
  '6b0b53ca7380ca19a3b71f1b'
];

function AdminHomeComponent() {
  const [texts, setTexts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTexts = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `/api/text/getTexts?textIds=${textIds.join(',')}`
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'İçerikler yüklenemedi.');
        }

        setTexts(data.texts || []);
      } catch (error) {
        setError(error.message);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTexts();
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-8 text-[#102b3f] transition-colors duration-300 dark:bg-[#030620] dark:text-white sm:px-6 lg:px-8 lg:py-12">

      <div className="mx-auto max-w-5xl">

        {/* BAŞLIK */}
        <div className="mb-8 text-center sm:mb-10">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
            <FaHome />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            İçerik Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Ana Sayfa Yönetimi
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Web sitenizin ana sayfasında yayınlanan içerikleri buradan görüntüleyebilir ve düzenleyebilirsiniz.
          </p>

        </div>

        {/* İÇERİK KARTI */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <div className="p-5 sm:p-8 lg:p-10">

            <div className="mb-7 border-b border-slate-100 pb-6 dark:border-white/10">
              <h2 className="text-xl font-bold text-[#102b3f] dark:text-white sm:text-2xl">
                Ana Sayfa İçerikleri
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Ana sayfada ziyaretçilere gösterilen metinleri yönetin.
              </p>
            </div>

            {/* YÜKLENİYOR */}
            {loading ? (

              <div className="space-y-5">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse rounded-2xl border border-slate-200 p-6 dark:border-white/10"
                  >
                    <div className="mb-5 h-6 w-1/2 rounded-lg bg-slate-200 dark:bg-white/10" />
                    <div className="mb-3 h-4 w-full rounded bg-slate-100 dark:bg-white/10" />
                    <div className="mb-3 h-4 w-4/5 rounded bg-slate-100 dark:bg-white/10" />
                    <div className="h-4 w-3/5 rounded bg-slate-100 dark:bg-white/10" />
                  </div>
                ))}
              </div>

            ) : error ? (

              /* HATA */
              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">
                <FaInfoCircle className="mx-auto mb-4 text-4xl text-red-400" />

                <h3 className="font-bold text-red-700 dark:text-red-400">
                  İçerikler yüklenemedi
                </h3>

                <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                  {error}
                </p>
              </div>

            ) : texts.length === 0 ? (

              /* BOŞ DURUM */
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-16 text-center dark:border-white/10 dark:bg-[#030620]/50">
                <FaInfoCircle className="mx-auto mb-4 text-4xl text-slate-300 dark:text-slate-600" />

                <h3 className="text-lg font-bold text-[#102b3f] dark:text-white">
                  İçerik Bulunamadı
                </h3>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Ana sayfada görüntülenecek herhangi bir içerik bulunamadı.
                </p>
              </div>

            ) : (

              /* İÇERİKLER */
              <div className="space-y-6">

                {texts.map((item, index) => (

                  <div
                    key={item._id || index}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:shadow-lg dark:border-white/10 dark:bg-[#030620]/50"
                  >

                    <div className="border-b border-slate-100 bg-slate-50/80 px-5 py-5 dark:border-white/10 dark:bg-white/[0.03] sm:px-7">

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-center gap-3">

                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-lg text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
                            <FaHome />
                          </div>

                          <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                              Ana Sayfa Bölümü {index + 1}
                            </span>

                            <h3 className="mt-1 text-lg font-bold text-[#102b3f] dark:text-white sm:text-xl">
                              {item.title}
                            </h3>
                          </div>

                        </div>

                      </div>

                    </div>

                    <div className="p-5 sm:p-7">

                      <div
                        className="post-content w-full break-words text-sm leading-8 tracking-wide text-slate-700 dark:text-slate-300 sm:text-base"
                        dangerouslySetInnerHTML={{
                          __html: item.content || ''
                        }}
                      />

                      <div className="mt-6 border-t border-slate-100 pt-5 dark:border-white/10">

                        <Link
                          to={`/update-text/${item._id}`}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:from-teal-700 hover:to-cyan-700 sm:w-auto sm:min-w-48"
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
          Ana sayfa içeriklerinde yaptığınız değişiklikler web sitenize yansıtılır.
        </p>

      </div>
    </div>
  );
}

export default AdminHomeComponent;