import React, { useEffect, useState } from 'react'
import {useSelector} from 'react-redux'
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useNavigate ,useParams} from 'react-router-dom';
import { toast } from 'react-toastify';
import { fetchServices } from '../../redux/servicesSlice.js';
import ImageUploader from '../../Components/ImageUploader';

function UpdateService() {
  const {serviceId}=useParams()
  const navigate = useNavigate();
//   const [publishError, setPublishError] = useState(null);
  const [formData, setFormData] = useState({});
const {currentUser}=useSelector(state=>state.user)
const {data,error,loading}=useSelector(state=>state.services)

// useEffect(() => {
//   try {
//     if (serviceId ) {
//         dispatch(fetchServices(serviceId));
//       }
//       if (!res.ok) {
          
//         toast.error(data.message);
//         return;
//       }
//       if (res.ok) {
//         toast.success('veri çekme başarılı');
//         setFormData(data.services[0]);
//         console.log(data.services[0])
//       }
//   } catch (error) {
//     toast.error(error.message)
//   }
//   }, [dispatch, serviceId]);

 
useEffect(() => {
    try {
      const fetchService = async () => {
        const res = await fetch(`/api/service/getservices?serviceId=${serviceId}`);
        const data = await res.json();
        if (!res.ok) {
          
          toast.error(data.message);
          return;
        }
        if (res.ok) {
          toast.success('veri çekme başarılı');
          setFormData(data.services[0]);
          console.log(data.services[0])
        }
      };

      fetchService();
    } catch (error) {
     
      toast.error(error.message)
    }
  }, [serviceId]);


  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/service/updateservice/${formData._id}/${currentUser._id}`, {
        method: 'PATCH',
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

      if (res.ok) {
       console.log(res)
        navigate(`/admin?tab=services`);
      }
    } catch (error) {
      toast.error('Something went wrong',error.message);
    }
  };



    return (
        <div className='p-3 max-w-3xl mx-auto min-h-screen md:pt-20 space-y-5 dark:bg-gray-900 dark:text-white '>
            <h1 className='text-center text-3xl  font-semibold font-inter'> Update Post</h1>

            <form className='flex flex-col gap-4 space-y-10' onSubmit={handleSubmit}>

                <input 
                value={formData.title}
                 onChange={(e)=>setFormData({...formData,title:e.target.value})}
                  type="text" 
                  placeholder='Title' 
                  required 
                  id='title'
                   className='flex-1 p-2  rounded-lg  font-bold outline-1 dark:border dark:border-white  dark:bg-gray-900 dark:text-white ' />

                <ImageUploader
                  value={formData.image}
                  onUpload={(url) => setFormData((prev) => ({ ...prev, image: url }))}
                  previewClass='w-full h-52 lg:h-72 object-cover'
                />

                <ReactQuill value={formData.content}
                 theme='snow' 
                 placeholder='write on the line' 
                 className='h-72 ' 
                 onChange={
                    (value)=>{
                        setFormData({...formData,content:value})
                    }
                }/>
                <button  type='submit '
                 className='bg-gradient-to-tr p-4 rounded-lg text-white font-bold
                  bg-gradient from-pink-600 via-purple-500 to-blue-500'>
                   Update
                   </button>
            </form>
        </div>
    )
}

export default UpdateService