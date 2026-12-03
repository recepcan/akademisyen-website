import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchImages } from '../../redux/galeriSlice';
import Loading from '../../Components/Loading';
import ImageSlider from '../../Components/ImageSlider';

function Galeri() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.images);

  useEffect(() => {
    dispatch(fetchImages());
  }, [dispatch]);

  if (loading) {
    return <Loading />;
  }

  const images = data?.images || [];

  return (
    <main className="min-h-screen w-full bg-[#f7f8f6] text-slate-800 transition-colors duration-300 dark:bg-[#030620] dark:text-slate-100">

      {/* SAYFA BAŞLIĞI */}
      <section className="relative overflow-hidden bg-[#102b3f] px-5 py-20 text-white">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">
          <span className="mb-4 inline-block rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-medium text-teal-200">
            Anılardan kareler
          </span>

          <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Galeri
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-7 text-gray-300 sm:text-lg">
            Çalışmalarımızdan, etkinliklerimizden ve gelişim yolculuğumuzdan
            farklı anları keşfedebilirsiniz.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-teal-400" />
        </div>
      </section>

      {/* GALERİ İÇERİĞİ */}
      <section className="mx-auto w-full max-w-7xl px-5 py-14 transition-colors duration-300 sm:px-8">

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
            Görseller yüklenirken bir hata oluştu: {error}
          </div>
        ) : images.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-14 text-center shadow-sm dark:border-white/10 dark:bg-[#101a35]">
            <h2 className="text-xl font-semibold text-[#102b3f] dark:text-white">
              Henüz galeri görseli bulunmuyor.
            </h2>

            <p className="mt-2 text-gray-500 dark:text-slate-400">
              Yeni görseller eklendiğinde burada görüntülenecektir.
            </p>
          </div>
        ) : (
          <>
            {/* ÖNE ÇIKAN GÖRSELLER */}
            <div className="mb-16">
              <div className="mb-7">
                <span className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  Görsel arşivimiz
                </span>

                <h2 className="mt-2 text-2xl font-bold text-[#102b3f] dark:text-white sm:text-3xl">
                  Öne Çıkan Kareler
                </h2>

                <p className="mt-3 leading-7 text-gray-600 dark:text-slate-400">
                  Galerimizdeki görselleri kaydırarak inceleyebilirsiniz.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-sm dark:border-white/10 dark:bg-[#101a35] sm:p-4">
                <ImageSlider images={images} />
              </div>
            </div>

            {/* TÜM GÖRSELLER */}
            <div>
              <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    Fotoğraf koleksiyonu
                  </span>

                  <h2 className="mt-2 text-2xl font-bold text-[#102b3f] dark:text-white sm:text-3xl">
                    Tüm Görseller
                  </h2>
                </div>

                <span className="rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                  {images.length} Görsel
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {images.map((image, index) => (
                  <div
                    key={image._id || index}
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#101a35] dark:shadow-black/20"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-[#080f27]">
                      <img
                        loading="lazy"
                        src={image.image}
                        alt={`Galeri görseli ${index + 1}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102b3f]/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

      </section>
    </main>
  );
}

export default Galeri;