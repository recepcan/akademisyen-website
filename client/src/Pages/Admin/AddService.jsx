import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Button } from 'flowbite-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaBriefcase, FaArrowLeft, FaSave } from 'react-icons/fa';
import ImageUploader from '../../Components/ImageUploader';

function AddService() {
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    content: ''
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/service/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message);
        return;
      }

      toast.success('Çalışma alanı başarıyla eklendi.');
      navigate('/calisma-alanlari');
    } catch (error) {
      toast.error(error.message || 'Bir hata oluştu.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9f8] px-4 py-8 text-[#102b3f] transition-colors duration-300 dark:bg-[#030620] dark:text-white sm:px-6 lg:px-8 lg:py-12">

      <div className="mx-auto max-w-3xl">

        {/* GERİ DÖN */}
        <button
          type="button"
          onClick={() => navigate('/panel?tab=calisma-alanlari')}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
        >
          <FaArrowLeft />
          Panele Dön
        </button>

        {/* BAŞLIK */}
        <div className="mb-8 text-center sm:mb-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
            <FaBriefcase />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            Panel Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Çalışma Alanı Ekle
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Yeni bir çalışma alanı oluşturmak için aşağıdaki bilgileri doldurun.
          </p>
        </div>

        {/* FORM KARTI */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#101a35] dark:shadow-none">

          <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500" />

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 p-5 sm:p-8 lg:p-10"
          >

            {/* FORM BAŞLIĞI */}
            <div>
              <h2 className="text-lg font-bold text-[#102b3f] dark:text-white">
                Çalışma Alanı Bilgileri
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Başlık, kapak görseli ve açıklama bilgilerini girin.
              </p>
            </div>

            {/* BAŞLIK */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="title"
                className="text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                Çalışma Alanı Başlığı
              </label>

              <input
                id="title"
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Örn. Eğitim Danışmanlığı"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#102b3f] outline-none transition-all placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            {/* GÖRSEL YÜKLEME */}
            <div className="flex flex-col gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Kapak Görseli
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Çalışma alanında kullanılacak görseli yükleyin.
                </p>
              </div>

              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-3 transition-colors dark:border-white/10 dark:bg-[#030620]/50 sm:p-5">
                <ImageUploader
                  value={formData.image}
                  onUpload={(url) =>
                    setFormData((prev) => ({ ...prev, image: url }))
                  }
                  folder="services"
                />
              </div>
            </div>

            {/* AÇIKLAMA */}
            <div className="flex flex-col gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Çalışma Alanı Açıklaması
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Çalışma alanı hakkında ziyaretçilere göstermek istediğiniz açıklamayı yazın.
                </p>
              </div>

              <div className="service-editor overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                <ReactQuill
                  theme="snow"
                  value={formData.content}
                  placeholder="Açıklamanızı buraya yazın..."
                  onChange={(value) =>
                    setFormData({ ...formData, content: value })
                  }
                />
              </div>
            </div>

            {/* KAYDET */}
            <div className="border-t border-slate-100 pt-6 dark:border-white/10">
              <Button
                type="submit"
                gradientDuoTone="greenToBlue"
                size="xl"
                className="w-full"
              >
                <FaSave className="mr-2 text-lg" />
                Çalışma Alanını Yayınla
              </Button>
            </div>

          </form>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Eklediğiniz çalışma alanı, web sitenizin ilgili bölümünde görüntülenecektir.
        </p>

      </div>

      {/* REACT QUILL DARK MODE */}
      <style>{`
        .service-editor .ql-toolbar {
          border: none;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .service-editor .ql-container {
          border: none;
          font-size: 14px;
          min-height: 220px;
          background: white;
        }

        .service-editor .ql-editor {
          min-height: 220px;
          color: #102b3f;
        }

        .service-editor .ql-editor.ql-blank::before {
          color: #94a3b8;
          font-style: normal;
        }

        .dark .service-editor .ql-toolbar {
          background: #101a35;
          border-color: rgba(255,255,255,0.1);
        }

        .dark .service-editor .ql-container {
          background: #030620;
        }

        .dark .service-editor .ql-editor {
          color: white;
        }

        .dark .service-editor .ql-stroke {
          stroke: #cbd5e1;
        }

        .dark .service-editor .ql-fill {
          fill: #cbd5e1;
        }

        .dark .service-editor .ql-picker {
          color: #cbd5e1;
        }

        .dark .service-editor .ql-picker-options {
          background: #101a35;
          border-color: rgba(255,255,255,0.1);
        }

        .dark .service-editor .ql-picker-item {
          color: #cbd5e1;
        }
      `}</style>

    </div>
  );
}

export default AddService;