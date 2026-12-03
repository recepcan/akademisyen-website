import React, { useState } from 'react';
import { Button } from 'flowbite-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ImageUploader from '../../Components/ImageUploader';
import {
  FaArrowLeft,
  FaFileAlt,
  FaHeading,
  FaImage,
  FaPenNib,
  FaCloudUploadAlt,
} from 'react-icons/fa';

function CreateText() {
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    content: '',
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Lütfen başlık alanını doldurun.');
      return;
    }

    if (!formData.content.trim() || formData.content === '<p><br></p>') {
      toast.error('Lütfen içerik alanını doldurun.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/text/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'İçerik oluşturulamadı.');
        return;
      }

      toast.success('İçerik başarıyla oluşturuldu.');
      navigate('/panel?tab=home');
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
          onClick={() => navigate('/panel?tab=home')}
          className="mb-8 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-teal-600 dark:text-slate-300 dark:hover:bg-[#101a35] dark:hover:text-teal-400"
        >
          <FaArrowLeft />
          Panele Geri Dön
        </button>

        {/* Sayfa Başlığı */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-2xl text-white shadow-lg shadow-teal-500/20">
            <FaFileAlt />
          </div>

          <span className="mb-2 block text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            Panel Yönetimi
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white sm:text-4xl">
            Yeni İçerik Ekle
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
            Web sitenizde yayınlamak istediğiniz içerik için başlık, görsel ve
            açıklama bilgilerini ekleyebilirsiniz.
          </p>
        </div>

        {/* Form Kartı */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-[#101a35] dark:shadow-black/20">

          <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <form onSubmit={handleSubmit} className="space-y-7 p-5 sm:p-8 lg:p-10">

            {/* Başlık */}
            <div>
              <label
                htmlFor="title"
                className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400">
                  <FaHeading />
                </span>
                İçerik Başlığı
              </label>

              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                placeholder="İçerik başlığını girin..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            {/* Görsel Yükleme */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400">
                  <FaImage />
                </span>

                <div>
                  <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    İçerik Görseli
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    İçeriğiniz için bir kapak görseli yükleyin.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-4 transition hover:border-teal-400 dark:border-white/10 dark:bg-[#030620]/50 dark:hover:border-teal-500">
                <ImageUploader
                  value={formData.image}
                  onUpload={(url) =>
                    setFormData((prev) => ({
                      ...prev,
                      image: url,
                    }))
                  }
                  folder="texts"
                />
              </div>
            </div>

            {/* İçerik Editörü */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400">
                  <FaPenNib />
                </span>

                <div>
                  <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    İçerik Açıklaması
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    İçeriğinizi metin editörünü kullanarak düzenleyin.
                  </p>
                </div>
              </div>

              <div className="text-editor overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                <ReactQuill
                  theme="snow"
                  placeholder="İçeriğinizi buraya yazın..."
                  value={formData.content}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      content: value,
                    }))
                  }
                />
              </div>
            </div>

            {/* Kaydet */}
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
                  {loading ? 'İçerik Ekleniyor...' : 'İçeriği Yayınla'}
                </span>
              </Button>

              <p className="mt-3 text-center text-xs text-slate-400 dark:text-slate-500">
                Yayınlamadan önce başlık ve içerik bilgilerini kontrol edin.
              </p>
            </div>

          </form>
        </div>
      </div>

      {/* ReactQuill Light / Dark Mode */}
      <style>{`
        .text-editor .ql-toolbar {
          border: none;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 12px;
        }

        .text-editor .ql-container {
          border: none;
          min-height: 280px;
          font-family: inherit;
          font-size: 14px;
        }

        .text-editor .ql-editor {
          min-height: 280px;
          color: #334155;
          line-height: 1.8;
        }

        .text-editor .ql-editor.ql-blank::before {
          color: #94a3b8;
          font-style: normal;
        }

        .dark .text-editor .ql-toolbar {
          background: #101a35;
          border-bottom-color: rgba(255,255,255,0.1);
        }

        .dark .text-editor .ql-container {
          background: #030620;
        }

        .dark .text-editor .ql-editor {
          color: #e2e8f0;
        }

        .dark .text-editor .ql-editor.ql-blank::before {
          color: #64748b;
        }

        .dark .text-editor .ql-stroke {
          stroke: #cbd5e1;
        }

        .dark .text-editor .ql-fill {
          fill: #cbd5e1;
        }

        .dark .text-editor .ql-picker {
          color: #cbd5e1;
        }

        .dark .text-editor .ql-picker-options {
          background: #101a35;
          border-color: rgba(255,255,255,0.1);
        }
      `}</style>
    </div>
  );
}

export default CreateText;