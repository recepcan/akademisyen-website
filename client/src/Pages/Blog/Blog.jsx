import React from "react";
import GetPosts from "../../Components/GetPosts";

function Blog() {
  return (
    <main className="min-h-screen w-full bg-[#f7f8f6] text-slate-800 transition-colors duration-300 dark:bg-[#030620] dark:text-slate-100">

      {/* SAYFA BAŞLIĞI */}
      <section className="relative overflow-hidden bg-[#102b3f] px-5 py-20 text-white">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">

          <span className="mb-4 inline-block rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-medium text-teal-200">
            Bilgi, farkındalık ve gelişim
          </span>

          <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Blog
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-7 text-gray-300 sm:text-lg">
            Eğitim, psikolojik danışmanlık, sınav hazırlığı ve kişisel gelişim
            konularında faydalı içerikler ve bilgilendirici yazılar.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-teal-400" />

        </div>
      </section>

      {/* BLOG YAZILARI */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 transition-colors duration-300 sm:px-8">

        <div className="mb-10">

          <span className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            Son Paylaşımlar
          </span>

          <h2 className="mt-2 text-2xl font-bold text-[#102b3f] dark:text-white sm:text-3xl">
            Güncel Yazılar
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-gray-600 dark:text-slate-400">
            İlginizi çekebilecek yazılara göz atabilir, yeni bilgiler
            edinebilir ve gelişiminize katkı sağlayacak içerikleri keşfedebilirsiniz.
          </p>

        </div>

        <GetPosts />

      </section>

    </main>
  );
}

export default Blog;