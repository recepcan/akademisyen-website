import React, { useEffect, useState } from "react";
import GetPosts from "../../Components/GetPosts";
import ProfilCard from "./ProfilCard";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

/*
  Renk paleti
  Lacivert  #14213D  güven, odak
  Amber     #F4B740  motivasyon, eylem çağrıları
  Yeşil     #1F6F64  gelişim, başlık vurguları
  Krem      #FBF8F1  göz yormayan zemin
*/

const TEXT_ID = "6b0b532f7380ca19a3b71f1a";

const audiences = [
  {
    id: "lgs",
    label: "LGS öğrencisi",
    title: "İlk büyük sınavına sakin ve planlı hazırlan",
    description:
      "Okul, ödev ve deneme temposu arasında neye ne zaman çalışacağını birlikte netleştiririz.",
    items: [
      "Okul programına uyumlu haftalık plan",
      "Yeni nesil sorular için okuma ve çözüm alışkanlığı",
      "Ekran süresi ve dikkat yönetimi",
      "Sınav günü heyecanıyla baş etme",
    ],
  },
  {
    id: "yks",
    label: "YKS öğrencisi",
    title: "Uzun maratonda temponu koru",
    description:
      "TYT ve AYT dengesini hedefine göre kurar, ilerlemeni düzenli olarak gözden geçiririz.",
    items: [
      "Hedef bölüme göre ders öncelikleri",
      "Deneme analizi ve eksik konu takibi",
      "Tekrar düzeni ve zaman yönetimi",
      "Tercih ve kariyer yönelimi rehberliği",
    ],
  },
  {
    id: "veli",
    label: "Veli",
    title: "Çocuğunuza baskı kurmadan destek olun",
    description:
      "Evdeki sınav gündemini gerginlikten çıkarıp iş birliğine dönüştürmek için birlikte çalışırız.",
    items: [
      "Süreç hakkında düzenli bilgilendirme",
      "Destekleyici iletişim önerileri",
      "Gerçekçi beklenti belirleme",
      "Evde verimli çalışma ortamı",
    ],
  },
];

const supportAreas = [
  {
    title: "Eğitim Koçluğu",
    description:
      "Hedef belirleme, kişiye özel çalışma programı, zaman yönetimi ve düzenli gelişim takibi.",
    accent: "bg-[#F4B740]",
  },
  {
    title: "Psikolojik Danışmanlık",
    description:
      "Sınav kaygısı, stres yönetimi, motivasyon ve kişisel gelişim süreçlerinde psikolojik destek.",
    accent: "bg-[#E07A5F]",
  },
  {
    title: "Rehberlik",
    description:
      "Akademik gelişim, mesleki yönelim, kariyer planlama ve eğitim sürecine yönelik yol gösterme.",
    accent: "bg-[#3A9D8F]",
  },
];

const steps = [
  {
    title: "Tanışma",
    description: "Seni, hedefini ve şu an zorlandığın noktaları dinlerim.",
  },
  {
    title: "Durum analizi",
    description: "Alışkanlıklarını, deneme sonuçlarını ve zamanını inceleriz.",
  },
  {
    title: "Kişisel plan",
    description: "Hayatına uyan, uygulanabilir bir çalışma düzeni kurarız.",
  },
  {
    title: "Takip ve güncelleme",
    description: "İşleyeni korur, işlemeyeni birlikte değiştiririz.",
  },
];

const sampleWeek = [
  { day: "Pzt", task: "Konu çalışması + 40 soru", color: "bg-[#F4B740]" },
  { day: "Sal", task: "Paragraf ve problem rutini", color: "bg-[#3A9D8F]" },
  { day: "Çar", task: "Eksik konu tekrarı", color: "bg-[#E07A5F]" },
  { day: "Per", task: "Konu çalışması + 40 soru", color: "bg-[#F4B740]" },
  { day: "Cum", task: "Haftalık genel tekrar", color: "bg-[#3A9D8F]" },
  { day: "Cmt", task: "Deneme sınavı ve analizi", color: "bg-[#E07A5F]" },
  { day: "Paz", task: "Dinlenme ve haftayı değerlendirme", color: "bg-slate-300" },
];

