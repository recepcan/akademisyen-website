import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { toast } from 'react-toastify';
import { Button, Spinner } from 'flowbite-react';
import {
  FaArrowLeft,
  FaGraduationCap,
  FaCalendarAlt,
  FaBookOpen,
  FaPenNib,
  FaCloudUploadAlt,
} from 'react-icons/fa';

function UpdatePublication() {
  const { publicationId } = useParams();

  const [formData, setFormData] = useState({
    content: '',
    category: '',
    tarih: '',
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPublicationById = async () => {
      setLoading(true);

      try {
        const res = await fetch(
          `/api/publication/getPublication/${publicationId}`
        );

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.message || 'Yayın bilgileri yüklenemedi.');
          return;
        }

        setFormData({
          content: data.content || '',
          category: data.category || 'bildiri',
          tarih: data.tarih
            ? new Date(data.tarih).toISOString().split('T')[0]
            : '',
        });
      } catch (error) {
        toast.error('Veri çekilirken hata oluştu: ' + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPublicationById();
  }, [publicationId]);

  const handleChange = (value, field) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.content.trim() || formData.content === '<p><br></p>') {
      toast.error('Lütfen yayın içeriğini girin.');
      return;
    }

    if (!formData.tarih) {
      toast.error('Lütfen yayın tarihini seçin.');
      return;
    }

    if (!formData.category) {
      toast.error('Lütfen yayın kategorisini seçin.');
      return;
    }

    setUpdating(true);

    try {
      const res = await fetch(
        `/api/publication/updatePublication/${publicationId}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'Yayın güncellenemedi.');
        return;
      }

      toast.success('Akademik yayın başarıyla güncellendi.');
      navigate('/akademik');
    } catch (error) {
      toast.error('Güncelleme sırasında hata oluştu: ' + error.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f9f8] dark:bg-[#030620]">
        <Spinner size="xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-10 transition-colors duration-300 dark:bg-[#030620] sm:px-6 lg:py-14">
      <div className="mx-auto max-w-4xl">

        {/* Geri Dön */}
        <button
          type="button"
          onClick={() => navigate('/panel?tab=publications')}
          className="mb-8 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-teal-600 dark:text-slate-300 dark:hover:bg-[#101a35] dark:hover:text-teal-400"
        >
          <FaArrowLeft />
          Panele Geri Dön
        </button>

        {/* Başlık */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-2xl text-white shadow-lg shadow-teal-500/20">
            <FaGraduationCap />
          </div>

          <span className="mb-2 block text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            İçerik Yönetimi
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white sm:text-4xl">
            Akademik Yayını Düzenle
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
            Mevcut akademik yayınınızın içeriğini, tarihini ve kategorisini
            güncelleyebilirsiniz.
          </p>
        </div>

        {/* Form Kartı */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-[#101a35] dark:shadow-black/20">

          <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <form onSubmit={handleSubmit} className="space-y-7 p-5 sm:p-8 lg:p-10">

            {/* Yayın İçeriği */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400">
                  <FaPenNib />
                </span>

                <div>
                  <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    Yayın İçeriği
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Akademik çalışmanızın metnini düzenleyin.
                  </p>
                </div>
              </div>

              <div className="publication-editor overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                <ReactQuill
                  value={formData.content}
                  theme="snow"
                  placeholder="Yayın içeriğini buraya yazın..."
                  onChange={(value) => handleChange(value, 'content')}
                />
              </div>
            </div>

            {/* Tarih ve Kategori */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              {/* Tarih */}
              <div>
                <label
                  htmlFor="tarih"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  <FaCalendarAlt className="text-teal-500" />
                  Yayın Tarihi
                </label>

                <input
                  onChange={(e) => handleChange(e.target.value, 'tarih')}
                  type="date"
                  id="tarih"
                  value={formData.tarih}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:[color-scheme:dark]"
                />
              </div>

              {/* Kategori */}
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  <FaBookOpen className="text-teal-500" />
                  Yayın Kategorisi
                </label>

                <select
                  onChange={(e) => handleChange(e.target.value, 'category')}
                  id="category"
                  value={formData.category}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white"
                >
                  <option value="bildiri">Bildiri</option>
                  <option value="kitap">Kitap</option>
                  <option value="makale">Makale</option>
                </select>
              </div>
            </div>

            {/* Güncelle */}
            <div className="border-t border-slate-100 pt-6 dark:border-white/10">
              <Button
                type="submit"
                disabled={updating}
                gradientDuoTone="greenToBlue"
                size="xl"
                className="w-full"
              >
                <span className="flex items-center justify-center gap-2">
                  <FaCloudUploadAlt className="text-lg" />
                  {updating ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet'}
                </span>
              </Button>

              <p className="mt-3 text-center text-xs text-slate-400 dark:text-slate-500">
                Güncelleme öncesinde yayın bilgilerinizi kontrol edin.
              </p>
            </div>

          </form>
        </div>
      </div>

      {/* ReactQuill Light / Dark Mode */}
      <style>{`
        .publication-editor .ql-toolbar {
          border: none;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 12px;
        }

        .publication-editor .ql-container {
          border: none;
          min-height: 280px;
          font-family: inherit;
          font-size: 14px;
        }

        .publication-editor .ql-editor {
          min-height: 280px;
          color: #334155;
          line-height: 1.8;
        }

        .publication-editor .ql-editor.ql-blank::before {
          color: #94a3b8;
          font-style: normal;
        }

        .dark .publication-editor .ql-toolbar {
          background: #101a35;
          border-bottom-color: rgba(255,255,255,0.1);
        }

        .dark .publication-editor .ql-container {
          background: #030620;
        }

        .dark .publication-editor .ql-editor {
          color: #e2e8f0;
        }

        .dark .publication-editor .ql-editor.ql-blank::before {
          color: #64748b;
        }

        .dark .publication-editor .ql-stroke {
          stroke: #cbd5e1;
        }

        .dark .publication-editor .ql-fill {
          fill: #cbd5e1;
        }

        .dark .publication-editor .ql-picker {
          color: #cbd5e1;
        }

        .dark .publication-editor .ql-picker-options {
          background: #101a35;
          border-color: rgba(255,255,255,0.1);
        }
      `}</style>
    </div>
  );
}

export default UpdatePublication;