import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTextById } from "../../redux/textsSlice";
import Loading from "../../Components/Loading";

function Hakkinda() {
  const { textByIdError, textByIdLoading, textById } = useSelector(
    (state) => state.texts
  );

  const dispatch = useDispatch();

  const textId = "6b09f584e44e97c9431148b6";

  useEffect(() => {
    dispatch(fetchTextById(textId));
  }, [dispatch]);

  if (textByIdLoading) return <Loading />;

  if (textByIdError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F8F5] px-5 text-center text-red-600 transition-colors duration-300 dark:bg-[#101C2B] dark:text-red-400">
        İçerik yüklenirken bir hata oluştu: {textByIdError}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F8F5] text-[#344054] transition-colors duration-300 dark:bg-[#101C2B] dark:text-[#CBD5E1]">

      {/* ÜST BAŞLIK */}
      <section className="relative overflow-hidden bg-[#17324D] py-16 text-white md:py-20">

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8FAF9D]/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#246B75]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#8FAF9D]">
            Beni Tanıyın
          </span>

          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Hakkımda
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Eğitim yolculuğunuzda hedeflerinizi belirlemek, potansiyelinizi
            keşfetmek ve daha planlı ilerlemek için birlikte çalışalım.
          </p>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#8FAF9D]" />

        </div>
      </section>

      {/* HAKKIMDA İÇERİĞİ */}
      <section className="mx-auto max-w-7xl px-5 py-14 transition-colors duration-300 md:py-20">

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">

          {/* SOL PROFİL ALANI */}
          <div className="lg:sticky lg:top-24">

            <div className="overflow-hidden rounded-3xl border border-[#EDEAE1] bg-white p-5 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#1B2B3D]">

              {/* PROFİL GÖRSELİ */}
              <div className="relative flex justify-center overflow-hidden rounded-2xl bg-[#F7F8F5] py-7 dark:bg-[#101C2B]">

                <div className="absolute h-64 w-64 rounded-full bg-[#8FAF9D]/20 blur-3xl" />

                <div className="relative h-[330px] w-[250px] overflow-hidden rounded-[48%] border-[6px] border-white shadow-lg dark:border-[#1B2B3D] sm:h-[370px] sm:w-[280px]">

                  {textById?.image ? (
                    <img
                      src={textById.image}
                      alt="Eğitim koçluğu profil fotoğrafı"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center px-5 text-center text-sm text-slate-500 dark:text-slate-400">
                      Görsel bulunamadı
                    </div>
                  )}

                </div>

              </div>

              {/* PROFİL BİLGİSİ */}
              <div className="px-3 pb-3 pt-6 text-center">

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#246B75] dark:text-[#65B8B0]">
                  Eğitim Koçluğu
                </span>

                <h2 className="mt-3 text-xl font-bold leading-snug text-[#17324D] dark:text-white">
                  Eğitim ve Gelişim Yolculuğu
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#344054] dark:text-[#CBD5E1]">
                  Her bireyin öğrenme ve gelişim yolculuğu kendine özgüdür.
                  Bu yolculukta doğru hedefler ve sürdürülebilir adımlar
                  önemlidir.
                </p>

              </div>
            </div>
          </div>

          {/* SAĞ METİN ALANI */}
          <div className="min-w-0">

            <div className="rounded-3xl border border-[#EDEAE1] bg-white p-6 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#1B2B3D] md:p-10 lg:p-12">

              <div className="mb-8">

                <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#246B75] dark:text-[#65B8B0]">
                  Kişisel Tanıtım
                </span>

                <h2 className="mt-3 text-2xl font-bold text-[#17324D] dark:text-white md:text-3xl">
                  Eğitim ve gelişim yolculuğum
                </h2>

                <div className="mt-5 h-1 w-16 rounded-full bg-[#8FAF9D]" />

              </div>

              {textById?.content ? (
                <div
                  className="post-content min-w-0 break-words leading-8 text-[#344054] dark:text-[#CBD5E1]"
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
            <div className="mt-7 rounded-2xl border border-[#8FAF9D]/40 bg-[#EDEAE1] p-6 text-center transition-colors duration-300 dark:border-[#65B8B0]/20 dark:bg-[#1B2B3D] md:p-8">

              <p className="text-lg font-semibold text-[#17324D] dark:text-white">
                Başarıya giden yolda
                <span className="text-[#246B75] dark:text-[#65B8B0]">
                  {" "}birlikte ilerleyelim.
                </span>
              </p>

              <p className="mt-2 text-sm leading-7 text-[#344054] dark:text-[#CBD5E1]">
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