const faqs = [
  {
    question: "Eğitim koçluğu özel dersten farklı mı?",
    answer:
      "Evet. Özel ders bir dersin konularını öğretir. Eğitim koçluğu ise nasıl, ne zaman ve hangi öncelikle çalışacağına odaklanır.",
  },
  {
    question: "Çalışma programı herkese aynı mı hazırlanıyor?",
    answer:
      "Hayır. Program; hedefine, okul saatlerine, güçlü ve gelişmesi gereken yönlerine göre hazırlanır.",
  },
  {
    question: "Sınav kaygısı için de destek alabilir miyim?",
    answer:
      "Evet. Sınav kaygısı ve stres yönetimi, psikolojik danışmanlık kapsamında ele alınan konulardandır.",
  },
  {
    question: "Veliler sürece dahil oluyor mu?",
    answer:
      "Veli desteği süreci güçlendirir. Paylaşımın kapsamı, öğrencinin mahremiyeti gözetilerek birlikte belirlenir.",
  },
];

const eyebrow = "text-sm font-semibold text-[#1F6F64] dark:text-[#6FD0C0]";
const heading =
  "mt-3 text-3xl font-bold tracking-tight text-[#14213D] dark:text-white md:text-4xl";
const focusRing =
  "focus:outline-none focus-visible:ring-4 focus-visible:ring-[#3A9D8F]/60";
const primaryButton = `inline-flex items-center justify-center rounded-full bg-[#F4B740] px-7 py-4 font-bold text-[#14213D] transition hover:bg-[#FFC95C] ${focusRing}`;

