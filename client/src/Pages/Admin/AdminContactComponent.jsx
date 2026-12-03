import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FaEnvelope,
  FaEdit,
  FaInfoCircle
} from 'react-icons/fa';

function AdminContactComponent() {
  const [text, setText] = useState(null);
  const [loading, setLoading] = useState(true);

  const textId = '6b0b50fe7380ca19a3b71f19';

  useEffect(() => {
    const fetchText = async () => {
      try {
        const res = await fetch(`/api/text/getTexts?textId=${textId}`);
        const data = await res.json();

        if (!res.ok) {
          toast.error(data.message);
          return;
        }

        setText(data.texts[0]);
      } catch (error) {
        toast.error(error.message || 'Bir hata oluştu.');
      } finally {
        setLoading(false);
      }
    };

    fetchText();
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-8 text-[#102b3f] transition-colors duration-300 dark:bg-[#030620] dark:text-white sm:px-6 lg:px-8 lg:py-12">

      <div className="mx-auto max-w-5xl">

        {/* BAŞLIK */}
        <div className="mb-8 text-center sm:mb-10">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
            <FaEnvelope />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            İçerik Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            İletişim İçeriği
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Web sitenizin iletişim sayfasında yayınlanan içeriği buradan görüntüleyebilir ve düzenleyebilirsiniz.
          </p>

        </div>

        {/* İÇERİK KARTI */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          {loading ? (

            <div className="space-y-5 p-6 sm:p-10">
              <div className="h-7 w-1/2 animate-pulse rounded-lg bg-slate-200 dark:bg-white/10" />
              <div className="h-56 animate-pulse rounded-2xl bg-slate-100 dark:bg-[#030620]" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-white/10" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-slate-100 dark:bg-white/10" />
            </div>

          ) : text ? (

            <div className="p-5 sm:p-8 lg:p-10">

              {/* İÇERİK BAŞLIĞI */}
              <div className="mb-7 border-b border-slate-100 pb-6 dark:border-white/10">

                <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                  Yayındaki İçerik
                </span>

                <h2 className="mt-3 text-2xl font-bold text-[#102b3f] dark:text-white sm:text-3xl">
                  {text.title}
                </h2>

              </div>

              {/* GÖRSEL VE AÇIKLAMA */}
              <div className="flex flex-col gap-7">

                {text.image && (
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#030620]">
                    <img
                      loading="lazy"
                      src={text.image}
                      alt={text.title || 'İletişim görseli'}
                      className="max-h-[420px] w-full object-contain"
                    />
                  </div>
                )}

                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-[#030620]/50 sm:p-6">

                  <div className="mb-5 flex items-center gap-2">
                    <FaInfoCircle className="text-teal-600 dark:text-teal-400" />

                    <h3 className="text-sm font-bold text-[#102b3f] dark:text-white">
                      İçerik Açıklaması
                    </h3>
                  </div>

                  <div
                    className="post-content w-full break-words text-sm leading-8 tracking-wide text-slate-700 dark:text-slate-300 sm:text-base"
                    dangerouslySetInnerHTML={{
                      __html: text.content || ''
                    }}
                  />

                </div>

              </div>

              {/* DÜZENLE */}
              <div className="mt-8 border-t border-slate-100 pt-6 dark:border-white/10">

                <Link
                  to={`/update-text/${text._id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:from-teal-700 hover:to-cyan-700 sm:w-auto sm:min-w-48"
                >
                  <FaEdit />
                  İçeriği Düzenle
                </Link>

              </div>

            </div>

          ) : (

            <div className="p-8 text-center sm:p-12">

              <FaInfoCircle className="mx-auto mb-4 text-4xl text-slate-300 dark:text-slate-600" />

              <h3 className="text-lg font-bold text-[#102b3f] dark:text-white">
                İçerik Bulunamadı
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                İletişim içeriği yüklenemedi. Lütfen daha sonra tekrar deneyin.
              </p>

            </div>

          )}

        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Yaptığınız değişiklikler, web sitenizin iletişim bölümüne yansıtılır.
        </p>

      </div>
    </div>
  );
}

export default AdminContactComponent;