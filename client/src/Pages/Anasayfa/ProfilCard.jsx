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
    <div className="w-full">

      {/* PROFİL ALANI */}
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-7">

        {/* PROFİL GÖRSELİ */}
        <div className="flex justify-center">

          <div className="relative">

            <div className="absolute inset-0 scale-110 rounded-full bg-teal-400/20 blur-2xl" />

            <div className="relative rounded-full border-4 border-teal-300/40 p-2">

              {loading ? (
                <div className="h-48 w-48 animate-pulse rounded-full bg-white/10 sm:h-56 sm:w-56" />
              ) : text?.image ? (
                <img
                  src={text.image}
                  alt="Psikolojik danışman profil fotoğrafı"
                  loading="lazy"
                  className="h-48 w-48 rounded-full object-cover sm:h-56 sm:w-56"
                />
              ) : (
                <div className="flex h-48 w-48 items-center justify-center rounded-full bg-white/10 text-center text-sm text-slate-300 sm:h-56 sm:w-56">
                  Görsel bulunamadı
                </div>
              )}

            </div>

            <div className="absolute bottom-3 right-3 h-7 w-7 rounded-full border-4 border-[#102b3f] bg-teal-400" />

          </div>
        </div>

        {/* PROFİL İÇERİĞİ */}
        <div className="flex flex-col text-center md:text-left">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300 sm:text-sm">
            Psikolojik Danışman
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
            Eğitim ve gelişim yolculuğunuzda yanınızdayım.
          </h2>

          {loading ? (

            <div className="mt-5 space-y-3">
              <div className="h-3 w-full animate-pulse rounded bg-white/10" />
              <div className="h-3 w-5/6 animate-pulse rounded bg-white/10" />
              <div className="h-3 w-4/6 animate-pulse rounded bg-white/10" />
            </div>

          ) : (

            <div
              className="post-content mt-5 text-sm leading-7 text-slate-300 sm:text-base"
              dangerouslySetInnerHTML={{
                __html: text?.content || "",
              }}
            />

          )}

          {/* BUTONLAR */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row md:flex-col xl:flex-row">

            <Link
              to="/iletisim"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-teal-400 px-6 py-3.5 font-bold text-[#102b3f] transition duration-300 hover:-translate-y-1 hover:bg-teal-300"
            >
              İletişime Geç
              <span className="text-xl">→</span>
            </Link>

            <Link
              to="/hakkinda"
              className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition duration-300 hover:bg-white/10"
            >
              Hakkımda
            </Link>

          </div>

        </div>
      </div>

      {/* ALT MESAJ */}
      <div className="mt-8 border-t border-white/10 pt-6">

        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-teal-300/15 bg-teal-300/[0.06] px-5 py-5 text-center sm:flex-row sm:gap-3">

          <span className="text-xl text-teal-300">
            ✦
          </span>

          <p className="text-sm font-medium text-slate-200 sm:text-base">
            Başarıya giden yolda
            <span className="ml-1 font-bold text-teal-300">
              birlikte ilerleyelim.
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}

export default ProfilCard;