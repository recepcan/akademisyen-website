import React from "react";
import GetPublications from "../../Components/GetPublications";

function Akademik() {
  const categories = [
    {
      number: "01",
      title: "Bilimsel Yayın ve Makaleler",
      subtitle: "Akademik çalışmalar ve araştırmalar",
      category: "makale",
    },
    {
      number: "02",
      title: "Kongre ve Sempozyum Bildirileri",
      subtitle: "Bilimsel toplantılarda sunulan çalışmalar",
      category: "bildiri",
    },
    {
      number: "03",
      title: "Kitap ve Kitap Bölümleri",
      subtitle: "Kitap çalışmaları ve akademik katkılar",
      category: "kitap",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f8f6] text-slate-800 transition-colors duration-300 dark:bg-[#030620] dark:text-slate-100">

      {/* SAYFA BAŞLIĞI */}
      <section className="relative overflow-hidden bg-[#102b3f] py-16 text-white md:py-20">

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
            Akademik Çalışmalar
          </span>

          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Yayınlar ve Çalışmalar
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Bilimsel yayınlar, kongre bildirileri ve kitap çalışmalarına
            buradan ulaşabilirsiniz.
          </p>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-teal-400" />

        </div>
      </section>

      {/* YAYIN KATEGORİLERİ */}
      <section className="mx-auto max-w-7xl px-5 py-16 transition-colors duration-300 md:py-24">

        <div className="mb-12 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
            Çalışma Alanları
          </span>

          <h2 className="mt-3 text-2xl font-bold text-[#102b3f] dark:text-white md:text-3xl">
            Akademik Yayınlar
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
            Farklı kategorilerdeki akademik çalışmalarımı inceleyebilirsiniz.
          </p>

        </div>

        <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-2 xl:grid-cols-3">

          {categories.map((item) => (

            <div
              key={item.category}
              className="flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#101a35] dark:hover:border-teal-400/30 dark:hover:shadow-black/20"
            >

              {/* KART BAŞLIĞI */}
              <div className="border-b border-slate-100 bg-[#eaf1ef] p-7 transition-colors duration-300 dark:border-white/10 dark:bg-[#080f27]">

                <span className="text-4xl font-bold text-teal-600/30 dark:text-teal-400/40">
                  {item.number}
                </span>

                <h3 className="mt-4 text-xl font-bold leading-snug text-[#102b3f] dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {item.subtitle}
                </p>

                <div className="mt-5 h-1 w-12 rounded-full bg-teal-500" />

              </div>

              {/* YAYINLAR */}
              <div className="min-w-0 flex-1 p-6">

                <GetPublications category={item.category} />

              </div>

            </div>

          ))}

        </div>
      </section>

    </main>
  );
}

export default Akademik;