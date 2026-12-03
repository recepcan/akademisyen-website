import React, { useState } from 'react';
import { Button } from 'flowbite-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FaArrowLeft,
  FaGraduationCap,
  FaCalendarAlt,
  FaBookOpen,
  FaCloudUploadAlt,
  FaPenNib,
} from 'react-icons/fa';

function CreatePublication() {
  const [formData, setFormData] = useState({
    content: '',
    tarih: '',
    category: 'bildiri',
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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

    setLoading(true);

    try {
      const res = await fetch('/api/publication/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'Yayın oluşturulamadı.');
        return;
      }

      toast.success('Yayın başarıyla oluşturuldu.');
      navigate('/akademik');
    } catch (error) {
      toast.error('Bir hata oluştu: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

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
            Panel Yönetimi
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white sm:text-4xl">
            Akademik Yayın Ekle
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
            Akademik çalışmalarınızı, yayın tarihini ve kategori bilgilerini
            girerek web sitenizde paylaşabilirsiniz.
          </p>
        </div>

        {/* Form Kartı */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-[#101a35] dark:shadow-black/20">

          <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <form onSubmit={handleSubmit} className="space-y-7 p-5 sm:p-8 lg:p-10">

            {/* Yayın İçeriği */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400">
                  <FaPenNib />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 dark:text-white">
                    Yayın İçeriği
                  </label>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Akademik çalışmanızın içeriğini girin.
                  </p>
                </div>
              </div>

              <div className="publication-editor overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                <ReactQuill
                  theme="snow"
                  placeholder="Yayın içeriğini buraya yazın..."
                  value={formData.content}
                  onChange={(value) =>
                    setFormData((prevData) => ({
                      ...prevData,
                      content: value,
                    }))
                  }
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
                  type="date"
                  id="tarih"
                  value={formData.tarih}
                  onChange={(e) =>
                    setFormData((prevData) => ({
                      ...prevData,
                      tarih: e.target.value,
                    }))
                  }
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
                  id="category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prevData) => ({
                      ...prevData,
                      category: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white"
                >
                  <option value="bildiri">Bildiri</option>
                  <option value="kitap">Kitap</option>
                  <option value="makale">Makale</option>
                </select>
              </div>
            </div>

            {/* Gönder Butonu */}
            <div className="border-t border-slate-100 pt-6 dark:border-white/10">
              <Button
                type="submit"
                disabled={loading}
                gradientDuoTone="greenToBlue"
                size="xl"
                className="w-full"
              >
                <span className="flex items-center justify-center gap-2">
                  <FaCloudUploadAlt className="text-lg" />
                  {loading ? 'Yayın Ekleniyor...' : 'Yayını Kaydet'}
                </span>
              </Button>

              <p className="mt-3 text-center text-xs text-slate-400 dark:text-slate-500">
                Yayın bilgilerini kontrol ettikten sonra kaydedebilirsiniz.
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

export default CreatePublication;