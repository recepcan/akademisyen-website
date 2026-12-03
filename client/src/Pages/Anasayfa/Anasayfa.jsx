import React, { useEffect, useState } from "react";
import GetPosts from "../../Components/GetPosts";
import ProfilCard from "./ProfilCard";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function Anasayfa() {
  const [text, setText] = useState(null);

  const textId = "6b0b532f7380ca19a3b71f1a";

  useEffect(() => {
    const controller = new AbortController();

    const fetchText = async () => {
      try {
        const res = await fetch(
          `/api/text/getTexts?textId=${textId}`,
          { signal: controller.signal }
        );

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.message || "İçerik yüklenemedi.");
          return;
        }

        setText(data.texts?.[0] || null);
      } catch (error) {
        if (error.name !== "AbortError") {
          toast.error("Sayfa içeriği yüklenirken bir hata oluştu.");
        }
      }
    };

    fetchText();

    return () => controller.abort();
  }, []);

  const supportAreas = [
    {
      number: "01",
      title: "Eğitim Koçluğu",
      description:
        "Hedef belirleme, kişiye özel çalışma programı oluşturma, zaman yönetimi ve düzenli gelişim takibi.",
    },
    {
      number: "02",
      title: "Psikolojik Danışmanlık",
      description:
        "Sınav kaygısı, stres yönetimi, motivasyon ve kişisel gelişim süreçlerinde psikolojik destek.",
    },
    {
      number: "03",
      title: "Rehberlik",
      description:
        "Akademik gelişim, mesleki yönelim, kariyer planlama ve eğitim sürecine yönelik rehberlik.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f8f6] text-slate-800 transition-colors duration-300 dark:bg-[#030620] dark:text-slate-100">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#102b3f] text-white">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24 lg:py-28">

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">

            {/* SOL ALAN */}
            <div className="space-y-7">

              <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm text-teal-200">
                <span className="h-2 w-2 rounded-full bg-teal-300" />
                Eğitim ve kişisel gelişim yolculuğunuzda yanınızdayım
              </span>

              <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Hedeflerine
                <span className="block text-teal-300">
                  emin adımlarla
                </span>
                ilerle.
              </h1>

              <p className="max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Sınav hazırlık sürecini daha planlı, verimli ve sürdürülebilir
                hâle getir. Akademik hedeflerine ulaşırken kendini de keşfet.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">

                <Link
                  to="/hakkinda"
                  className="rounded-xl bg-teal-400 px-7 py-4 font-semibold text-[#102b3f] transition duration-300 hover:-translate-y-1 hover:bg-teal-300"
                >
                  Beni Tanıyın
                </Link>

                <Link
                  to="/iletisim"
                  className="rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition duration-300 hover:bg-white/10"
                >
                  İletişime Geçin
                </Link>

              </div>

              {/* SINAV VE UZMANLIK ALANLARI */}
              <div className="flex flex-wrap gap-8 border-t border-white/10 pt-7">

                <div>
                  <p className="text-2xl font-bold text-teal-300">YKS</p>
                  <p className="text-sm text-slate-400">
                    Üniversite sınavı
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-teal-300">LGS</p>
                  <p className="text-sm text-slate-400">
                    Liselere geçiş
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-teal-300">PDR</p>
                  <p className="text-sm text-slate-400">
                    Psikolojik danışmanlık
                  </p>
                </div>

              </div>
            </div>

            {/* SAĞ ALAN - PROFİL */}
            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-teal-300/10 blur-3xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
                <ProfilCard />
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* TANITIM */}
      {text && (
        <section className="mx-auto max-w-7xl px-5 py-20 transition-colors duration-300 md:py-28">

          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#101a35] lg:grid-cols-2">

            <div className="relative min-h-[300px] lg:min-h-[500px]">

              {text.image && (
                <img
                  src={text.image}
                  alt="Eğitim ve danışmanlık"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#102b3f]/50 to-transparent" />

            </div>

            <div className="flex flex-col justify-center p-7 md:p-12 lg:p-16">

              <span className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                Hakkımda
              </span>

              <div
                className="post-content space-y-4 leading-8 text-slate-600 dark:text-slate-300"
                dangerouslySetInnerHTML={{
                  __html: text.content || "",
                }}
              />

              <Link
                to="/hakkinda"
                className="mt-8 inline-flex w-fit items-center gap-3 rounded-xl bg-[#102b3f] px-7 py-4 font-semibold text-white transition duration-300 hover:bg-teal-700"
              >
                Daha Fazlasını Keşfet
                <span>→</span>
              </Link>

            </div>

          </div>
        </section>
      )}

      {/* ÇALIŞMA ALANLARI */}
      <section className="bg-[#eaf1ef] py-20 transition-colors duration-300 dark:bg-[#080f27] md:py-24">

        <div className="mx-auto max-w-7xl px-5">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
              Destek Alanları
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#102b3f] dark:text-white md:text-4xl">
              Hedeflerine ulaşırken
              <span className="text-teal-700 dark:text-teal-400"> yanındayım.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-400">
              Akademik gelişimden kişisel gelişime kadar ihtiyaçlarına yönelik
              planlı ve bireysel bir yaklaşım.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {supportAreas.map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-white bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/10 dark:bg-[#101a35] dark:hover:border-teal-400/30 dark:hover:shadow-black/20"
              >

                <span className="text-4xl font-bold text-teal-600/30 dark:text-teal-400/40">
                  {item.number}
                </span>

                <h3 className="mt-6 text-xl font-bold text-[#102b3f] dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-teal-500 transition-all duration-300 group-hover:w-24" />

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="mx-auto max-w-7xl px-5 py-20 transition-colors duration-300 md:py-28">

        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

          <div>

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
              Blog
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#102b3f] dark:text-white md:text-4xl">
              Öğren, geliş, keşfet.
            </h2>

            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Eğitim ve kişisel gelişim üzerine faydalı içerikler.
            </p>

          </div>

          <Link
            to="/blog"
            className="inline-flex w-fit items-center gap-2 font-semibold text-teal-700 transition hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-300"
          >
            Tüm yazıları gör
            <span>→</span>
          </Link>

        </div>

        <GetPosts limit={3} />

      </section>

      {/* İLETİŞİM ÇAĞRISI */}
      <section className="px-5 pb-20 md:pb-28">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#102b3f] px-7 py-14 text-center md:px-16 md:py-20">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="relative">

            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Değişim, doğru bir adımla başlar.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Hedeflerini belirlemek ve sana uygun bir çalışma süreci
              oluşturmak için iletişime geçebilirsin.
            </p>

            <Link
              to="/iletisim"
              className="mt-8 inline-flex rounded-xl bg-teal-400 px-8 py-4 font-bold text-[#102b3f] transition duration-300 hover:-translate-y-1 hover:bg-teal-300"
            >
              Benimle İletişime Geç
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Anasayfa;