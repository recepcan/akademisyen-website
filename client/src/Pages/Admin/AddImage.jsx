import React, { useState } from 'react';
import { Button } from 'flowbite-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ImageUploader from '../../components/ImageUploader.jsx';

function AddImage() {
  const [formData, setFormData] = useState({ title: '', image: '', category: '3/4' });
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

      navigate(`/admin?tab=galeri`);
    } catch (error) {
      toast.error(error.message || 'Something went wrong');
    }
  };

  return (
    <div className='p-5 max-w-3xl mx-auto min-h-screen lg:pt-20 space-y-5'>
      <h1 className='text-center text-3xl lg:text-5xl font-semibold font-inter'>
        Add New Image
      </h1>

      <form className='flex flex-col gap-4 space-y-5' onSubmit={handleSubmit}>
        <div className='w-full flex space-x-5'>
          <input
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            type='text'
            placeholder='Title'
            required
            id='title'
            className='flex-1 p-2 dark:bg-gray-900 border border-black dark:border-white rounded-lg font-bold outline-1'
          />

          <select
            name='category'
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className='flex-1 p-2 dark:bg-gray-900 border border-black dark:border-white rounded-lg'
          >
            <option value='3/4'>3/4(uzun)</option>
            <option value='16/9'>16/9(geniş)</option>
          </select>
        </div>

        <ImageUploader
          value={formData.image}
          onUpload={(url) => setFormData((prev) => ({ ...prev, image: url }))}
          folder='galeri'
        />

        <Button type='submit' gradientDuoTone='greenToBlue' size='xl' outline>
          Publish
        </Button>
      </form>
    </div>
  );
}

export default AddImage;