function Anasayfa() {
  const [text, setText] = useState(null);
  const [activeId, setActiveId] = useState("lgs");
  const active = audiences.find((a) => a.id === activeId);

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
    <main className="min-h-screen bg-[#FBF8F1] text-slate-700 dark:bg-[#030620] dark:text-slate-200">
      {/* GİRİŞ */}
      <section className="bg-[#14213D] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold text-[#F4B740]">
              LGS ve YKS sürecinde eğitim koçluğu
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-5xl md:leading-tight lg:text-6xl lg:leading-[1.15]">
              Çok çalışmaktan önce,{" "}
              <span className="text-[#F4B740]">doğru çalışmayı</span> öğren.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Sana özel bir plan, düzenli takip ve zorlandığında yanında olan
              bir rehberle sınav sürecini yönetilebilir hâle getirelim.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/iletisim" className={primaryButton}>
                Tanışma için iletişime geç
              </Link>
              <Link
                to="/hakkinda"
                className={`inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 font-semibold transition hover:bg-white/10 ${focusRing}`}
              >
                Beni tanı
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 sm:p-7">
            <ProfilCard />
          </div>
        </div>
      </section>

      {/* KİME GÖRE */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <p className={eyebrow}>Sana nasıl yardımcı olabilirim?</p>
        <h2 className={heading}>Nereden bakıyorsun?</h2>

        <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Ziyaretçi türü">
          {audiences.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={activeId === a.id}
              onClick={() => setActiveId(a.id)}
              className={`rounded-full border px-6 py-3 font-semibold transition ${focusRing} ${
                activeId === a.id
                  ? "border-[#14213D] bg-[#14213D] text-white dark:border-[#F4B740] dark:bg-[#F4B740] dark:text-[#14213D]"
                  : "border-slate-300 hover:border-[#14213D] dark:border-white/20 dark:hover:border-white"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 rounded-[2rem] bg-white p-7 shadow-sm dark:bg-[#101A35] md:p-12 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-[#14213D] dark:text-white">
              {active.title}
            </h3>
            <p className="mt-4 leading-8">{active.description}</p>
          </div>
          <ul className="space-y-4">
            {active.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span aria-hidden="true" className="font-bold text-[#1F6F64] dark:text-[#6FD0C0]">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DESTEK ALANLARI */}
      <section className="bg-[#EEF4F1] py-20 dark:bg-[#080F27] md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <p className={eyebrow}>Destek alanları</p>
          <h2 className={heading}>Ders, duygu ve yön bir arada</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {supportAreas.map((item) => (
              <article key={item.title} className="rounded-3xl bg-white p-8 dark:bg-[#101A35]">
                <div aria-hidden="true" className={`h-2 w-14 rounded-full ${item.accent}`} />
                <h3 className="mt-6 text-xl font-bold text-[#14213D] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-3 leading-8">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SÜREÇ + ÖRNEK HAFTA */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className={eyebrow}>Süreç nasıl işler?</p>
          <h2 className={heading}>Dört adımda kendi düzenin</h2>

          <ol className="mt-10 space-y-8">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#14213D] font-bold text-[#F4B740] dark:bg-[#101A35]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#14213D] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 leading-7">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="self-start rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-[#101A35] md:p-8">
          <h3 className="text-xl font-bold text-[#14213D] dark:text-white">
            Örnek bir hafta
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Gerçek planın sana göre şekillenir.
          </p>
          <ul className="mt-6 divide-y divide-slate-100 dark:divide-white/10">
            {sampleWeek.map((row) => (
              <li key={row.day} className="flex items-center gap-4 py-4">
                <span aria-hidden="true" className={`h-8 w-1.5 shrink-0 rounded-full ${row.color}`} />
                <span className="w-10 shrink-0 font-bold text-[#14213D] dark:text-white">
                  {row.day}
                </span>
                <span>{row.task}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HAKKIMDA (panelden gelen içerik) */}
      {text && (
        <section className="mx-auto max-w-7xl px-5 pb-20 md:pb-28">
          <div
            className={`grid items-center gap-12 lg:gap-20 ${
              text.image ? "lg:grid-cols-[0.9fr_1.1fr]" : ""
            }`}
          >
            {text.image && (
              <div className="relative mx-auto w-full max-w-lg pb-4 pr-4">
                {/* Fotoğrafın arkasındaki amber blok */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-4 right-0 top-4 rounded-[2rem] bg-[#F4B740]"
                />
                <img
                  src={text.image}
                  alt="Eğitim ve danışmanlık"
                  loading="lazy"
                  className="relative aspect-[4/5] w-full rounded-[2rem] object-cover"
                />
              </div>
            )}

            <div className={text.image ? "" : "mx-auto max-w-3xl"}>
              <p className={eyebrow}>Hakkımda</p>
              <h2 className={heading}>Planın arkasında seni dinleyen biri var</h2>

              <div
                className="post-content mt-6 space-y-4 border-l-4 border-[#3A9D8F] pl-6 text-lg leading-8"
                dangerouslySetInnerHTML={{ __html: text.content || "" }}
              />

              <Link
                to="/hakkinda"
                className={`mt-9 inline-flex rounded-full bg-[#14213D] px-7 py-4 font-semibold text-white transition hover:bg-[#1F6F64] dark:bg-[#F4B740] dark:text-[#14213D] dark:hover:bg-[#FFC95C] ${focusRing}`}
              >
                Beni daha yakından tanı →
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
            <h2 className={heading}>Çalışma masana notlar</h2>
          </div>
          <Link
            to="/blog"
            className={`w-fit font-semibold text-[#1F6F64] hover:underline dark:text-[#6FD0C0] ${focusRing}`}
          >
            Tüm yazıları gör →
          </Link>
        </div>
        <GetPosts limit={3} />
      </section>

      {/* SIK SORULANLAR */}
      <section className="mx-auto max-w-3xl px-5 pb-20 md:pb-28">
        <h2 className={heading}>Sık sorulan sorular</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl bg-white p-6 dark:bg-[#101A35]">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#14213D] dark:text-white ${focusRing}`}
              >
                {faq.question}
                <span aria-hidden="true" className="text-2xl transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 leading-8">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* İLETİŞİM ÇAĞRISI */}
      <section className="px-5 pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#F4B740] px-7 py-14 text-center text-[#14213D] md:py-20">
          <h2 className="text-3xl font-bold md:text-4xl">
            İlk adım küçük olabilir.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8">
            Hedefini ve zorlandığın noktayı birkaç cümleyle yaz, nereden
            başlayacağımızı konuşalım.
          </p>
          <Link
            to="/iletisim"
            className={`mt-8 inline-flex rounded-full bg-[#14213D] px-8 py-4 font-bold text-white transition hover:bg-[#223461] ${focusRing}`}
          >
            Mesaj gönder
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Anasayfa;