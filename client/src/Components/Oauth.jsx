import React from 'react'
import { AiFillGoogleCircle } from 'react-icons/ai'
import { useSelector,useDispatch } from 'react-redux'
import { GoogleAuthProvider, signInWithPopup, getAuth } from 'firebase/auth';
import { app } from '../firebase';
import { signInSuccess, signInFailure } from '../redux/userAuthSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const firebaseErrorMessages = {
    'auth/popup-closed-by-user': 'Giriş penceresi kapatıldı',
    'auth/cancelled-popup-request': 'Giriş isteği iptal edildi',
    'auth/popup-blocked': 'Tarayıcı giriş penceresini engelledi',
    'auth/network-request-failed': 'İnternet bağlantınızı kontrol edin',
    'auth/unauthorized-domain': 'Bu alan adı Google girişi için yetkili değil',
    'auth/operation-not-allowed': 'Google ile giriş etkin değil',
    'auth/configuration-not-found': 'Firebase Authentication yapılandırılmamış',
}

function Oauth() {
    const { error: errorMessage, loading } = useSelector(state => state.user)
    const auth = getAuth(app)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const showError = (message) => {
        dispatch(signInFailure(message))
        toast.error(message)
    }

    const googleAuth  = async () =>{
        const provider = new GoogleAuthProvider()
        provider.setCustomParameters({ prompt: 'select_account' })
        try {
            const resultsFromGoogle = await signInWithPopup(auth, provider)
            const res = await fetch('/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: resultsFromGoogle.user.displayName,
                    email: resultsFromGoogle.user.email,
                    googlePhotoUrl: resultsFromGoogle.user.photoURL,
                }),
                })
            const data = await res.json().catch(() => ({}))
            if (!res.ok || data.success === false) {
                return showError(data.message || `Giriş başarısız (${res.status})`)
            }

            if (data.isAdmin !== true) {
                return showError('Yetkiniz yok')
            }

            dispatch(signInSuccess(data))
            toast.success('Hoşgeldiniz')
            navigate('/panel')
        } catch (error) {
            console.error(error)
            showError(firebaseErrorMessages[error.code] || 'Google ile giriş sırasında bir hata oluştu')
        }
    } 
    

    return (
        <button
            type='button'
            disabled={loading}
            onClick={googleAuth}
            className='flex w-full items-center justify-center gap-2 rounded-lg dark:bg-[#030620]  border border-gray-300 bg-white p-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60'
        >
            <AiFillGoogleCircle className='h-6 w-6 text-red-500' />
            Google ile devam et
        </button>
    )
}

export default Oauth