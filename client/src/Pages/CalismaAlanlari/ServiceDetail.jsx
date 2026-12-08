import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ServiceDetail() {
  const { serviceId } = useParams();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/service/getservices?serviceId=${serviceId}`
        );

        if (!response.ok) {
          throw new Error("İçerik yüklenemedi.");
        }

        const data = await response.json();

        const services = Array.isArray(data)
          ? data
          : data?.services || [];

        if (services.length === 0) {
          throw new Error("Aradığınız içerik bulunamadı.");
        }

        setService(services[0]);
      } catch (err) {
        setError(err.message || "Bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [serviceId]);

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F7F8F5] dark:bg-[#101C2B]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#8FAF9D]/30 border-t-[#246B75] dark:border-t-[#65B8B0]" />
      </main>
    );
  }

  if (error || !service) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F8F5] px-5 text-center dark:bg-[#101C2B]">
        <span className="text-5xl">📚</span>

        <h2 className="mt-5 text-2xl font-bold text-[#17324D] dark:text-[#F1F5F9]">
          İçerik bulunamadı.
        </h2>

        <p className="mt-3 text-[#667085] dark:text-[#CBD5E1]">
          {error}
        </p>

        <Link
          to="/calisma-alanlari"
          className="mt-7 rounded-xl bg-[#17324D] px-6 py-3 font-bold text-white transition hover:bg-[#246B75]"
        >
          Eğitim Koçluğu Sayfasına Dön
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F8F5] text-[#344054] dark:bg-[#101C2B] dark:text-[#CBD5E1]">
      {/* HERO */}
      <section className="bg-[#17324D] py-16 text-white md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <Link
            to="/calisma-alanlari"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#A9CBB8] transition hover:text-white"
          >
            <span>←</span>
            Eğitim Koçluğuna Dön
          </Link>

          <span className="mt-10 block text-sm font-bold uppercase tracking-[0.18em] text-[#A9CBB8]">
            Eğitim Koçluğu
          </span>

          <h1 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
            {service.title}
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-slate-300">
            Eğitim yolculuğunda hedeflerine yönelik planlı ve bilinçli
            adımlar atmana yardımcı olacak detayları keşfet.
          </p>
        </div>
      </section>

      {/* İÇERİK */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        {service.image && (
          <div className="mb-12 overflow-hidden rounded-3xl shadow-sm">
            <img
              src={service.image}
              alt={service.title}
              className="max-h-[500px] w-full object-cover"
            />
          </div>
        )}

        <article
          className="service-content break-words rounded-3xl border border-[#8FAF9D]/30 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#1B2B3D] sm:p-10 md:p-12"
          dangerouslySetInnerHTML={{
            __html: service.content || "",
          }}
        />

        <div className="mt-12 rounded-3xl bg-[#EDEAE1] p-8 text-center dark:bg-[#1B2B3D] md:p-12">
          <h2 className="text-2xl font-bold text-[#17324D] dark:text-[#F1F5F9]">
            Bu süreç hakkında bilgi almak ister misin?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#667085] dark:text-[#CBD5E1]">
            Eğitim koçluğu süreci ve öğrencinin ihtiyaçları hakkında
            detaylı bilgi almak için benimle iletişime geçebilirsin.
          </p>

          <Link
            to="/iletisim"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#17324D] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#246B75]"
          >
            İletişime Geç
            <span>→</span>
          </Link>
        </div>
      </section>

      <style>{`
        .service-content p {
          margin-bottom: 1rem;
          line-height: 2;
        }

        .service-content h1,
        .service-content h2,
        .service-content h3 {
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
          font-weight: 700;
          color: #17324D;
        }

        .dark .service-content h1,
        .dark .service-content h2,
        .dark .service-content h3 {
          color: #F1F5F9;
        }

        .service-content ul,
        .service-content ol {
          margin: 1rem 0;
          padding-left: 1.5rem;
        }

        .service-content ul {
          list-style-type: disc;
        }

        .service-content ol {
          list-style-type: decimal;
        }

        .service-content li {
          margin-bottom: 0.5rem;
        }

        .service-content a {
          color: #246B75;
          text-decoration: underline;
        }

        .dark .service-content a {
          color: #65B8B0;
        }

        .service-content blockquote {
          margin: 1rem 0;
          border-left: 4px solid #8FAF9D;
          padding-left: 1rem;
        }
      `}</style>
    </main>
  );
}

export default ServiceDetail;