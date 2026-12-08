import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTextById } from "../../redux/textsSlice";
import Loading from "../../Components/Loading";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaMapMarkedAlt,
  FaArrowRight,
  FaEnvelope,
  FaRegCommentDots,
  FaGraduationCap,
} from "react-icons/fa";

function Iletisim() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    telefon: "",
    iletisim: "Telefon",
    message: "",
  });

  const [sending, setSending] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { textByIdError, textByIdLoading, textById } = useSelector(
    (state) => state.texts
  );

  const textId = "6b0b50fe7380ca19a3b71f19";

  useEffect(() => {
    dispatch(fetchTextById(textId));
  }, [dispatch]);

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, name, message } = formData;

    if (!name.trim() || !email.trim() || !message.trim()) {
      return toast.error("Lütfen zorunlu alanları doldurun.");
    }

    if (sending) return;

    try {
      setSending(true);

      const res = await fetch("/api/contact/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const contentType = res.headers.get("content-type");

      if (!contentType?.includes("application/json")) {
        throw new Error("Sunucudan geçerli bir yanıt alınamadı.");
      }

      const data = await res.json();

      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Mesajınız gönderilemedi.");
      }

      toast.success(data.message || "Mesajınız başarıyla iletildi.");

      setFormData({
        name: "",
        email: "",
        telefon: "",
        iletisim: "Telefon",
        message: "",
      });

      navigate("/");
    } catch (error) {
      toast.error(error.message || "Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setSending(false);
    }
  };

  if (textByIdLoading) return <Loading />;

  const inputClass =
    "w-full rounded-xl border border-[#EDEAE1] bg-[#F7F8F5] px-4 py-3.5 text-sm text-[#344054] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-[#8FAF9D] focus:border-[#246B75] focus:bg-white focus:ring-4 focus:ring-[#246B75]/10 dark:border-white/10 dark:bg-[#101C2B] dark:text-white dark:placeholder:text-slate-500 dark:hover:border-white/20 dark:focus:border-[#65B8B0] dark:focus:bg-[#1B2B3D]";

  const labelClass =
    "mb-2.5 block text-sm font-semibold text-[#17324D] dark:text-slate-200";

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F8F5] text-[#344054] transition-colors duration-300 dark:bg-[#101C2B] dark:text-[#CBD5E1]">

     {/* HERO */}
<section className="relative isolate overflow-hidden bg-[#17324D]">

  {/* Beyaz noktalı arka plan */}
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.25]"
    style={{
      backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
      backgroundSize: "22px 22px",
    }}
  />

  {/* Sağ üst beyaz dairesel desenler */}
  <div className="pointer-events-none absolute -right-48 -top-64 h-[650px] w-[650px] rounded-full border border-white/40" />

  <div className="pointer-events-none absolute -right-36 -top-52 h-[550px] w-[550px] rounded-full border border-white/35" />

  <div className="pointer-events-none absolute -right-24 -top-40 h-[450px] w-[450px] rounded-full border border-white/30" />

  <div className="pointer-events-none absolute -right-12 -top-28 h-[350px] w-[350px] rounded-full border border-white/25" />

  {/* Sol alt ışık efekti */}
  <div className="pointer-events-none absolute -bottom-52 -left-40 h-[600px] w-[600px] rounded-full bg-[#246B75]/35 blur-[100px]" />

  {/* Sağ orta ışık efekti */}
  <div className="pointer-events-none absolute right-[15%] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#8FAF9D]/10 blur-[100px]" />

  {/* İçerik */}
  <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-20 sm:px-8 sm:pb-36 sm:pt-24">

    <div className="max-w-3xl">

      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8FAF9D]/30 bg-[#8FAF9D]/15 px-4 py-2 text-sm font-semibold text-[#B8D0C0]">
        <FaRegCommentDots />
        İletişim
      </div>

      <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
        Bazen her şey
        <span className="block text-[#8FAF9D]">
          bir mesajla başlar.
        </span>
      </h1>

      <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
        Eğitim koçluğu hakkında merak ettiklerinizi, beklentilerinizi
        ve sorularınızı paylaşmak için benimle iletişime geçebilirsiniz.
        Eğitim yolculuğunuz için ilk adımı birlikte atalım.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-300">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#8FAF9D]" />
          Öğrenci odaklı yaklaşım
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#8FAF9D]" />
          Hedefe yönelik planlama
        </div>
      </div>

    </div>
  </div>

  {/* Alt geçiş */}
  <div className="absolute bottom-0 left-0 h-12 w-full rounded-t-[50%] bg-[#F7F8F5] dark:bg-[#101C2B]" />

</section>

      {/* ANA İÇERİK */}
      <section className="relative z-10 mx-auto -mt-4 w-full max-w-7xl px-5 pb-20 sm:px-8">

        <div className="grid items-stretch gap-7 lg:grid-cols-12">

          {/* İLETİŞİM FORMU */}
          <div className="rounded-3xl border border-[#EDEAE1] bg-white p-6 shadow-xl shadow-[#17324D]/5 transition-colors duration-300 dark:border-white/10 dark:bg-[#1B2B3D] dark:shadow-black/20 sm:p-9 lg:col-span-7 lg:p-11">

            <div className="mb-9">

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8FAF9D]/20 text-xl text-[#246B75] dark:text-[#65B8B0]">
                <FaEnvelope />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
                Mesajınızı bekliyorum
              </span>

              <h2 className="mt-3 text-2xl font-extrabold text-[#17324D] dark:text-white sm:text-3xl">
                İletişim Formu
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#344054] dark:text-slate-400">
                Formu doldurarak eğitim koçluğu hakkında bilgi alabilir,
                sorularınızı ve görüşlerinizi iletebilirsiniz.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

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

              <div>
                <label htmlFor="iletisim" className={labelClass}>
                  İletişim Tercihi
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

              <div>
                <label htmlFor="message" className={labelClass}>
                  Mesajınız <span className="text-red-500">*</span>
                </label>

                <textarea
                  id="message"
                  placeholder="Eğitim koçluğu hakkında merak ettiklerinizi yazabilirsiniz."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className={`${inputClass} resize-y leading-7`}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#17324D] px-6 py-4 font-bold text-white shadow-lg shadow-[#17324D]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#246B75] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:bg-[#246B75] dark:hover:bg-[#2D818B]"
              >
                {sending ? "Gönderiliyor..." : "Mesajımı Gönder"}

                {!sending && (
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                )}
              </button>

              <p className="text-center text-xs text-slate-400 dark:text-slate-500">
                <span className="text-red-500">*</span> ile belirtilen alanların
                doldurulması zorunludur.
              </p>

            </form>
          </div>

          {/* BİLGİLENDİRME KARTI */}
          <div className="relative overflow-hidden rounded-3xl bg-[#17324D] p-7 text-white shadow-xl shadow-[#17324D]/10 sm:p-9 lg:col-span-5 lg:p-10">

            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8FAF9D]/15 blur-3xl" />
            <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#246B75]/20 blur-3xl" />

            <div className="relative flex h-full flex-col">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8FAF9D]/15 text-2xl text-[#8FAF9D]">
                <FaGraduationCap />
              </div>

              <span className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#8FAF9D]">
                Birlikte ilerleyelim
              </span>

              <h2 className="mt-3 text-3xl font-extrabold leading-snug sm:text-4xl">
                Eğitim yolculuğuna birlikte yön verelim.
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-300">
                Her öğrencinin öğrenme süreci ve hedefleri farklıdır.
                Beklentilerinizi ve ihtiyaçlarınızı paylaşarak size uygun
                eğitim koçluğu süreci hakkında bilgi alabilirsiniz.
              </p>

              <div className="my-8 h-px bg-white/10" />

              <h3 className="mb-5 text-lg font-bold">
                İletişim Bilgileri
              </h3>

              {textByIdError ? (
                <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-sm leading-7 text-slate-300">
                  İletişim bilgileri şu anda yüklenemiyor.
                  Lütfen daha sonra tekrar deneyin.
                </div>
              ) : textById?.content ? (
                <div
                  className="post-content flex-1 text-sm leading-8 text-slate-200 [&_a]:break-all [&_a]:font-semibold [&_a]:text-[#8FAF9D] [&_a]:underline [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_p]:mb-4 [&_strong]:font-bold [&_ul]:ml-5 [&_ul]:list-disc"
                  dangerouslySetInnerHTML={{ __html: textById.content }}
                />
              ) : (
                <div className="flex-1 text-sm leading-7 text-slate-300">
                  İletişim bilgilerim yakında burada yer alacaktır.
                </div>
              )}

              <div className="mt-9 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8FAF9D]/15 text-[#8FAF9D]">
                    <FaRegCommentDots />
                  </div>

                  <div>
                    <h3 className="font-bold">İlk adımı atın.</h3>
                    <p className="mt-1 text-xs text-slate-300">
                      Sorularınızı iletin, birlikte değerlendirelim.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* KONUM */}
        <div className="mt-20">

          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
                Bizi nerede bulabilirsiniz?
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#17324D] dark:text-white sm:text-4xl">
                Konumumuz
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#344054] dark:text-slate-400">
                Ofis konumuna ilişkin güncel bilgiler burada yer almaktadır.
              </p>
            </div>

            <div className="hidden h-px flex-1 bg-[#EDEAE1] dark:bg-white/10 sm:mb-3 sm:ml-10 sm:block" />

          </div>

          <div className="grid overflow-hidden rounded-3xl border border-[#EDEAE1] bg-white shadow-lg shadow-[#17324D]/5 dark:border-white/10 dark:bg-[#1B2B3D] dark:shadow-black/20 md:grid-cols-3">

            <div className="flex flex-col justify-center p-7 sm:p-10 md:col-span-1">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8FAF9D]/20 text-2xl text-[#246B75] dark:text-[#65B8B0]">
                <FaMapMarkerAlt />
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-[#246B75] dark:text-[#65B8B0]">
                Türkiye
              </span>

              <h3 className="mt-2 text-3xl font-extrabold text-[#17324D] dark:text-white">
                Sakarya
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#344054] dark:text-slate-400">
                Şimdilik harita üzerinde Sakarya il merkezi gösterilmektedir.
                Kesin ofis adresi belirlendiğinde konum bilgisi güncellenecektir.
              </p>

              <div className="my-6 h-px w-full bg-[#EDEAE1] dark:bg-white/10" />

              <div className="flex items-center gap-3 text-sm font-medium text-[#344054] dark:text-slate-300">
                <FaMapMarkedAlt className="shrink-0 text-lg text-[#246B75] dark:text-[#65B8B0]" />
                Sakarya il merkezi
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Sakarya%2C%20T%C3%BCrkiye"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-3 rounded-xl bg-[#17324D] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#246B75] dark:bg-[#246B75] dark:hover:bg-[#2D818B]"
              >
                Haritada Görüntüle
                <FaArrowRight />
              </a>

            </div>

            <div className="relative min-h-[300px] overflow-hidden md:col-span-2 md:min-h-[400px]">
              <iframe
                title="Sakarya konum haritası"
                src="https://maps.google.com/maps?q=Sakarya%2C%20T%C3%BCrkiye&t=&z=11&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, position: "absolute", inset: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>

        {/* ALT MESAJ */}
        <div className="mt-14 flex flex-col items-center justify-center gap-3 border-t border-[#EDEAE1] pt-9 text-center dark:border-white/10">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8FAF9D]/20 text-[#246B75] dark:text-[#65B8B0]">
            <FaRegCommentDots />
          </div>

          <p className="text-sm font-medium text-[#344054] dark:text-slate-400">
            İletişime geçtiğiniz için teşekkür ederim.
          </p>

        </div>

      </section>
    </main>
  );
}

export default Iletisim;