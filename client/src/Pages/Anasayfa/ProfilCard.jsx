import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const TEXT_ID = "6b0b53ca7380ca19a3b71f1b";

function ProfilCard() {
  const [text, setText] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchText = async () => {
      try {
        const res = await fetch(`/api/text/getTexts?textId=${TEXT_ID}`, {
          signal: controller.signal,
        });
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

  const photoSize = "h-40 w-40 sm:h-48 sm:w-48";

  return (
    <div className="flex w-full flex-col items-center text-center">
      {/* FOTOĞRAF */}
      <div className="rounded-full border-4 border-[#F4B740] p-1.5">
        {loading ? (
          <div className={`${photoSize} animate-pulse rounded-full bg-white/10`} />
        ) : text?.image ? (
          <img
            src={text.image}
            alt="Psikolojik danışman profil fotoğrafı"
            className={`${photoSize} rounded-full object-cover`}
          />
        ) : (
          <div
            className={`${photoSize} flex items-center justify-center rounded-full bg-white/10 text-sm text-slate-300`}
          >
            Görsel bulunamadı
          </div>
        )}
      </div>

      {/* UNVAN VE BAŞLIK */}
      <p className="mt-6 rounded-full bg-[#F4B740] px-4 py-1.5 text-sm font-bold text-[#14213D]">
        Psikolojik Danışman
      </p>

      <h2 className="mt-4 max-w-sm text-2xl font-bold leading-snug text-white">
        Eğitim ve gelişim yolculuğunda yanındayım.
      </h2>

      {/* PANELDEN GELEN METİN */}
      {loading ? (
        <div className="mt-5 flex w-full flex-col items-center gap-3" aria-hidden="true">
          <div className="h-3 w-full animate-pulse rounded bg-white/10" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-4/6 animate-pulse rounded bg-white/10" />
        </div>
      ) : (
        <div
          className="post-content mt-4 max-w-md leading-7 text-slate-300"
          dangerouslySetInnerHTML={{ __html: text?.content || "" }}
        />
      )}

      {/* DESTEK ALANLARI */}
      <ul className="mt-6 flex w-full flex-wrap justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm font-medium text-slate-200">
        {[
          ["Koçluk", "bg-[#F4B740]"],
          ["Danışmanlık", "bg-[#E07A5F]"],
          ["Rehberlik", "bg-[#3A9D8F]"],
        ].map(([label, color]) => (
          <li key={label} className="flex items-center gap-2">
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${color}`} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProfilCard;