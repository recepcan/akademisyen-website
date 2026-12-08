import React, { useEffect, useState } from "react";
import GetPosts from "../../Components/GetPosts";
import ProfilCard from "./ProfilCard";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const TEXT_ID = "6b0b532f7380ca19a3b71f1a";

const audiences = [
  {
    id: "lgs",
    label: "LGS öğrencisi",
    title: "İlk büyük sınavına planlı ve düzenli hazırlan",
    description:
      "Okul, ödev ve deneme temposu arasında neye, ne zaman çalışacağını birlikte belirleyelim.",
    items: [
      "Okul programına uygun haftalık çalışma planı",
      "Yeni nesil sorular için çözüm alışkanlığı",
      "Dikkat ve zaman yönetimi",
      "Deneme sonuçlarının düzenli takibi",
    ],
  },
  {
    id: "yks",
    label: "YKS öğrencisi",
    title: "Uzun hazırlık sürecinde hedefinden uzaklaşma",
    description:
      "TYT ve AYT çalışmalarını hedefine göre planlayarak ilerlemeni düzenli olarak değerlendirelim.",
    items: [
      "Hedeflerine uygun ders öncelikleri",
      "Deneme analizi ve eksik konu takibi",
      "Tekrar ve soru çözüm düzeni",
      "Zaman yönetimi ve çalışma disiplini",
    ],
  },
  {
    id: "veli",
    label: "Veli",
    title: "Çocuğunuzun eğitim sürecine doğru şekilde eşlik edin",
    description:
      "Çocuğunuzun çalışma düzenini desteklemek ve süreci daha verimli hâle getirmek için birlikte ilerleyelim.",
    items: [
      "Eğitim süreci hakkında düzenli bilgilendirme",
      "Destekleyici iletişim önerileri",
      "Gerçekçi hedef ve beklenti oluşturma",
      "Evde verimli çalışma ortamı",
    ],
  },
];

const coachingAreas = [
  {
    number: "01",
    title: "Hedef Belirleme",
    description:
      "Öğrencinin akademik hedeflerini netleştirerek ulaşılabilir ve ölçülebilir amaçlar oluşturulur.",
    accent: "bg-[#246B75]",
  },
  {
    number: "02",
    title: "Kişisel Çalışma Planı",
    description:
      "Okul programı, mevcut çalışma alışkanlıkları ve hedefler doğrultusunda uygulanabilir bir plan hazırlanır.",
    accent: "bg-[#8FAF9D]",
  },
  {
    number: "03",
    title: "Takip ve Değerlendirme",
    description:
      "Çalışma süreci düzenli olarak takip edilir, deneme sonuçları değerlendirilir ve ihtiyaçlara göre plan güncellenir.",
    accent: "bg-[#17324D]",
  },
];

const steps = [
  {
    title: "Tanışma ve hedef belirleme",
    description:
      "Öğrencinin hedeflerini, beklentilerini ve mevcut çalışma düzenini tanırız.",
  },
  {
    title: "Durum değerlendirmesi",
    description:
      "Ders çalışma alışkanlıklarını, zaman kullanımını ve deneme sonuçlarını değerlendiririz.",
  },
  {
    title: "Kişisel çalışma planı",
    description:
      "Öğrencinin günlük yaşamına uygun, gerçekçi ve uygulanabilir bir çalışma planı oluştururuz.",
  },
  {
    title: "Düzenli takip",
    description:
      "İlerlemeyi birlikte değerlendirir, ihtiyaç duyulan noktalarda çalışma planını güncelleriz.",
  },
];

const sampleWeek = [
  { day: "Pzt", task: "Konu çalışması + 40 soru", color: "bg-[#246B75]" },
  { day: "Sal", task: "Paragraf ve problem rutini", color: "bg-[#8FAF9D]" },
  { day: "Çar", task: "Eksik konu tekrarı", color: "bg-[#17324D]" },
  { day: "Per", task: "Konu çalışması + 40 soru", color: "bg-[#246B75]" },
  { day: "Cum", task: "Haftalık genel tekrar", color: "bg-[#8FAF9D]" },
  { day: "Cmt", task: "Deneme sınavı ve analizi", color: "bg-[#17324D]" },
  { day: "Paz", task: "Dinlenme ve haftayı değerlendirme", color: "bg-slate-300" },
];

