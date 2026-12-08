import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchServices } from "../../redux/servicesSlice";

const supportAreas = [
  {
    number: "01",
    title: "Hedef Belirleme",
    description:
      "Öğrencinin ilgi alanlarını, mevcut durumunu ve ulaşmak istediği hedefleri değerlendirerek gerçekçi ve ulaşılabilir hedefler belirlemesine yardımcı olunur.",
    icon: "🎯",
  },
  {
    number: "02",
    title: "Kişisel Çalışma Planı",
    description:
      "Öğrencinin okul programı, günlük sorumlulukları ve akademik ihtiyaçları dikkate alınarak kendisine uygun bir çalışma düzeni oluşturulur.",
    icon: "📚",
  },
  {
    number: "03",
    title: "Zaman Yönetimi",
    description:
      "Zamanı daha verimli kullanma, öncelikleri belirleme ve günlük çalışma sürecini planlama becerilerinin geliştirilmesi desteklenir.",
    icon: "⏱️",
  },
  {
    number: "04",
    title: "Sınav Sürecini Yönetme",
    description:
      "LGS ve YKS hazırlık sürecinde çalışma düzeninin oluşturulması, sınav takviminin takip edilmesi ve öğrencinin ihtiyaçlarının değerlendirilmesi amaçlanır.",
    icon: "📝",
  },
  {
    number: "05",
    title: "Düzenli Takip",
    description:
      "Belirlenen çalışma planının uygulanma durumu düzenli olarak değerlendirilir. İhtiyaç duyulduğunda plan üzerinde güncellemeler yapılır.",
    icon: "📈",
  },
  {
    number: "06",
    title: "Motivasyon ve Sorumluluk",
    description:
      "Öğrencinin kendi öğrenme sürecinde sorumluluk alması, çalışma alışkanlığı kazanması ve hedeflerine yönelik istikrarlı ilerlemesi desteklenir.",
    icon: "🌱",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Tanışma ve Tanıma",
    description:
      "Öğrencinin akademik durumu, hedefleri, çalışma alışkanlıkları ve ihtiyaçları değerlendirilir.",
  },
  {
    number: "02",
    title: "Planlama",
    description:
      "Öğrencinin günlük yaşamına ve hedeflerine uygun kişisel bir çalışma planı hazırlanır.",
  },
  {
    number: "03",
    title: "Uygulama ve Takip",
    description:
      "Hazırlanan plan doğrultusunda çalışmalar yürütülür ve ilerleme düzenli olarak takip edilir.",
  },
  {
    number: "04",
    title: "Değerlendirme",
    description:
      "Çalışma süreci gözden geçirilir, gelişim alanları belirlenir ve gerekli düzenlemeler yapılır.",
  },
];

const audiences = [
  {
    title: "LGS Hazırlık Süreci",
    description:
      "Ortaokul öğrencilerinin sınav hazırlık sürecini planlamalarına, ders çalışma alışkanlığı kazanmalarına ve hedeflerine yönelik düzenli ilerlemelerine destek olunur.",
    tag: "8. Sınıf Öğrencileri",
    icon: "🎓",
  },
  {
    title: "YKS Hazırlık Süreci",
    description:
      "Üniversite sınavına hazırlanan öğrencilerin zaman yönetimi, çalışma programı oluşturma ve sınav hazırlık sürecini takip etme becerileri desteklenir.",
    tag: "TYT ve AYT",
    icon: "📖",
  },
  {
    title: "Velilere Yönelik Rehberlik",
    description:
      "Velilerin çocuklarının akademik hazırlık sürecini daha sağlıklı takip edebilmeleri ve destekleyici bir çalışma ortamı oluşturabilmeleri hedeflenir.",
    tag: "Aile Desteği",
    icon: "🤝",
  },
];

