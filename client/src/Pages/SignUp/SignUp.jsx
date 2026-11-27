import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Oauth from '../../Components/Oauth'
import { toast } from 'react-toastify'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

function SignUp() {
    const navigate = useNavigate()

    const [formdata, setformData] = useState({
        username: "",
        email: "",
        password: ""
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setformData({
            ...formdata,
            [e.target.id]: e.target.value.trim()
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!formdata.username || !formdata.email || !formdata.password) {
            return toast.error("Lütfen tüm alanları doldurun.")
        }

        try {
            setLoading(true)

            const res = await fetch('/api/auth/sign-up', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formdata)
            })

            const data = await res.json()

            if (data.success === false) {
                setLoading(false)
                return toast.error(data.message)
            }

            if (res.ok) {
                toast.success("Kayıt başarılı!")
                navigate('/giris-yap')
            }

        } catch (error) {
            toast.error("Bir hata oluştu. Lütfen tekrar deneyin.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full min-h-screen p-5 md:p-10 font-inter 
        flex flex-col md:flex-row items-center justify-center gap-10">

            {/* Sol taraf */}
            <div className="md:w-1/3 w-full flex flex-col items-center justify-center text-center">

                <h1 className="bg-gradient-to-br from-green-300 via-teal-500 to-green-900 
                text-white p-5 rounded-2xl text-3xl font-bold">
                    recep can
                </h1>

                <h2 className="p-5 text-lg font-bold">
                    Hesabını oluştur ve devam et.
                </h2>

                <p className="text-gray-500 text-sm max-w-sm">
                    Kişisel hesabını oluşturarak siteye giriş yapabilir
                    ve sana özel içeriklere erişebilirsin.
                </p>

            </div>

            {/* Form tarafı */}
            <div className="md:w-1/3 w-full max-w-md">

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                    <h2 className="text-2xl font-semibold text-center">
                        Kayıt Ol
                    </h2>

                    {/* Kullanıcı adı */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="username" className="text-sm font-medium">
                            Kullanıcı Adı
                        </label>

                        <input
                            type="text"
                            id="username"
                            placeholder="Kullanıcı adınızı girin"
                            value={formdata.username}
                            onChange={handleChange}
                            className="border border-gray-300 dark:border-gray-700
                            bg-transparent rounded-lg p-3 outline-none
                            focus:border-teal-500 focus:ring-1 focus:ring-teal-500
                            transition"
                        />
                    </div>

                    {/* E-posta */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium">
                            E-posta
                        </label>

                        <input
                            type="email"
                            id="email"
                            placeholder="E-posta adresinizi girin"
                            value={formdata.email}
                            onChange={handleChange}
                            className="border border-gray-300 dark:border-gray-700
                            bg-transparent rounded-lg p-3 outline-none
                            focus:border-teal-500 focus:ring-1 focus:ring-teal-500
                            transition"
                        />
                    </div>

                    {/* Şifre */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="text-sm font-medium">
                            Şifre
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                placeholder="Şifrenizi girin"
                                value={formdata.password}
                                onChange={handleChange}
                                className="w-full border border-gray-300 dark:border-gray-700
                                bg-transparent rounded-lg p-3 pr-12 outline-none
                                focus:border-teal-500 focus:ring-1 focus:ring-teal-500
                                transition"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 
                                text-gray-500 hover:text-teal-500"
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>

                    {/* Kayıt butonu */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-gradient-to-r from-green-400 via-teal-500 to-green-700
                        text-white font-semibold p-3 rounded-lg
                        hover:opacity-90 transition disabled:opacity-50"
                    >
                        {loading ? "Kaydediliyor..." : "Kayıt Ol"}
                    </button>

                    {/* OAuth */}
                    <Oauth />

                </form>

                {/* Giriş bağlantısı */}
                <div className="flex gap-2 justify-center mt-5 text-sm">
                    <span>Hesabın var mı?</span>

                    <button
                        onClick={() => navigate('/giris-yap')}
                        className="text-teal-500 font-semibold hover:underline"
                    >
                        Giriş Yap
                    </button>
                </div>

            </div>

        </div>
    )
}

export default SignUp