import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTextById } from '../../redux/textsSlice'
import Loading from '../../Components/Loading'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

function Iletisim() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    telefon: '',
    iletisim: 'Telefon',
    message: ''
  })

  const [sending, setSending] = useState(false)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { textByIdError, textByIdLoading, textById } = useSelector(
    state => state.texts
  )

  const textId = '6b0b50fe7380ca19a3b71f19'

  useEffect(() => {
    dispatch(fetchTextById(textId))
  }, [dispatch])

  const handleChange = (e) => {
    const { id, value } = e.target

    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { email, name, message } = formData

    if (!name.trim() || !email.trim() || !message.trim()) {
      return toast.error('Lütfen zorunlu alanları doldurun.')
    }

    if (sending) return

    try {
      setSending(true)

      const res = await fetch('/api/contact/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const contentType = res.headers.get('content-type')

      if (!contentType?.includes('application/json')) {
        throw new Error('Sunucudan geçerli bir yanıt alınamadı.')
      }

      const data = await res.json()

      if (!res.ok || data.success === false) {
        throw new Error(data.message || 'Mesajınız gönderilemedi.')
      }

      toast.success(data.message || 'Mesajınız başarıyla iletildi.')

      setFormData({
        name: '',
        email: '',
        telefon: '',
        iletisim: 'Telefon',
        message: ''
      })

      navigate('/')
    } catch (error) {
      toast.error(error.message || 'Bir hata oluştu. Lütfen tekrar deneyin.')
    } finally {
      setSending(false)
    }
  }

  if (textByIdLoading) return <Loading />

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-[#f9faf9] px-4 py-3.5 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 dark:border-white/10 dark:bg-[#080f27] dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-[#101a35]"

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#102b3f] dark:text-slate-200"

  return (
    <main className="min-h-screen w-full bg-[#f7f8f6] text-slate-800 transition-colors duration-300 dark:bg-[#030620] dark:text-slate-100">

      {/* SAYFA BAŞLIĞI */}
      <section className="relative overflow-hidden bg-[#102b3f] px-5 py-16 text-white sm:py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">
          <span className="mb-4 inline-block rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-medium text-teal-200">
            İletişime geçin
          </span>

          <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Birlikte İlk Adımı Atalım
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Sorularınız, görüşleriniz veya destek almak istediğiniz konular
            için benimle iletişime geçebilirsiniz. Size yardımcı olmaktan
            memnuniyet duyarım.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-teal-400" />
        </div>
      </section>

      {/* İLETİŞİM İÇERİĞİ */}
      <section className="mx-auto w-full max-w-7xl px-5 py-12 transition-colors duration-300 sm:px-8 sm:py-16">

        <div className="grid overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-[#102b3f]/5 dark:border-white/10 dark:bg-[#101a35] dark:shadow-black/20 lg:grid-cols-12">

          {/* FORM ALANI */}
          <div className="px-6 py-9 sm:px-10 sm:py-12 lg:col-span-7 lg:px-12">

            <div className="mb-9">
              <span className="text-sm font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                Mesajınızı bekliyorum
              </span>

              <h2 className="mt-3 text-2xl font-extrabold text-[#102b3f] dark:text-white sm:text-3xl">
                Benimle İletişime Geçin
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 dark:text-slate-400 sm:text-base">
                Aşağıdaki formu doldurarak bana ulaşabilirsiniz.
                İletişim tercihinizi belirtmeyi unutmayın.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* AD SOYAD */}
              <div>
                <label htmlFor="name" className={labelClass}>
                  Ad Soyad <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  id="name"
                  placeholder="Adınızı ve soyadınızı girin"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className={inputClass}
                />
              </div>

              {/* E-POSTA VE TELEFON */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label htmlFor="email" className={labelClass}>
                    E-posta Adresi <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    id="email"
                    placeholder="ornek@mail.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="telefon" className={labelClass}>
                    Telefon Numarası
                  </label>

                  <input
                    type="tel"
                    id="telefon"
                    placeholder="05XX XXX XX XX"
                    value={formData.telefon}
                    onChange={handleChange}
                    autoComplete="tel"
                    className={inputClass}
                  />
                </div>

              </div>

              {/* İLETİŞİM TERCİHİ */}
              <div>
                <label htmlFor="iletisim" className={labelClass}>
                  Sizinle Nasıl İletişim Kurmamı İstersiniz?
                </label>

                <select
                  id="iletisim"
                  value={formData.iletisim}
                  onChange={handleChange}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="Telefon">Telefon</option>
                  <option value="E-Mail">E-posta</option>
                </select>
              </div>

              {/* MESAJ */}
              <div>
                <label htmlFor="message" className={labelClass}>
                  Mesajınız <span className="text-red-500">*</span>
                </label>

                <textarea
                  id="message"
                  placeholder="Size nasıl yardımcı olabilirim?"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className={`${inputClass} resize-y leading-7`}
                />
              </div>

              {/* GÖNDER BUTONU */}
              <button
                type="submit"
                disabled={sending}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#102b3f] px-6 py-4 font-bold text-white shadow-lg shadow-[#102b3f]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {sending ? 'Gönderiliyor...' : 'Mesajımı Gönder'}

                {!sending && (
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                )}
              </button>

              <p className="text-center text-xs leading-6 text-gray-400 dark:text-slate-500">
                <span className="text-red-500">*</span> ile belirtilen alanların
                doldurulması zorunludur.
              </p>

            </form>
          </div>

          {/* SAĞ BİLGİLENDİRME ALANI */}
          <div className="relative flex flex-col overflow-hidden bg-[#102b3f] px-6 py-10 text-white sm:px-10 sm:py-12 lg:col-span-5 lg:px-10">

            <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

            <div className="relative flex h-full flex-col">

              <span className="text-sm font-bold uppercase tracking-wider text-teal-300">
                İletişim ve bilgi
              </span>

              <h2 className="mt-3 text-2xl font-extrabold leading-snug sm:text-3xl">
                Sizin İçin Buradayım.
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-300">
                Her gelişim yolculuğu bir adımla başlar. İhtiyaçlarınızı,
                merak ettiklerinizi ve görüşlerinizi paylaşmak için
                benimle iletişime geçebilirsiniz.
              </p>

              <div className="my-8 h-px w-full bg-white/10" />

              {textByIdError ? (
                <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-sm leading-7 text-gray-300">
                  İletişim bilgileri şu anda yüklenemiyor. Lütfen daha sonra
                  tekrar deneyin.
                </div>
              ) : textById?.content ? (
                <div
                  className="post-content flex-1 text-sm leading-8 text-gray-200 [&_a]:break-all [&_a]:font-semibold [&_a]:text-teal-300 [&_a]:underline [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_p]:mb-4 [&_strong]:font-bold [&_ul]:ml-5 [&_ul]:list-disc"
                  dangerouslySetInnerHTML={{ __html: textById.content }}
                />
              ) : (
                <div className="flex-1 text-sm leading-7 text-gray-300">
                  İletişim bilgilerim yakında burada yer alacaktır.
                </div>
              )}

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-400/15 text-xl text-teal-300">
                    ✦
                  </div>

                  <h3 className="font-bold text-white">
                    Birlikte ilerleyelim.
                  </h3>
                </div>

                <p className="text-sm leading-7 text-gray-300">
                  Doğru iletişim, güvene dayalı bir başlangıcın ilk adımıdır.
                  Mesajınızı iletin, birlikte değerlendirelim.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* ALT BİLGİLENDİRME */}
        <div className="mt-8 text-center">
          <p className="text-sm leading-7 text-gray-500 dark:text-slate-400">
            Mesajınızı ilettiğiniz için teşekkür ederim.
          </p>
        </div>

      </section>
    </main>
  )
}

export default Iletisim