const faqs = [
  {
    question: "Eğitim koçluğu özel dersten farklı mı?",
    answer:
      "Evet. Özel ders belirli bir dersin konularını öğretmeye odaklanır. Eğitim koçluğu ise öğrencinin nasıl, ne zaman ve hangi öncelikle çalışacağını planlamasına, çalışma alışkanlığı kazanmasına ve sürecini takip etmesine yardımcı olur.",
  },
  {
    question: "Çalışma programı herkese aynı mı hazırlanıyor?",
    answer:
      "Hayır. Çalışma programı öğrencinin hedefine, okul saatlerine, mevcut çalışma düzenine ve ihtiyaçlarına göre kişiye özel hazırlanır.",
  },
  {
    question: "Eğitim koçluğu sadece LGS ve YKS öğrencilerine mi yönelik?",
    answer:
      "Çalışmaların temel odağı LGS ve YKS hazırlık süreçleridir. Öğrencinin eğitim hedefleri ve ihtiyaçları doğrultusunda çalışma planı oluşturulur.",
  },
  {
    question: "Veliler eğitim koçluğu sürecine dahil oluyor mu?",
    answer:
      "Evet. Öğrencinin gelişimini desteklemek amacıyla velilerle süreç hakkında paylaşım yapılabilir. Öğrencinin ihtiyaçları ve mahremiyeti gözetilir.",
  },
  {
    question: "Eğitim koçluğu sürecine nasıl başlayabilirim?",
    answer:
      "İletişim sayfasındaki form aracılığıyla mesaj gönderebilir, eğitim koçluğu süreci hakkında bilgi alabilirsiniz.",
  },
];

const eyebrow =
  "text-sm font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]";

const heading =
  "mt-3 text-3xl font-extrabold tracking-tight text-[#17324D] dark:text-[#F1F5F9] md:text-4xl";

const focusRing =
  "focus:outline-none focus-visible:ring-4 focus-visible:ring-[#246B75]/30 dark:focus-visible:ring-[#65B8B0]/30";

const primaryButton = `inline-flex items-center justify-center rounded-xl bg-[#246B75] px-7 py-4 font-bold text-white shadow-lg shadow-[#246B75]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#1D5961] ${focusRing}`;

