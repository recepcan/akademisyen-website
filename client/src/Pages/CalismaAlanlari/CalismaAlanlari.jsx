import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchServices } from "../../redux/servicesSlice";
import Loading from "../../Components/Loading";
import { Link } from "react-router-dom";

function CalismaAlanlari() {
  const dispatch = useDispatch();

  const { data, loading, error } = useSelector(
    (state) => state.services
  );

  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  const services = data?.services || [];

  const activeService = useMemo(() => {
    return services[activeTab] || services[0] || null;
  }, [services, activeTab]);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-5 transition-colors duration-300 dark:bg-[#030620]">
        <div className="max-w-lg rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm dark:border-red-400/20 dark:bg-[#101a35]">
          <h2 className="text-xl font-bold text-[#102b3f] dark:text-white">
            Bir hata oluştu
          </h2>
          <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
            Çalışma alanları yüklenirken bir sorun oluştu. Lütfen daha sonra tekrar deneyin.
          </p>
        </div>
      </main>
    );
  }

  if (!services.length) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-5 transition-colors duration-300 dark:bg-[#030620]">
        <p className="text-slate-600 dark:text-slate-400">
          Henüz çalışma alanı eklenmemiş.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8f6] text-slate-800 transition-colors duration-300 dark:bg-[#030620] dark:text-slate-100">

      {/* SAYFA BAŞLIĞI */}
      <section className="relative overflow-hidden bg-[#102b3f] py-16 text-white md:py-20">

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
            Neler Yapıyorum?
          </span>

          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Çalışma Alanları
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Akademik hedeflerine ulaşırken ihtiyaçlarına uygun destek
            alanlarını keşfet. Her bireyin gelişim yolculuğuna özel bir yaklaşım.
          </p>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-teal-400" />

        </div>
      </section>

      {/* ÇALIŞMA ALANLARI */}
      <section className="mx-auto max-w-7xl px-5 py-14 transition-colors duration-300 md:py-20">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">

          {/* SOL MENÜ */}
          <aside className="min-w-0">

            <div className="mb-4">
              <span className="text-sm font-bold uppercase tracking-[0.15em] text-teal-700 dark:text-teal-400">
                Hizmetlerim
              </span>

              <h2 className="mt-2 text-2xl font-bold text-[#102b3f] dark:text-white">
                Çalışma Alanlarım
              </h2>
            </div>

            <div className="flex gap-3 overflow-x-auto rounded-2xl border border-slate-100 bg-white p-3 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#101a35] lg:flex-col lg:overflow-visible">

              {services.map((service, index) => (

                <button
                  key={service._id || index}
                  onClick={() => handleTabClick(index)}
                  className={`flex min-h-[65px] min-w-max flex-1 items-center gap-4 rounded-xl px-5 py-4 text-left transition duration-300 lg:w-full lg:flex-none ${
                    activeTab === index
                      ? "bg-[#102b3f] text-white shadow-md"
                      : "bg-white text-slate-600 hover:bg-[#eaf1ef] hover:text-[#102b3f] dark:bg-transparent dark:text-slate-300 dark:hover:bg-[#1a2948] dark:hover:text-white"
                  }`}
                >

                  <span
                    className={`text-sm font-bold ${
                      activeTab === index
                        ? "text-teal-300"
                        : "text-teal-600/50 dark:text-teal-400/60"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-sm font-semibold lg:text-base">
                    {service.title}
                  </span>

                  {activeTab === index && (
                    <span className="ml-auto hidden text-teal-300 lg:block">
                      →
                    </span>
                  )}

                </button>

              ))}

            </div>
          </aside>

          {/* SAĞ İÇERİK */}
          <div className="min-w-0">

            {activeService && (

              <article className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#101a35]">

                {/* GÖRSEL */}
                {activeService.image && (
                  <div className="relative h-[250px] overflow-hidden bg-[#eaf1ef] dark:bg-[#080f27] sm:h-[350px] lg:h-[420px]">

                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102b3f]/50 to-transparent" />

                    <div className="absolute bottom-6 left-6 right-6">

                      <span className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
                        Çalışma Alanı {String(activeTab + 1).padStart(2, "0")}
                      </span>

                      <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                        {activeService.title}
                      </h2>

                    </div>

                  </div>
                )}

                {/* AÇIKLAMA */}
                <div className="p-6 md:p-10 lg:p-12">

                  {!activeService.image && (
                    <div className="mb-6">
                      <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
                        Çalışma Alanı
                      </span>

                      <h2 className="mt-3 text-2xl font-bold text-[#102b3f] dark:text-white md:text-3xl">
                        {activeService.title}
                      </h2>
                    </div>
                  )}

                  <div
                    className="post-content leading-8 text-slate-600 dark:text-slate-300"
                    dangerouslySetInnerHTML={{
                      __html: activeService.content || "",
                    }}
                  />

                  <div className="mt-10 border-t border-slate-100 pt-7 dark:border-white/10">

                    <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">

                      <div>
                        <h3 className="font-bold text-[#102b3f] dark:text-white">
                          Daha fazla bilgi almak ister misin?
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                          Çalışma süreci hakkında detaylı bilgi için benimle iletişime geçebilirsin.
                        </p>
                      </div>

                      <Link
                        to="/iletisim"
                        className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#102b3f] px-6 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-teal-700"
                      >
                        İletişime Geç
                        <span>→</span>
                      </Link>

                    </div>

                  </div>

                </div>

              </article>

            )}

          </div>

        </div>
      </section>

    </main>
  );
}

export default CalismaAlanlari;