const faqs = [
  {
    question: "Eğitim koçluğu kimler için uygundur?",
    answer:
      "Eğitim koçluğu; çalışma düzeni oluşturmakta zorlanan, hedeflerini netleştirmek isteyen, zamanını daha verimli kullanmayı amaçlayan ve LGS veya YKS hazırlık sürecinde desteğe ihtiyaç duyan öğrenciler için uygundur.",
  },
  {
    question: "Eğitim koçluğu yalnızca sınava hazırlanan öğrencilere mi yöneliktir?",
    answer:
      "Hayır. Eğitim koçluğu yalnızca sınav hazırlığıyla sınırlı değildir. Öğrencinin akademik gelişimini desteklemek, çalışma alışkanlıklarını geliştirmek ve kendi öğrenme sürecinde sorumluluk kazanmasına yardımcı olmak amacıyla da yürütülebilir.",
  },
  {
    question: "Çalışma programı her öğrenci için aynı mıdır?",
    answer:
      "Hayır. Her öğrencinin akademik durumu, hedefleri, günlük yaşamı ve ihtiyaçları farklıdır. Bu nedenle çalışma programı öğrencinin bireysel koşulları dikkate alınarak hazırlanır.",
  },
  {
    question: "Eğitim koçluğu sürecinde veliler bilgilendirilir mi?",
    answer:
      "Öğrencinin gelişim sürecinde velilerle gerekli bilgilendirmeler ve iş birlikleri yürütülebilir. Böylece öğrencinin çalışma ortamının evde de desteklenmesi amaçlanır.",
  },
];

