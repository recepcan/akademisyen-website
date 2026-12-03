import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { AiFillCloseCircle } from 'react-icons/ai';
import { toast } from 'react-toastify';
import {
  FaNewspaper,
  FaEdit,
  FaTrashAlt,
  FaRegCalendarAlt,
  FaRegImage
} from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { fetchPosts } from '../../redux/postsSlice';
import Loading from '../../Components/Loading';
import { getStorage, ref, deleteObject } from 'firebase/storage';

export default function DashPosts() {
  const { currentUser } = useSelector((state) => state.user);
  const { data, loading, error } = useSelector((state) => state.posts);

  const [showModal, setShowModal] = useState(false);
  const [postToDelete, setPostToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [showMore, setShowMore] = useState(true);

  const dispatch = useDispatch();

  const posts = data?.posts || [];

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  useEffect(() => {
    if (!loading && posts.length < 6) {
      setShowMore(false);
    }
  }, [posts.length, loading]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const getFileNameFromUrl = (url) => {
    const decodedUrl = decodeURIComponent(url);
    const startIndex = decodedUrl.indexOf('/o/') + 3;
    const endIndex = decodedUrl.indexOf('?');

    if (startIndex < 3) {
      throw new Error('Görsel adresi çözümlenemedi.');
    }

    return decodedUrl.substring(
      startIndex,
      endIndex === -1 ? undefined : endIndex
    );
  };

  const handleDeleteImage = async (imageUrl) => {
    if (!imageUrl) return;

    try {
      const fileName = getFileNameFromUrl(imageUrl);
      const storage = getStorage();
      const imageRef = ref(storage, fileName);

      await deleteObject(imageRef);

      return true;
    } catch (error) {
      console.error('Firebase görsel silme hatası:', error);
      toast.error('Yazı silindi ancak görsel depolamadan silinemedi.');
      return false;
    }
  };

  const handleDeletePost = async () => {
    if (!postToDelete || !currentUser?._id) {
      toast.error('Silme işlemi gerçekleştirilemedi.');
      return;
    }

    setDeleting(true);

    try {
      const res = await fetch(
        `/api/post/deletepost/${postToDelete._id}/${currentUser._id}`,
        {
          method: 'DELETE',
        }
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      await handleDeleteImage(postToDelete.image);

      toast.success('Blog yazısı başarıyla silindi.');

      setShowModal(false);
      setPostToDelete(null);

      dispatch(fetchPosts());

    } catch (error) {
      toast.error('Blog yazısı silinirken bir hata oluştu.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-8 text-[#102b3f] transition-colors duration-300 dark:bg-[#030620] dark:text-white sm:px-6 lg:px-8 lg:py-12">

      <div className="mx-auto max-w-7xl">

        {/* BAŞLIK */}
        <div className="mb-8 text-center sm:mb-10">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
            <FaNewspaper />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            İçerik Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Blog Yazıları
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Yayınladığınız blog yazılarını görüntüleyebilir, düzenleyebilir veya silebilirsiniz.
          </p>

        </div>

        {/* BLOG KARTI */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <div className="p-5 sm:p-8 lg:p-10">

            {/* ÜST BİLGİ */}
            <div className="mb-7 flex flex-col gap-4 border-b border-slate-100 pb-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-xl font-bold text-[#102b3f] dark:text-white sm:text-2xl">
                  Yayındaki Yazılar
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Blog içeriklerinizi buradan yönetebilirsiniz.
                </p>
              </div>

              <div className="flex w-fit items-center gap-2 rounded-xl bg-teal-50 px-4 py-2.5 text-sm font-bold text-teal-700 dark:bg-teal-400/10 dark:text-teal-400">
                <FaNewspaper />
                {posts.length} Yazı
              </div>

            </div>

            {/* HATA DURUMU */}
            {error ? (

              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">
                <FaNewspaper className="mx-auto mb-4 text-4xl text-red-400" />

                <h3 className="font-bold text-red-700 dark:text-red-400">
                  Yazılar yüklenemedi
                </h3>

                <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                  {error}
                </p>

                <button
                  onClick={() => dispatch(fetchPosts())}
                  className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Tekrar Dene
                </button>
              </div>

            ) : !currentUser?.isAdmin ? (

              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">
                <h3 className="font-bold text-red-700 dark:text-red-400">
                  Bu alanı görüntüleme yetkiniz bulunmuyor.
                </h3>
              </div>

            ) : posts.length === 0 ? (

              /* BOŞ DURUM */
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-16 text-center dark:border-white/10 dark:bg-[#030620]/50">

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-teal-50 text-4xl text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                  <FaNewspaper />
                </div>

                <h3 className="text-lg font-bold text-[#102b3f] dark:text-white">
                  Henüz blog yazısı bulunmuyor
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Yayınlanmış herhangi bir blog yazınız bulunmuyor.
                </p>

              </div>

            ) : (

              /* BLOG LİSTESİ */
              <div className="space-y-4">

                {posts.map((post) => (

                  <div
                    key={post._id}
                    className="group flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-teal-300 hover:shadow-lg dark:border-white/10 dark:bg-[#030620]/50 dark:hover:border-teal-500/40 sm:flex-row sm:items-center sm:p-5"
                  >

                    {/* GÖRSEL */}
                    <Link
                      to={`/post/${post.slug}`}
                      className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-[#101a35] sm:h-28 sm:w-32"
                    >
                      {post.image ? (
                        <img
                          loading="lazy"
                          src={post.image}
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-3xl text-slate-400">
                          <FaRegImage />
                        </div>
                      )}
                    </Link>

                    {/* İÇERİK */}
                    <div className="min-w-0 flex-1">

                      <Link
                        to={`/post/${post.slug}`}
                        className="line-clamp-2 text-lg font-bold text-[#102b3f] transition-colors hover:text-teal-600 dark:text-white dark:hover:text-teal-400 sm:text-xl"
                      >
                        {post.title}
                      </Link>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {post.explanation}
                      </p>

                      <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">
                        <FaRegCalendarAlt />

                        {post.updatedAt
                          ? new Date(post.updatedAt).toLocaleDateString('tr-TR')
                          : 'Tarih belirtilmemiş'}
                      </div>

                    </div>

                    {/* İŞLEMLER */}
                    <div className="flex shrink-0 items-center gap-2 border-t border-slate-100 pt-4 dark:border-white/10 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0 sm:dark:border-white/10">

                      <Link
                        to={`/update-post/${post._id}`}
                        title="Yazıyı düzenle"
                        className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-teal-50 px-4 text-sm font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white dark:bg-teal-400/10 dark:text-teal-400 dark:hover:bg-teal-600 dark:hover:text-white sm:flex-none"
                      >
                        <FaEdit />
                        <span className="sm:hidden lg:inline">Düzenle</span>
                      </Link>

                      <button
                        type="button"
                        title="Yazıyı sil"
                        onClick={() => {
                          setPostToDelete(post);
                          setShowModal(true);
                        }}
                        className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white sm:flex-none"
                      >
                        <FaTrashAlt />
                        <span className="sm:hidden lg:inline">Sil</span>
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Blog yazılarında yaptığınız değişiklikler web sitenizin blog bölümüne yansıtılır.
        </p>

      </div>

      {/* SİLME ONAY MODALI */}
      {showModal && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => {
            if (!deleting) {
              setShowModal(false);
              setPostToDelete(null);
            }
          }}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#101a35]"
          >

            <div className="h-1.5 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500" />

            <button
              type="button"
              disabled={deleting}
              onClick={() => {
                setShowModal(false);
                setPostToDelete(null);
              }}
              className="absolute right-4 top-4 rounded-full text-2xl text-slate-400 transition hover:text-red-500 disabled:opacity-40"
            >
              <AiFillCloseCircle />
            </button>

            <div className="p-7 text-center sm:p-9">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-4xl text-red-500 dark:bg-red-500/10 dark:text-red-400">
                <HiOutlineExclamationCircle />
              </div>

              <h3 className="text-xl font-extrabold text-[#102b3f] dark:text-white">
                Blog Yazısını Silmek İstiyor musunuz?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {postToDelete?.title
                  ? `"${postToDelete.title}" başlıklı yazıyı silmek üzeresiniz.`
                  : 'Bu blog yazısını silmek üzeresiniz.'}
                {' '}Bu işlem geri alınamaz.
              </p>

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">

                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => {
                    setShowModal(false);
                    setPostToDelete(null);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:bg-[#030620] dark:text-slate-300 dark:hover:bg-white/5"
                >
                  Vazgeç
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDeletePost}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:from-red-700 hover:to-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <MdDelete />

                  {deleting ? 'Siliniyor...' : 'Evet, Sil'}
                </button>

              </div>

            </div>
          </div>

        </div>

      )}

    </div>
  );
}