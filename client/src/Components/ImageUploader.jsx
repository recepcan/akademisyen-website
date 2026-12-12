import React, { useState } from 'react';
import { FileInput, Button, Spinner } from 'flowbite-react';
import { toast } from 'react-toastify';

// HEIC/HEIF tarayıcılarda açılmaz; mevcut görüntüleme davranışını korur.
const toDisplayUrl = (url) =>
  url ? url.replace(/\.(heic|heif)$/i, '.jpg') : url;

/**
 * Yeniden kullanılabilir Cloudinary görsel yükleme bileşeni.
 *
 * Props:
 *  - value:        mevcut görsel URL'si (önizleme için, opsiyonel)
 *  - onUpload:     yükleme başarılı olunca (url, publicId) ile çağrılır
 *  - preset:       Cloudinary unsigned upload preset (varsayılan: 'products')
 *  - folder:       Cloudinary klasörü (opsiyonel)
 *  - previewClass: önizleme görseli için className (opsiyonel)
 */
function ImageUploader({
  value = '',
  onUpload,
  preset = 'products',
  folder,
  previewClass = 'w-full h-72 object-contain',
}) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async () => {
    if (!file) {
      toast.error('Lütfen bir görsel seçin.');
      return;
    }

    try {
      setUploading(true);

      const imageData = new FormData();
      imageData.append('file', file);
      imageData.append('upload_preset', preset);

      if (folder) {
        imageData.append('folder', folder);
      }

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: imageData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error?.message || 'Görsel yüklenemedi.');
        return;
      }

      if (!data.secure_url || !data.public_id) {
        toast.error('Cloudinary görsel bilgilerini döndüremedi.');
        return;
      }

      // URL ve public_id birlikte iletilir.
      // Yalnızca URL kullanan mevcut bileşenler etkilenmez.
      onUpload?.(toDisplayUrl(data.secure_url), data.public_id);

      setFile(null);
      toast.success('Görsel yüklendi.');
    } catch (error) {
      console.error('Cloudinary yükleme hatası:', error);
      toast.error('Yükleme sırasında hata oluştu.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className='space-y-4'>
      <div className='flex gap-4 items-center justify-between border-4 border-teal-500 border-dotted p-3'>
        <FileInput
          type='file'
          accept='image/*'
          onChange={(e) => setFile(e.target.files[0] || null)}
        />

        <Button
          type='button'
          gradientDuoTone='purpleToBlue'
          size='sm'
          outline
          onClick={handleImageUpload}
          disabled={uploading || !file}
        >
          {uploading ? (
            <>
              <Spinner size='sm' className='mr-2' />
              Yükleniyor...
            </>
          ) : (
            'Upload'
          )}
        </Button>
      </div>

      {value && (
        <div className='w-full flex items-center justify-center bg-sky-200'>
          <img
            src={toDisplayUrl(value)}
            alt='upload'
            className={previewClass}
          />
        </div>
      )}
    </div>
  );
}

export default ImageUploader;