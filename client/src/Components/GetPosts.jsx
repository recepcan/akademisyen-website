import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../redux/postsSlice";
import { Link } from "react-router-dom";
import Loading from "./Loading";

function GetPosts({ limit }) {
  const { data, loading, error } = useSelector((state) => state.posts);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPosts(limit));
  }, [dispatch, limit]);

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
        Yazılar yüklenirken bir hata oluştu: {error}
      </div>
    );
  }

  const posts = data?.posts || [];

  if (!posts.length) {
    return (
      <div className="rounded-2xl border border-[#EDEAE1] bg-white px-5 py-14 text-center shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#1B2B3D]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#8FAF9D]/20 text-2xl text-[#246B75] dark:text-[#65B8B0]">
          ✦
        </div>

        <h3 className="mt-5 text-xl font-bold text-[#17324D] dark:text-white">
          Henüz blog yazısı bulunmuyor.
        </h3>

        <p className="mt-2 text-sm leading-7 text-[#344054] dark:text-[#CBD5E1]">
          Yeni yazılar yayınlandığında burada görüntülenecektir.
        </p>
      </div>
    );
  }

  return (
    <div className="grid w-full grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          to={`/post/${post.slug}`}
          key={post._id || post.slug}
          className="group flex h-full min-w-0"
        >
          <article className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EDEAE1] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#8FAF9D]/70 hover:shadow-xl dark:border-white/10 dark:bg-[#1B2B3D] dark:hover:shadow-black/30">

            {/* GÖRSEL */}
            <div className="relative h-56 shrink-0 overflow-hidden bg-[#EDEAE1] dark:bg-[#101C2B]">
              {post.image ? (
                <img
                  loading="lazy"
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-[#344054]/60 dark:text-slate-400">
                  Görsel bulunmuyor
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#17324D]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            {/* İÇERİK */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">

              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#246B75] dark:text-[#65B8B0]">
                <span className="h-2 w-2 rounded-full bg-[#8FAF9D]" />
                Blog Yazısı
              </div>

              <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug text-[#17324D] transition-colors duration-300 group-hover:text-[#246B75] dark:text-white dark:group-hover:text-[#65B8B0]">
                {post.title}
              </h3>

              <p className="line-clamp-4 flex-1 text-sm leading-7 text-[#344054] dark:text-[#CBD5E1]">
                {post.explanation}
              </p>

              {/* ALT BİLGİ */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EDEAE1] pt-4 dark:border-white/10">

                <span className="text-xs text-[#344054]/60 dark:text-slate-400">
                  {post.createdAt
                    ? new Date(post.createdAt).toLocaleDateString("tr-TR")
                    : ""}
                </span>

                <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#246B75] transition-all duration-300 group-hover:gap-3 dark:text-[#65B8B0]">
                  Devamını Oku
                  <span aria-hidden="true">→</span>
                </span>

              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}

export default GetPosts;