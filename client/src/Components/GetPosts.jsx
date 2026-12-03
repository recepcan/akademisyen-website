import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from '../redux/postsSlice'
import { Link } from 'react-router-dom'
import Loading from './Loading'

function GetPosts({ limit }) {
  const { data, loading, error } = useSelector(state => state.posts)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchPosts(limit))
  }, [dispatch, limit])

  if (loading) return <Loading />

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
        Yazılar yüklenirken bir hata oluştu: {error}
      </div>
    )
  }

  const posts = data?.posts || []

  if (!posts.length) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#101a35]">
        <h3 className="text-xl font-semibold text-[#102b3f] dark:text-white">
          Henüz blog yazısı bulunmuyor.
        </h3>

        <p className="mt-2 text-gray-500 dark:text-slate-400">
          Yeni yazılar yayınlandığında burada görüntülenecektir.
        </p>
      </div>
    )
  }

  return (
    <div className="grid w-full grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          to={`/post/${post.slug}`}
          key={post._id || post.slug}
          className="group h-full"
        >
          <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/10 dark:bg-[#101a35] dark:hover:shadow-black/30">

            {/* Görsel */}
            <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-[#080f27]">
              <img
                loading="lazy"
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102b3f]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            {/* İçerik */}
            <div className="flex flex-1 flex-col p-6">

              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-400">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                BLOG YAZISI
              </div>

              <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug text-[#102b3f] transition-colors group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-400">
                {post.title}
              </h3>

              <p className="line-clamp-4 flex-1 text-sm leading-7 text-gray-600 dark:text-slate-400">
                {post.explanation}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-white/10">

                <span className="text-xs text-gray-400 dark:text-slate-500">
                  {post.createdAt
                    ? new Date(post.createdAt).toLocaleDateString('tr-TR')
                    : ''}
                </span>

                <span className="flex items-center gap-2 text-sm font-semibold text-teal-700 transition-all group-hover:gap-3 dark:text-teal-400">
                  Devamını Oku
                  <span aria-hidden="true">→</span>
                </span>

              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  )
}

export default GetPosts