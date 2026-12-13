import React, { useState } from 'react';
import { Button } from 'flowbite-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaImage, FaArrowLeft, FaCloudUploadAlt } from 'react-icons/fa';
import ImageUploader from '../../Components/ImageUploader';

function AddImage() {
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    imagePublicId: '',
    category: '3/4',
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      toast.error('Önce görseli yükleyin.');
      return;
    }

    try {
      const res = await fetch('/api/image/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message);
        return;
      }

      toast.success('Görsel başarıyla eklendi.');
      navigate('/admin?tab=galeri');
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
          onClick={() => navigate('/panel?tab=galeri')}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
        >
          <FaArrowLeft />
          Galeriye Dön
        </button>

        {/* BAŞLIK */}
        <div className="mb-8 text-center sm:mb-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
            <FaImage />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            Galeri Yönetimi
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b3f] dark:text-white sm:text-4xl">
            Yeni Görsel Ekle
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Galerinizde sergilemek istediğiniz görseli yükleyin ve gerekli bilgileri doldurun.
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
                Görsel Bilgileri
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Görselin başlığını ve görüntüleme formatını belirleyin.
              </p>
            </div>

            {/* BAŞLIK VE KATEGORİ */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="title"
                  className="text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Görsel Başlığı
                </label>

                <input
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  value={formData.title}
                  type="text"
                  placeholder="Görsel için bir başlık girin"
                  required
                  id="title"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#102b3f] outline-none transition-all placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="category"
                  className="text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Görsel Formatı
                </label>

                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#102b3f] outline-none transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-[#030620] dark:text-white"
                >
                  <option value="3/4">3/4 – Dikey (Uzun)</option>
                  <option value="16/9">16/9 – Yatay (Geniş)</option>
                </select>
              </div>

            </div>

            {/* GÖRSEL YÜKLEME */}
            <div className="flex flex-col gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Görsel Yükleme
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Galerinizde yayınlamak istediğiniz görseli seçin.
                </p>
              </div>

              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-3 transition-colors dark:border-white/10 dark:bg-[#030620]/50 sm:p-5">
                <ImageUploader
                  value={formData.image}
                  onUpload={(url, publicId) =>
                    setFormData((prev) => ({
                      ...prev,
                      image: url,
                      imagePublicId: publicId || '',
                    }))
                  }
                  folder="galeri"
                />
              </div>
            </div>

            {/* GÖRSEL DURUMU */}
            {formData.image && (
              <div className="flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4 dark:border-teal-400/20 dark:bg-teal-400/10">
                <FaCloudUploadAlt className="shrink-0 text-xl text-teal-600 dark:text-teal-400" />
                <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
                  Görsel başarıyla yüklendi. Yayınlamaya hazırsınız.
                </p>
              </div>
            )}

            {/* KAYDET */}
            <div className="border-t border-slate-100 pt-6 dark:border-white/10">
              <Button
                type="submit"
                gradientDuoTone="greenToBlue"
                size="xl"
                className="w-full"
              >
                <FaCloudUploadAlt className="mr-2 text-lg" />
                Görseli Yayınla
              </Button>
            </div>

          </form>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-slate-500">
          Yüklediğiniz görsel, galeri bölümünde ziyaretçiler tarafından görüntülenebilir.
        </p>

      </div>
    </div>
  );
}

export default AddImage;