import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchTextById } from "../../redux/textsSlice";

const TEXT_ID = "66f1694c41f7db638012b023";

function AnimationCard() {
  const { textByIdError, textByIdLoading, textById } = useSelector(
    (state) => state.texts
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTextById(TEXT_ID));
  }, [dispatch]);

  if (textByIdLoading) {
    return (
      <div
        role="status"
        aria-label="İçerik yükleniyor"
        className="mx-auto h-[420px] w-full max-w-7xl animate-pulse rounded-[2rem] bg-slate-200 dark:bg-[#101A35]"
      />
    );
  }

  if (textByIdError) {
    return (
      <p role="alert" className="py-10 text-center text-slate-600 dark:text-slate-300">
        İçerik şu anda yüklenemedi. Lütfen sayfayı yenile.
      </p>
    );
  }

  if (!textById) return null;

  const hasImage = Boolean(textById.image);

  return (
    <div className="mx-auto w-full max-w-7xl lg:flex lg:items-center">
      {hasImage && (
        <img
          src={textById.image}
          alt=""
          loading="lazy"
          className="h-64 w-full rounded-[2rem] object-cover sm:h-80 lg:h-[480px] lg:w-3/5"
        />
      )}

      {/* Metin kartı: mobilde görselin, masaüstünde yan kenarın üzerine biner */}
      <div
        className={`relative rounded-[2rem] bg-[#14213D] p-7 text-white shadow-xl md:p-10 ${
          hasImage
            ? "mx-4 -mt-12 lg:mx-0 lg:-ml-24 lg:mt-0 lg:w-1/2"
            : "mx-auto max-w-3xl"
        }`}
      >
        <div aria-hidden="true" className="h-2 w-14 rounded-full bg-[#F4B740]" />

        <div
          className="post-content mt-6 space-y-4 leading-8 text-slate-200"
          dangerouslySetInnerHTML={{ __html: textById.content || "" }}
        />

        <Link
          to="/hakkinda"
          className="mt-8 inline-flex rounded-full bg-[#F4B740] px-7 py-4 font-bold text-[#14213D] transition hover:bg-[#FFC95C] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#3A9D8F]/60"
        >
          Devamını oku →
        </Link>
      </div>
    </div>
  );
}

export default AnimationCard;