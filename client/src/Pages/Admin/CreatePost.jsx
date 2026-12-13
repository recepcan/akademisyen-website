import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Button } from 'flowbite-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import ImageUploader from '../../Components/ImageUploader';
import {
  invalidatePostsCache
} from '../../redux/postsSlice';
import {
  FaNewspaper,
  FaArrowLeft,
  FaCloudUploadAlt,
  FaHeading,
  FaAlignLeft,
  FaPenNib
} from 'react-icons/fa';

function CreatePost() {
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    imagePublicId: '',
    explanation: '',
    content: ''
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const res = await fetch('/api/post/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'Blog yazısı oluşturulamadı.');
        return;
      }

      // Yeni yazı oluşturulduğu için blog önbelleğini temizle.
      dispatch(invalidatePostsCache());

      toast.success('Blog yazısı başarıyla oluşturuldu.');
      navigate('/blog');

    } catch (error) {
      toast.error(error.message || 'Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-8 text-[#102b3f] transition-colors duration-300 dark:bg-[#030620] dark:text-white sm:px-6 lg:px-8 lg:py-12">

      <div className="mx-auto max-w-4xl">

        {/* GERİ DÖN */}
        <div className="mb-6">

          <button
            type="button"
            onClick={() => navigate('/panel?tab=posts')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-teal-500 hover:text-teal-600 dark:border-white/10 dark:bg-[#101a35] dark:text-slate-300 dark:hover:text-teal-400"
          >
            <FaArrowLeft />
            Yönetim Paneline Dön
          </button>

        </div>

        {/* BAŞLIK */}
        <div className="mb-8 text-center sm:mb-10">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
            <FaNewspaper />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            Blog Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Yeni Blog Yazısı
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Okuyucularınızla paylaşmak istediğiniz düşüncelerinizi ve yazılarınızı buradan oluşturabilirsiniz.
          </p>

        </div>

        {/* FORM KARTI */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <form onSubmit={handleSubmit}>

            <div className="space-y-7 p-5 sm:p-8 lg:p-10">

              {/* YAZI BAŞLIĞI */}
              <div>

                <label
                  htmlFor="title"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-[#102b3f] dark:text-white"
                >
                  <FaHeading className="text-teal-500" />
                  Yazı Başlığı
                </label>

                <input
                  id="title"
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value
                    })
                  }
                  placeholder="Blog yazınızın başlığını girin..."
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium text-[#102b3f] outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
                />

              </div>

              {/* KAPAK GÖRSELİ */}
              <div>

                <div className="mb-3 flex items-center gap-2">
                  <FaCloudUploadAlt className="text-lg text-teal-500" />

                  <h3 className="text-sm font-bold text-[#102b3f] dark:text-white">
                    Blog Kapak Görseli
                  </h3>
                </div>

                <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-4 transition-colors hover:border-teal-400 dark:border-white/10 dark:bg-[#030620]/50 dark:hover:border-teal-500 sm:p-6">

                  <ImageUploader
                    value={formData.image}
                    onUpload={(url, publicId) =>
                      setFormData((prev) => ({
                        ...prev,
                        image: url,
                        imagePublicId: publicId
                      }))
                    }
                    folder="posts"
                  />

                  <p className="mt-3 text-center text-xs text-slate-400 dark:text-slate-500">
                    Blog yazınızda kullanılacak kapak görselini yükleyin.
                  </p>

                </div>

              </div>

              {/* KISA AÇIKLAMA */}
              <div>

                <label
                  htmlFor="explanation"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-[#102b3f] dark:text-white"
                >
                  <FaAlignLeft className="text-teal-500" />
                  Kısa Açıklama
                </label>

                <textarea
                  id="explanation"
                  value={formData.explanation}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      explanation: e.target.value
                    })
                  }
                  placeholder="Blog yazınız hakkında kısa bir açıklama yazın..."
                  required
                  rows={4}
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium leading-7 text-[#102b3f] outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
                />

              </div>

              {/* YAZI İÇERİĞİ */}
              <div>

                <label className="mb-3 flex items-center gap-2 text-sm font-bold text-[#102b3f] dark:text-white">
                  <FaPenNib className="text-teal-500" />
                  Blog Yazısı İçeriği
                </label>

                <div className="post-editor overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">

                  <ReactQuill
                    theme="snow"
                    value={formData.content}
                    placeholder="Blog yazınızı buraya yazabilirsiniz..."
                    onChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        content: value
                      }))
                    }
                    className="min-h-[300px] bg-slate-50 text-[#102b3f] dark:bg-[#030620] dark:text-white"
                  />

                </div>

              </div>

              {/* YAYINLA */}
              <div className="border-t border-slate-100 pt-6 dark:border-white/10">

                <Button
                  type="submit"
                  disabled={loading}
                  gradientDuoTone="greenToBlue"
                  size="xl"
                  outline
                  className="w-full"
                >
                  {loading ? 'Yayınlanıyor...' : 'Blog Yazısını Yayınla'}
                </Button>

              </div>

            </div>

          </form>

        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Yayınladığınız yazılar blog sayfasında okuyucularınızla paylaşılacaktır.
        </p>

      </div>

      {/* QUILL EDİTÖR STİLLERİ */}
      <style>{`
        .post-editor .ql-toolbar.ql-snow {
          border: none;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 12px;
        }

        .post-editor .ql-container.ql-snow {
          border: none;
          font-family: inherit;
          font-size: 14px;
        }

        .post-editor .ql-editor {
          min-height: 300px;
          line-height: 1.8;
        }

        .post-editor .ql-editor.ql-blank::before {
          color: #94a3b8;
          font-style: normal;
        }

        .dark .post-editor .ql-toolbar.ql-snow {
          background: #101a35;
          border-bottom-color: rgba(255,255,255,0.1);
        }

        .dark .post-editor .ql-toolbar button,
        .dark .post-editor .ql-toolbar .ql-picker-label,
        .dark .post-editor .ql-toolbar .ql-picker-item {
          color: #cbd5e1;
        }

        .dark .post-editor .ql-stroke {
          stroke: #cbd5e1;
        }

        .dark .post-editor .ql-fill {
          fill: #cbd5e1;
        }

        .dark .post-editor .ql-picker {
          color: #cbd5e1;
        }

        .dark .post-editor .ql-picker-options {
          background: #101a35;
          border-color: rgba(255,255,255,0.1);
        }

        .dark .post-editor .ql-editor {
          color: white;
        }

        .dark .post-editor .ql-editor.ql-blank::before {
          color: #64748b;
        }

        .post-editor .ql-toolbar button:hover,
        .post-editor .ql-toolbar button.ql-active,
        .post-editor .ql-toolbar .ql-picker-label:hover,
        .post-editor .ql-toolbar .ql-picker-label.ql-active {
          color: #0d9488;
        }

        .post-editor .ql-toolbar button:hover .ql-stroke,
        .post-editor .ql-toolbar button.ql-active .ql-stroke {
          stroke: #0d9488;
        }

        .post-editor .ql-toolbar button:hover .ql-fill,
        .post-editor .ql-toolbar button.ql-active .ql-fill {
          fill: #0d9488;
        }
      `}</style>

    </div>
  );
}

export default CreatePost;