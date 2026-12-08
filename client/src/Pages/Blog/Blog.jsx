import React from "react";
import GetPosts from "../../Components/GetPosts";

function Blog() {
  return (
    <main className="min-h-screen w-full bg-[#F7F8F5] text-[#344054] transition-colors duration-300 dark:bg-[#101C2B] dark:text-[#CBD5E1]">

      {/* SAYFA BAŞLIĞI */}
      <section className="relative overflow-hidden bg-[#17324D] px-5 py-20 text-white">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#8FAF9D]/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#246B75]/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">

          <span className="mb-4 inline-block rounded-full border border-[#8FAF9D]/30 bg-[#8FAF9D]/10 px-4 py-2 text-sm font-medium text-[#B8D0C0]">
            Öğren, keşfet ve geliş
          </span>

          <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Blog
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            LGS, YKS, verimli ders çalışma, motivasyon ve eğitim hayatına dair
            faydalı bilgilerle öğrenme yolculuğuna katkı sağla.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-[#8FAF9D]" />

        </div>
      </section>

      {/* BLOG YAZILARI */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 transition-colors duration-300 sm:px-8 md:py-20">

        <div className="mb-10">

          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
            Son Paylaşımlar
          </span>

          <h2 className="mt-3 text-2xl font-bold text-[#17324D] dark:text-white sm:text-3xl">
            Güncel Yazılar
          </h2>

          <div className="mt-4 h-1 w-14 rounded-full bg-[#8FAF9D]" />

          <p className="mt-4 max-w-2xl leading-8 text-[#344054] dark:text-[#CBD5E1]">
            Eğitim sürecini daha verimli hâle getirecek, hedeflerine ulaşmana
            yardımcı olacak ve öğrenme motivasyonunu destekleyecek içerikleri
            burada bulabilirsin.
          </p>

        </div>

        <GetPosts />

      </section>

    </main>
  );
}

export default Blog;