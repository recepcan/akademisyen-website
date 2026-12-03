import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { fetchTextById } from "../../redux/textsSlice";
import Loading from "../../Components/Loading";

function Hakkinda() {
  const { textByIdError, textByIdLoading, textById } = useSelector(
    (state) => state.texts
  );

  const dispatch = useDispatch();

  const textId = "6b09f584e44e97c9431148b6";

  useEffect(() => {
    if (textId) {
      dispatch(fetchTextById(textId));
    }
  }, [dispatch, textId]);

  if (textByIdLoading) return <Loading />;

  if (textByIdError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-5 text-center text-red-600 transition-colors duration-300 dark:bg-[#030620] dark:text-red-400">
        İçerik yüklenirken bir hata oluştu: {textByIdError}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8f6] text-slate-800 transition-colors duration-300 dark:bg-[#030620] dark:text-slate-100">

      {/* ÜST BAŞLIK */}
      <section className="relative overflow-hidden bg-[#102b3f] py-16 text-white md:py-20">

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
            Beni Tanıyın
          </span>

          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Hakkımda
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Eğitim ve kişisel gelişim yolculuğunuzda size eşlik etmek,
            hedeflerinize ulaşmanız için birlikte ilerlemek istiyorum.
          </p>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-teal-400" />

        </div>
      </section>

      {/* HAKKIMDA İÇERİĞİ */}
      <section className="mx-auto max-w-7xl px-5 py-14 transition-colors duration-300 md:py-20">

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">

          {/* SOL PROFİL ALANI */}
          <div className="lg:sticky lg:top-24">

            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#101a35]">

              <div className="relative overflow-hidden rounded-2xl bg-[#eaf1ef] dark:bg-[#080f27]">

                {textById?.image ? (
                  <img
                    src={textById.image}
                    alt="Psikolojik danışman"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center text-slate-500 dark:text-slate-400">
                    Görsel bulunamadı
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102b3f]/90 to-transparent p-6 pt-16">

                  <span className="text-sm font-semibold uppercase tracking-wider text-teal-300">
                    Psikolojik Danışman
                  </span>

                  <h2 className="mt-2 text-xl font-bold text-white">
                    Eğitim ve Gelişim Yolculuğu
                  </h2>

                </div>

              </div>

              <div className="p-3 pt-5">

                <p className="text-center text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Her bireyin öğrenme ve gelişim yolculuğu kendine özgüdür.
                  Bu yolculukta doğru hedefler ve sürdürülebilir adımlar
                  önemlidir.
                </p>

                <Link
                  to="/iletisim"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#102b3f] px-6 py-4 font-semibold text-white transition duration-300 hover:bg-teal-700"
                >
                  İletişime Geç
                  <span>→</span>
                </Link>

              </div>
            </div>

          </div>

          {/* SAĞ METİN ALANI */}
          <div className="min-w-0">

            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#101a35] md:p-10 lg:p-12">

              <div className="mb-8">

                <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
                  Kişisel Tanıtım
                </span>

                <h2 className="mt-3 text-2xl font-bold text-[#102b3f] dark:text-white md:text-3xl">
                  Eğitim ve gelişim yolculuğum
                </h2>

                <div className="mt-5 h-1 w-16 rounded-full bg-teal-500" />

              </div>

              {textById?.content ? (
                <div
                  className="post-content min-w-0 leading-8 text-slate-600 dark:text-slate-300"
                  dangerouslySetInnerHTML={{
                    __html: textById.content,
                  }}
                />
              ) : (
                <p className="text-slate-500 dark:text-slate-400">
                  Hakkımda içeriği henüz eklenmemiş.
                </p>
              )}

            </div>

            {/* ALT MESAJ */}
            <div className="mt-7 rounded-2xl border border-teal-200/60 bg-[#eaf1ef] p-6 text-center transition-colors duration-300 dark:border-teal-400/20 dark:bg-[#101a35] md:p-8">

              <p className="text-lg font-semibold text-[#102b3f] dark:text-white">
                Başarıya giden yolda
                <span className="text-teal-700 dark:text-teal-400"> birlikte ilerleyelim.</span>
              </p>

              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                Hedeflerini belirle, kendine güven ve ilk adımını at.
              </p>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Hakkinda;