function CalismaAlanlari() {
  const dispatch = useDispatch();

  const {
    data: serviceData,
    loading,
    error,
  } = useSelector((state) => state.services);

  // API yanıtı { services: [...] } veya doğrudan dizi olabilir.
  const services = Array.isArray(serviceData)
    ? serviceData
    : serviceData?.services || [];

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F8F5] text-[#344054] transition-colors duration-300 dark:bg-[#101C2B] dark:text-[#CBD5E1]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#17324D] py-20 text-white md:py-28">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#246B75]/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#8FAF9D]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold tracking-wide text-[#B9D8CC]">
              EĞİTİM KOÇLUĞU
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              Hedeflerine giden yolda
              <span className="block text-[#A9CBB8]">
                birlikte ilerleyelim.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Her öğrencinin öğrenme yolculuğu farklıdır. Kendine uygun bir
              çalışma düzeni oluşturmak, hedeflerini belirlemek ve gelişimini
              takip etmek için sana eşlik ediyorum.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/iletisim"
                className="rounded-xl bg-[#8FAF9D] px-8 py-4 font-bold text-[#17324D] transition hover:-translate-y-1 hover:bg-[#A8C5B3]"
              >
                İletişime Geç
                <span className="ml-2">→</span>
              </Link>

              <a
                href="#surec"
                className="rounded-xl border border-white/25 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Süreci Keşfet
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EĞİTİM KOÇLUĞU NEDİR? */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
            Birlikte Daha Planlı
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#17324D] dark:text-[#F1F5F9] md:text-4xl">
            Eğitim koçluğu nedir?
          </h2>

          <div className="mt-6 space-y-5 leading-8 text-[#667085] dark:text-[#CBD5E1]">
            <p>
              Eğitim koçluğu, öğrencinin akademik hedeflerini belirlemesine,
              kendisine uygun çalışma alışkanlıkları geliştirmesine ve
              öğrenme sürecini daha planlı yönetmesine yardımcı olan bir
              destek sürecidir.
            </p>

            <p>
              Bu süreçte öğrencinin yalnızca ne kadar çalıştığına değil,
              nasıl çalıştığına, zamanını nasıl kullandığına ve belirlediği
              hedeflere ne ölçüde ilerlediğine de odaklanılır.
            </p>

            <p>
              Amaç, öğrencinin kendi potansiyelini tanımasına ve eğitim
              yolculuğunda daha bilinçli, düzenli ve sorumluluk sahibi
              adımlar atmasına destek olmaktır.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#8FAF9D]/40 bg-[#EDEAE1] p-5 dark:border-[#65B8B0]/20 dark:bg-[#1B2B3D]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#8FAF9D]/30 text-2xl">
              🌱
            </div>

            <p className="text-sm font-medium leading-6 text-[#344054] dark:text-[#CBD5E1]">
              Her öğrencinin ihtiyaçları farklıdır. Bu nedenle süreç,
              öğrencinin bireysel özellikleri dikkate alınarak planlanır.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#8FAF9D]/30 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-[#8FAF9D]/30 bg-[#EDEAE1] p-7 shadow-sm dark:border-white/10 dark:bg-[#1B2B3D] md:p-10">
            <div className="grid grid-cols-2 gap-4">
              {[
                ["🎯", "Hedef Odaklılık"],
                ["📅", "Planlı Çalışma"],
                ["📈", "Gelişim Takibi"],
                ["🤝", "Sürekli İş Birliği"],
              ].map(([icon, title]) => (
                <div
                  key={title}
                  className="flex min-h-36 flex-col justify-between rounded-2xl border border-white/70 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#22364B]"
                >
                  <span className="text-3xl">{icon}</span>

                  <h3 className="font-bold text-[#17324D] dark:text-[#F1F5F9]">
                    {title}
                  </h3>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl bg-[#17324D] p-6 text-white">
              <p className="text-sm font-medium text-[#A9CBB8]">
                EĞİTİM YOLCULUĞUNDA
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                Küçük adımlar, düzenli ilerleme.
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Önemli olan yalnızca hedefe ulaşmak değil, bu süreçte
                sürdürülebilir alışkanlıklar kazanmaktır.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DESTEK ALANLARI */}
      <section className="bg-[#EDEAE1]/70 py-20 transition-colors duration-300 dark:bg-[#1B2B3D]/60 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
              Nasıl Destek Oluyorum?
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#17324D] dark:text-[#F1F5F9] md:text-4xl">
              Eğitim sürecinin farklı alanlarında birlikte çalışalım.
            </h2>

            <p className="mt-5 leading-8 text-[#667085] dark:text-[#CBD5E1]">
              Öğrencinin ihtiyaçları doğrultusunda çalışma düzenini
              oluşturmasına ve akademik hedeflerine yönelik ilerlemesine
              destek sağlanır.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {supportAreas.map((area) => (
              <article
                key={area.number}
                className="group rounded-2xl border border-slate-200/70 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-white/10 dark:bg-[#1B2B3D]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF1EC] text-2xl dark:bg-[#246B75]/20">
                    {area.icon}
                  </span>

                  <span className="text-sm font-bold tracking-widest text-[#8FAF9D]">
                    {area.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#17324D] dark:text-[#F1F5F9]">
                  {area.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#667085] dark:text-[#CBD5E1]">
                  {area.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-[#8FAF9D] transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* YÖNETİM PANELİNDEN GELEN EĞİTİM KOÇLUĞU İÇERİKLERİ */}
      <section
        id="egitim-koclugu-icerikleri"
        className="mx-auto max-w-7xl px-5 py-20 md:py-24"
      >
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
            Eğitim Koçluğu İçerikleri
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#17324D] dark:text-[#F1F5F9] md:text-4xl">
            Eğitim yolculuğunda sunduğum destekler
          </h2>

          <p className="mt-5 leading-8 text-[#667085] dark:text-[#CBD5E1]">
            Eğitim koçluğu kapsamında ele alınan konuları ve çalışma
            alanlarını inceleyebilirsin.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-5 py-16 dark:border-white/10 dark:bg-[#1B2B3D]">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#8FAF9D]/30 border-t-[#246B75] dark:border-t-[#65B8B0]" />

            <p className="mt-5 text-sm text-[#667085] dark:text-[#CBD5E1]">
              Eğitim koçluğu içerikleri yükleniyor...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 px-5 py-12 text-center dark:border-red-500/20 dark:bg-red-500/10">
            <h3 className="text-lg font-bold text-red-700 dark:text-red-400">
              İçerikler yüklenirken bir sorun oluştu.
            </h3>

            <p className="mt-3 text-sm text-red-600 dark:text-red-300">
              Lütfen bağlantınızı kontrol ederek tekrar deneyin.
            </p>

            <button
              type="button"
              onClick={() => dispatch(fetchServices())}
              className="mt-6 rounded-xl bg-[#17324D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#246B75]"
            >
              Tekrar Dene
            </button>
          </div>
        ) : services.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-[#8FAF9D]/50 bg-[#EDEAE1]/60 px-5 py-14 text-center dark:border-white/10 dark:bg-[#1B2B3D]/60">
            <span className="text-5xl">📚</span>

            <h3 className="mt-5 text-xl font-bold text-[#17324D] dark:text-[#F1F5F9]">
              Henüz içerik eklenmemiş.
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#667085] dark:text-[#CBD5E1]">
              Eğitim koçluğu kapsamında paylaşılacak içerikler burada
              görüntülenecektir.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service._id}
                className="group overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#1B2B3D]"
              >
                <div className="relative h-52 overflow-hidden bg-[#EDEAE1] dark:bg-[#22364B]">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl">
                      📚
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#17324D]/60 via-transparent to-transparent" />

                  <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-[#17324D]/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
                    Eğitim Koçluğu
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold leading-7 text-[#17324D] dark:text-[#F1F5F9]">
                    {service.title}
                  </h3>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-white/10">
                    <Link
                      to={`/calisma-alanlari/${service._id}`}
                      className="flex items-center justify-between text-sm font-semibold text-[#246B75] dark:text-[#65B8B0]"
                    >
                      <span>İçeriği İncele</span>

                      <span className="text-xl text-[#8FAF9D] transition-transform duration-300 group-hover:translate-x-2">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* KİMLER İÇİN? */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
            Kimler İçin?
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#17324D] dark:text-[#F1F5F9] md:text-4xl">
            Farklı hedefler, ortak bir yolculuk.
          </h2>

          <p className="mt-5 leading-8 text-[#667085] dark:text-[#CBD5E1]">
            Eğitim koçluğu süreci öğrencinin bulunduğu eğitim kademesine ve
            ihtiyaçlarına göre şekillendirilir.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {audiences.map((item) => (
            <article
              key={item.title}
              className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#1B2B3D]"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#8FAF9D]/15 blur-2xl" />

              <div className="relative">
                <span className="text-4xl">{item.icon}</span>

                <span className="mt-7 inline-flex rounded-full bg-[#EAF1EC] px-4 py-2 text-xs font-bold text-[#246B75] dark:bg-[#246B75]/20 dark:text-[#65B8B0]">
                  {item.tag}
                </span>

                <h3 className="mt-5 text-xl font-bold text-[#17324D] dark:text-[#F1F5F9]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#667085] dark:text-[#CBD5E1]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SÜREÇ */}
      <section
        id="surec"
        className="bg-[#17324D] py-20 text-white md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#A9CBB8]">
              Birlikte Nasıl İlerliyoruz?
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Eğitim koçluğu süreci
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Öğrencinin ihtiyaçlarını tanımakla başlayan süreç, düzenli
              takip ve değerlendirmeyle devam eder.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.number} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#8FAF9D] text-lg font-bold text-[#17324D]">
                    {step.number}
                  </span>

                  {index !== processSteps.length - 1 && (
                    <div className="hidden h-px flex-1 bg-white/20 lg:block" />
                  )}
                </div>

                <h3 className="text-xl font-bold">{step.title}</h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SIKÇA SORULAN SORULAR */}
      <section className="mx-auto max-w-4xl px-5 py-20 md:py-24">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
            Merak Edilenler
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#17324D] dark:text-[#F1F5F9] md:text-4xl">
            Sıkça sorulan sorular
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-white/10 dark:bg-[#1B2B3D]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-[#17324D] marker:hidden dark:text-[#F1F5F9]">
                <span>
                  <span className="mr-3 text-sm text-[#8FAF9D]">
                    0{index + 1}
                  </span>
                  {faq.question}
                </span>

                <span className="shrink-0 text-xl text-[#246B75] transition-transform duration-300 group-open:rotate-45 dark:text-[#65B8B0]">
                  +
                </span>
              </summary>

              <p className="mt-5 border-t border-slate-100 pt-5 text-sm leading-7 text-[#667085] dark:border-white/10 dark:text-[#CBD5E1]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 md:pb-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#EDEAE1] px-7 py-14 text-center dark:bg-[#1B2B3D] md:px-16 md:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#8FAF9D]/25 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#246B75]/10 blur-3xl" />

          <div className="relative">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
              İlk Adımı At
            </span>

            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold leading-tight text-[#17324D] dark:text-[#F1F5F9] md:text-4xl">
              Başarıya giden yolda kendi düzenini oluştur.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#667085] dark:text-[#CBD5E1]">
              Eğitim koçluğu süreci hakkında daha fazla bilgi almak ve
              öğrencinin ihtiyaçlarını değerlendirmek için benimle iletişime
              geçebilirsin.
            </p>

            <Link
              to="/iletisim"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#17324D] px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#246B75]"
            >
              İletişime Geç
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CalismaAlanlari;