function Anasayfa() {
  const [text, setText] = useState(null);
  const [activeId, setActiveId] = useState("lgs");

  const active = audiences.find((a) => a.id === activeId) || audiences[0];

  useEffect(() => {
    const controller = new AbortController();

    const fetchText = async () => {
      try {
        const res = await fetch(`/api/text/getTexts?textId=${TEXT_ID}`, {
          signal: controller.signal,
        });

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.message || "İçerik yüklenemedi.");
          return;
        }

        setText(data.texts?.[0] || null);
      } catch (error) {
        if (error.name !== "AbortError") {
          toast.error("Sayfa içeriği yüklenirken bir hata oluştu.");
        }
      }
    };

    fetchText();

    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F8F5] text-[#344054] transition-colors duration-300 dark:bg-[#101C2B] dark:text-[#CBD5E1]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#17324D] text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#246B75]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#8FAF9D]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#8FAF9D]/30 bg-white/10 px-4 py-2 text-sm font-semibold text-[#C6DED1]">
              LGS ve YKS Eğitim Koçluğu
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl lg:leading-[1.15]">
              Hedefine giden yolda
              <span className="mt-2 block text-[#A8C9B5]">
                kendi düzenini oluştur.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Sana özel çalışma planı, düzenli takip ve doğru hedeflerle
              sınav hazırlık sürecini daha planlı ve verimli hâle getirelim.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/iletisim" className={primaryButton}>
                Görüşme Talep Et
                <span className="ml-2">→</span>
              </Link>

              <Link
                to="/egitim-koclugu"
                className={`inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10 ${focusRing}`}
              >
                Eğitim Koçluğunu Keşfet
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-extrabold text-[#A8C9B5]">LGS</p>
                <p className="mt-1 text-xs text-slate-300">Hazırlık süreci</p>
              </div>

              <div className="h-12 w-px bg-white/20" />

              <div>
                <p className="text-2xl font-extrabold text-[#A8C9B5]">YKS</p>
                <p className="mt-1 text-xs text-slate-300">Hazırlık süreci</p>
              </div>

              <div className="h-12 w-px bg-white/20" />

              <div>
                <p className="text-2xl font-extrabold text-[#A8C9B5]">Kişiye Özel</p>
                <p className="mt-1 text-xs text-slate-300">Çalışma planı</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-[#8FAF9D]/20" />

            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
              <ProfilCard />
            </div>
          </div>
        </div>
      </section>

      {/* HEDEF KİTLE */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="max-w-2xl">
          <p className={eyebrow}>Kimler için?</p>
          <h2 className={heading}>
            Eğitim yolculuğunda hangi noktadasın?
          </h2>
          <p className="mt-4 leading-8 text-[#344054] dark:text-[#CBD5E1]">
            Eğitim koçluğu sürecinde öğrencilerin ve velilerin ihtiyaçlarına
            göre farklı başlıklara odaklanıyoruz.
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-3"
          role="group"
          aria-label="Ziyaretçi türü"
        >
          {audiences.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={activeId === a.id}
              onClick={() => setActiveId(a.id)}
              className={`rounded-xl border px-6 py-3 font-semibold transition duration-300 ${focusRing} ${
                activeId === a.id
                  ? "border-[#246B75] bg-[#246B75] text-white shadow-lg shadow-[#246B75]/20"
                  : "border-slate-200 bg-white text-[#344054] hover:border-[#246B75] dark:border-white/10 dark:bg-[#1B2B3D] dark:text-[#CBD5E1] dark:hover:border-[#65B8B0]"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#1B2B3D] md:p-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold text-[#246B75] dark:text-[#65B8B0]">
              {active.label} için
            </span>

            <h3 className="mt-3 text-2xl font-extrabold text-[#17324D] dark:text-[#F1F5F9]">
              {active.title}
            </h3>

            <p className="mt-4 leading-8">{active.description}</p>
          </div>

          <ul className="space-y-5 lg:border-l lg:border-slate-100 lg:pl-10 dark:lg:border-white/10">
            {active.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8FAF9D]/20 font-bold text-[#246B75] dark:text-[#65B8B0]">
                  ✓
                </span>
                <span className="leading-7">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EĞİTİM KOÇLUĞU ALANLARI */}
      <section className="bg-[#EDEAE1] py-20 dark:bg-[#162638] md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className={eyebrow}>Eğitim koçluğu</p>
            <h2 className={heading}>
              Hedef belirle, planla ve gelişimini takip et.
            </h2>
            <p className="mt-4 leading-8">
              Eğitim koçluğu sürecini üç temel aşama üzerine kuruyoruz.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {coachingAreas.map((item) => (
              <article
                key={item.number}
                className="group rounded-3xl border border-white/70 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/5 dark:bg-[#1B2B3D]"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.accent} text-lg font-extrabold text-white`}
                >
                  {item.number}
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-[#17324D] dark:text-[#F1F5F9]">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8">{item.description}</p>

                <div className="mt-7 h-1 w-12 rounded-full bg-[#8FAF9D] transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/egitim-koclugu"
              className={`inline-flex items-center gap-2 font-bold text-[#246B75] transition hover:gap-4 dark:text-[#65B8B0] ${focusRing}`}
            >
              Eğitim koçluğu hakkında daha fazla bilgi
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SÜREÇ VE ÖRNEK HAFTA */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className={eyebrow}>Nasıl çalışıyoruz?</p>
          <h2 className={heading}>
            Birlikte ilerleyeceğimiz dört adım
          </h2>

          <ol className="mt-10 space-y-8">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#17324D] font-extrabold text-white shadow-lg dark:bg-[#246B75]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="text-lg font-bold text-[#17324D] dark:text-[#F1F5F9]">
                    {step.title}
                  </h3>

                  <p className="mt-2 leading-7">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="self-start rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 dark:border-white/10 dark:bg-[#1B2B3D] dark:shadow-black/10 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl font-extrabold text-[#17324D] dark:text-[#F1F5F9]">
              Örnek Haftalık Program
            </h3>

            <span className="rounded-lg bg-[#8FAF9D]/20 px-3 py-2 text-xs font-bold text-[#246B75] dark:text-[#65B8B0]">
              ÖRNEK
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Gerçek çalışma planı öğrencinin ihtiyaçlarına göre hazırlanır.
          </p>

          <ul className="mt-6 divide-y divide-slate-100 dark:divide-white/10">
            {sampleWeek.map((row) => (
              <li key={row.day} className="flex items-center gap-4 py-4">
                <span className={`h-9 w-1.5 shrink-0 rounded-full ${row.color}`} />

                <span className="w-10 shrink-0 font-bold text-[#17324D] dark:text-[#F1F5F9]">
                  {row.day}
                </span>

                <span className="text-sm sm:text-base">{row.task}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HAKKIMDA */}
      {text && (
        <section className="mx-auto max-w-7xl px-5 pb-20 md:pb-28">
          <div
            className={`grid items-center gap-12 lg:gap-20 ${
              text.image ? "lg:grid-cols-[0.9fr_1.1fr]" : ""
            }`}
          >
            {text.image && (
              <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-6">
                {/* Fotoğrafın arkasındaki oval dekoratif alan */}
                <div
                  aria-hidden="true"
                  className="absolute h-[90%] w-[78%] translate-x-4 translate-y-4 rounded-[48%] bg-[#8FAF9D]/70"
                />

                {/* Hafif oval profil fotoğrafı */}
                <div className="relative h-[420px] w-[310px] max-w-full overflow-hidden rounded-[48%] border-[7px] border-white shadow-xl dark:border-[#1B2B3D] sm:h-[470px] sm:w-[340px]">
                  <img
                    src={text.image}
                    alt="Eğitim koçluğu"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}

            <div className={text.image ? "" : "mx-auto max-w-3xl"}>
              <p className={eyebrow}>Hakkımda</p>

              <h2 className={heading}>
                Eğitim yolculuğunda birlikte ilerleyelim.
              </h2>

              <div
                className="post-content mt-6 space-y-4 border-l-4 border-[#246B75] pl-6 text-base leading-8 dark:border-[#65B8B0]"
                dangerouslySetInnerHTML={{ __html: text.content || "" }}
              />

              <Link
                to="/hakkinda"
                className={`mt-9 inline-flex items-center gap-2 rounded-xl bg-[#17324D] px-7 py-4 font-bold text-white transition hover:bg-[#246B75] dark:bg-[#246B75] dark:hover:bg-[#2C7D87] ${focusRing}`}
              >
                Beni Daha Yakından Tanı
                <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* BLOG */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:pb-28">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>Blog</p>
            <h2 className={heading}>
              Öğrenme ve gelişim üzerine notlar
            </h2>
            <p className="mt-3 max-w-xl leading-7">
              Sınav hazırlığı, verimli çalışma ve akademik gelişim üzerine
              faydalı içerikleri keşfet.
            </p>
          </div>

          <Link
            to="/blog"
            className={`w-fit font-bold text-[#246B75] transition hover:translate-x-1 dark:text-[#65B8B0] ${focusRing}`}
          >
            Tüm yazıları gör →
          </Link>
        </div>

        <GetPosts limit={3} />
      </section>

      {/* SIK SORULAN SORULAR */}
      <section className="bg-[#EDEAE1] px-5 py-20 dark:bg-[#162638] md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className={eyebrow}>Merak edilenler</p>
            <h2 className={heading}>Sık Sorulan Sorular</h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm transition open:shadow-md dark:border-white/10 dark:bg-[#1B2B3D]"
              >
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#17324D] dark:text-[#F1F5F9] ${focusRing}`}
                >
                  {faq.question}

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8FAF9D]/20 text-xl text-[#246B75] transition group-open:rotate-45 dark:text-[#65B8B0]">
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 leading-8 dark:border-white/10">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* İLETİŞİM ÇAĞRISI */}
      <section className="px-5 py-20 md:py-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#17324D] px-7 py-14 text-center text-white shadow-xl md:px-12 md:py-20">
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#246B75]/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#8FAF9D]/20 blur-3xl" />

          <div className="relative">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#A8C9B5]">
              İlk adımı at
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Hedeflerine birlikte ulaşalım.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Eğitim koçluğu süreci hakkında bilgi almak ve tanışmak için
              benimle iletişime geçebilirsin.
            </p>

            <Link
              to="/iletisim"
              className={`mt-9 inline-flex items-center justify-center rounded-xl bg-[#8FAF9D] px-8 py-4 font-extrabold text-[#17324D] transition duration-300 hover:-translate-y-1 hover:bg-[#A8C9B5] ${focusRing}`}
            >
              İletişime Geç
              <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Anasayfa;