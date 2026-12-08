import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function ProfilCard() {
  const [text, setText] = useState(null);
  const [loading, setLoading] = useState(true);

  const textId = "6b0b53ca7380ca19a3b71f1b";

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
          toast.error(data.message || "Profil bilgileri yüklenemedi.");
          return;
        }

        setText(data.texts?.[0] || null);
      } catch (error) {
        if (error.name !== "AbortError") {
          toast.error("Profil bilgileri yüklenirken bir hata oluştu.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchText();

    return () => controller.abort();
  }, []);

  return (
    <div className="w-full min-w-0">
      <div className="grid min-w-0 grid-cols-1 items-center gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-5">

        {/* PROFİL GÖRSELİ */}
        <div className="flex justify-center">
          <div className="relative flex items-center justify-center py-4">
            <div
              aria-hidden="true"
              className="absolute h-[85%] w-[85%] rounded-full bg-[#8FAF9D]/20 blur-2xl"
            />

            <div className="relative h-[220px] w-[185px] overflow-hidden rounded-[48%] border-[5px] border-[#8FAF9D]/40 shadow-xl sm:h-[250px] sm:w-[210px]">
              {loading ? (
                <div className="h-full w-full animate-pulse bg-white/10" />
              ) : text?.image ? (
                <img
                  src={text.image}
                  alt="Eğitim koçluğu profil fotoğrafı"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-white/10 px-5 text-center text-sm text-slate-300">
                  Görsel bulunamadı
                </div>
              )}
            </div>

            <div className="absolute bottom-7 right-1 h-7 w-7 rounded-full border-4 border-[#17324D] bg-[#8FAF9D]" />
          </div>
        </div>

        {/* PROFİL İÇERİĞİ */}
        <div className="flex min-w-0 flex-col text-center md:text-left">

          <span className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8FAF9D] md:justify-start sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#8FAF9D]" />
            Eğitim Koçluğu
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
            Eğitim yolculuğunda hedeflerine birlikte ilerleyelim.
          </h2>

          {loading ? (
            <div className="mt-5 space-y-3">
              <div className="h-3 w-full animate-pulse rounded bg-white/10" />
              <div className="h-3 w-5/6 animate-pulse rounded bg-white/10" />
              <div className="h-3 w-4/6 animate-pulse rounded bg-white/10" />
            </div>
          ) : (
            <div
              className="post-content mt-4 min-w-0 break-words text-sm leading-7 text-slate-300 sm:text-base"
              dangerouslySetInnerHTML={{
                __html: text?.content || "",
              }}
            />
          )}

          {/* HAKKIMDA BUTONU */}
          <div className="mt-6 flex w-full justify-center md:justify-start">
            <Link
              to="/hakkinda"
              className="inline-flex min-h-[50px] min-w-[160px] items-center justify-center rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-[#8FAF9D]/60 hover:bg-white/10"
            >
              Hakkımda
            </Link>
          </div>
        </div>
      </div>

      {/* ALT MESAJ */}
      <div className="mt-7 border-t border-white/10 pt-6">
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#8FAF9D]/20 bg-[#8FAF9D]/[0.08] px-4 py-5 text-center sm:flex-row sm:gap-3">

          <span className="shrink-0 text-xl text-[#8FAF9D]">
            ✦
          </span>

          <p className="text-sm font-medium leading-relaxed text-slate-200 sm:text-base">
            Başarıya giden yolda
            <span className="ml-1 font-bold text-[#8FAF9D]">
              birlikte ilerleyelim.
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}

export default ProfilCard;