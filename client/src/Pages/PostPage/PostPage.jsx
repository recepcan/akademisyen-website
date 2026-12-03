import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import Loading from '../../Components/Loading'

function PostPage() {
  const { postSlug } = useParams()

  const [post, setPost] = useState(null)
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [recentLoading, setRecentLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    const fetchPost = async () => {
      try {
        setLoading(true)
        setPost(null)

        const res = await fetch(
          `/api/post/getposts?slug=${encodeURIComponent(postSlug)}`,
          { signal: controller.signal }
        )

        const data = await res.json()

        if (!res.ok) {
          throw new Error(data.message || 'Yazı yüklenemedi.')
        }

        setPost(data.posts?.[0] || null)
      } catch (error) {
        if (error.name !== 'AbortError') {
          toast.error(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchPost()

    return () => controller.abort()
  }, [postSlug])

  useEffect(() => {
    const controller = new AbortController()

    const fetchRecentPosts = async () => {
      try {
        const res = await fetch('/api/post/getposts?limit=3', {
          signal: controller.signal
        })

        const data = await res.json()

        if (!res.ok) {
          throw new Error(data.message || 'Son yazılar yüklenemedi.')
        }

        setRecentPosts(data.posts || [])
      } catch (error) {
        if (error.name !== 'AbortError') {
          toast.error(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setRecentLoading(false)
        }
      }
    }

    fetchRecentPosts()

    return () => controller.abort()
  }, [])

  if (loading) return <Loading />

  if (!post) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#f7f8f6] px-5 text-center dark:bg-[#030620]">
        <h2 className="text-2xl font-bold text-[#102b3f] dark:text-white">
          Aradığınız yazı bulunamadı.
        </h2>

        <p className="mt-3 text-gray-500 dark:text-gray-400">
          Yazı kaldırılmış veya bağlantı hatalı olabilir.
        </p>

        <Link
          to="/blog"
          className="mt-6 rounded-xl bg-[#102b3f] px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
        >
          Blog Yazılarına Dön
        </Link>
      </div>
    )
  }

  const formatDate = (date) => {
    if (!date) return '-'

    return new Date(date).toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen w-full bg-[#f7f8f6] dark:bg-[#030620]">

      {/* Üst Başlık */}
      <section className="relative overflow-hidden bg-[#102b3f] px-5 py-14 text-white sm:py-16">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <Link
            to="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-teal-300 transition hover:text-white"
          >
            ← Blog Yazılarına Dön
          </Link>

          <h1 className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-teal-400" />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-300">
            <span>Yayınlanma: {formatDate(post.createdAt)}</span>
            <span className="hidden text-gray-500 sm:inline">•</span>
            <span>Güncelleme: {formatDate(post.updatedAt)}</span>
          </div>
        </div>
      </section>

      {/* Ana İçerik */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12">

        {/* Makale */}
        <article className="min-w-0 lg:col-span-8">

          {/* Kapak Görseli */}
          {post.image && (
            <div className="mb-8 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg dark:border-white/10 dark:bg-[#101a35]">
              <img
                src={post.image}
                alt={post.title}
                className="max-h-[550px] w-full object-cover"
              />
            </div>
          )}

          {/* Yazı İçeriği */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10 lg:p-12 dark:border-white/10 dark:bg-[#101a35]">

            <div className="mb-8 flex items-center gap-3">
              <div className="h-8 w-1.5 rounded-full bg-teal-500" />

              <span className="text-sm font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                Blog Yazısı
              </span>
            </div>

            <div
              className="post-content break-words text-gray-700 dark:text-gray-200"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Alt Bilgi */}
            <div className="mt-12 border-t border-gray-100 pt-6 dark:border-white/10">
              <div className="flex flex-col justify-between gap-3 text-xs text-gray-500 sm:flex-row sm:items-center dark:text-gray-400">
                <span>
                  Yayınlanma Tarihi: {formatDate(post.createdAt)}
                </span>

                <span>
                  Son Güncelleme: {formatDate(post.updatedAt)}
                </span>
              </div>
            </div>

          </div>
        </article>

        {/* Yan Alan */}
        <aside className="lg:col-span-4">

          <div className="lg:sticky lg:top-28">

            {/* Son Yazılar */}
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#101a35]">

              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  Keşfetmeye Devam Et
                </span>

                <h2 className="mt-2 text-xl font-extrabold text-[#102b3f] dark:text-white">
                  Son Yazılar
                </h2>

                <div className="mt-3 h-1 w-12 rounded-full bg-teal-500" />
              </div>

              {recentLoading ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Yazılar yükleniyor...
                </p>
              ) : recentPosts.filter(item => item.slug !== postSlug).length > 0 ? (
                <div className="space-y-5">
                  {recentPosts
                    .filter(item => item.slug !== postSlug)
                    .map((item) => (
                      <Link
                        key={item._id || item.slug}
                        to={`/post/${item.slug}`}
                        className="group flex gap-4"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-center">
                          <h3 className="line-clamp-2 text-sm font-bold leading-6 text-[#102b3f] transition-colors group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-400">
                            {item.title}
                          </h3>

                          <span className="mt-2 text-xs text-gray-400">
                            {formatDate(item.createdAt)}
                          </span>
                        </div>
                      </Link>
                    ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Henüz başka bir yazı bulunmuyor.
                </p>
              )}

              <Link
                to="/blog"
                className="mt-7 flex w-full items-center justify-center rounded-xl border border-teal-600/20 bg-teal-50 px-4 py-3 text-sm font-bold text-teal-700 transition hover:bg-teal-100 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300 dark:hover:bg-teal-400/20"
              >
                Tüm Yazıları Görüntüle →
              </Link>

            </div>

            {/* İletişim Kartı */}
            <div className="mt-6 overflow-hidden rounded-3xl bg-[#102b3f] p-7 text-white shadow-lg">
              <span className="text-sm font-semibold text-teal-300">
                Daha Fazlasını Keşfet
              </span>

              <h3 className="mt-3 text-xl font-extrabold leading-snug">
                Aklınıza Takılan Bir Konu mu Var?
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-300">
                Sorularınız ve görüşleriniz için benimle iletişime geçebilirsiniz.
              </p>

              <Link
                to="/iletisim"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-400"
              >
                İletişime Geç →
              </Link>
            </div>

          </div>
        </aside>

      </main>
    </div>
  )
}

export default PostPage