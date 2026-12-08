import React, { useState } from "react";
import {
  FaBullseye,
  FaCalendarAlt,
  FaClock,
  FaChartLine,
  FaBookOpen,
} from "react-icons/fa";

function ServicesCard() {
  const tabs = [
    {
      title: "Hedef Belirleme",
      icon: <FaBullseye />,
      subtitle: "Nereye ulaşmak istediğini keşfet.",
      content:
        "Başarılı bir eğitim yolculuğunun ilk adımı, ulaşılmak istenen hedefleri belirlemektir. Öğrencinin mevcut akademik durumu, ilgi alanları ve beklentileri değerlendirilerek gerçekçi ve ulaşılabilir hedefler oluşturulur. Böylece öğrenci, çalışmalarını daha bilinçli bir şekilde yönlendirebilir.",
    },
    {
      title: "Çalışma Planı",
      icon: <FaCalendarAlt />,
      subtitle: "Kendine uygun bir çalışma düzeni oluştur.",
      content:
        "Her öğrencinin öğrenme biçimi, günlük sorumlulukları ve akademik ihtiyaçları farklıdır. Bu nedenle öğrencinin yaşam düzenine uygun, sürdürülebilir ve kişisel bir çalışma programı hazırlanır. Planın uygulanma durumu düzenli olarak değerlendirilerek gerekli güncellemeler yapılır.",
    },
    {
      title: "Zaman Yönetimi",
      icon: <FaClock />,
      subtitle: "Zamanını daha verimli kullan.",
      content:
        "Zamanı etkili kullanabilmek, akademik başarıya giden yolda önemli becerilerden biridir. Öğrencinin günlük sorumluluklarını düzenlemesi, önceliklerini belirlemesi ve çalışma zamanını verimli değerlendirmesi desteklenir. Böylece ders çalışma ve dinlenme zamanları arasında dengeli bir düzen oluşturulabilir.",
    },
    {
      title: "Sınav Süreci",
      icon: <FaBookOpen />,
      subtitle: "LGS ve YKS hazırlığını planlı yürüt.",
      content:
        "LGS ve YKS hazırlık sürecinde öğrencinin akademik ihtiyaçları ve hedefleri doğrultusunda bir yol haritası oluşturulur. Derslerin ve konuların planlanması, deneme sınavlarının değerlendirilmesi ve eksiklerin takip edilmesiyle öğrencinin hazırlık sürecini daha düzenli yönetmesi amaçlanır.",
    },
    {
      title: "Takip ve Değerlendirme",
      icon: <FaChartLine />,
      subtitle: "Gelişimini takip et, ilerlemeni gör.",
      content:
        "Hazırlanan çalışma planının ne ölçüde uygulandığı düzenli olarak takip edilir. Öğrencinin gelişimi, karşılaştığı güçlükler ve ihtiyaçları birlikte değerlendirilir. Elde edilen sonuçlara göre çalışma planında gerekli düzenlemeler yapılarak öğrencinin gelişim süreci desteklenir.",
    },
  ];

  const [activeTab, setActiveTab] = useState(0);

  const activeContent = tabs[activeTab];

  return (
    <section className="w-full overflow-hidden rounded-3xl border border-[#8FAF9D]/30 bg-white shadow-xl shadow-[#17324D]/5 transition-colors duration-300 dark:border-white/10 dark:bg-[#1B2B3D] dark:shadow-none">

      {/* ÜST BAŞLIK */}
      <div className="px-6 pt-7 text-center md:px-10 md:pt-10">
        <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#246B75] dark:text-[#65B8B0]">
          Eğitim Koçluğu
        </span>

        <h2 className="mt-3 text-2xl font-bold text-[#17324D] dark:text-[#F1F5F9] md:text-3xl">
          Gelişimini Destekleyen Çalışma Alanları
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#667085] dark:text-[#CBD5E1] md:text-base">
          Hedeflerini belirlemekten çalışma düzenini oluşturmaya kadar eğitim
          yolculuğunun farklı aşamalarında birlikte ilerleyelim.
        </p>
      </div>

      {/* SEKME MENÜSÜ */}
      <div className="mt-8 border-y border-slate-100 bg-[#F7F8F5] px-3 py-3 dark:border-white/10 dark:bg-[#101C2B] md:px-6">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide md:justify-center">
          {tabs.map((tab, index) => (
            <button
              key={tab.title}
              onClick={() => setActiveTab(index)}
              className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 md:px-5 ${
                activeTab === index
                  ? "bg-[#17324D] text-white shadow-md"
                  : "text-[#667085] hover:bg-[#EDEAE1] hover:text-[#17324D] dark:text-[#CBD5E1] dark:hover:bg-[#1B2B3D] dark:hover:text-white"
              }`}
            >
              <span
                className={`text-lg ${
                  activeTab === index
                    ? "text-[#A9CBB8]"
                    : "text-[#246B75] dark:text-[#65B8B0]"
                }`}
              >
                {tab.icon}
              </span>

              {tab.title}
            </button>
          ))}
        </div>
      </div>

      {/* AKTİF İÇERİK */}
      <div className="grid items-center gap-8 p-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:p-10 lg:p-12">

        {/* SOL GÖRSEL ALAN */}
        <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-3xl bg-[#EDEAE1] p-8 dark:bg-[#101C2B] md:min-h-[300px]">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#8FAF9D]/30 blur-3xl" />

          <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-[#246B75]/15 blur-3xl" />

          <div className="relative flex h-36 w-36 items-center justify-center rounded-[2rem] border border-white/70 bg-white text-6xl text-[#246B75] shadow-xl shadow-[#17324D]/10 transition-transform duration-500 hover:scale-105 dark:border-white/10 dark:bg-[#1B2B3D] dark:text-[#65B8B0] md:h-44 md:w-44 md:text-7xl">
            {activeContent.icon}
          </div>

          <span className="absolute bottom-5 right-6 text-sm font-bold tracking-[0.2em] text-[#17324D]/40 dark:text-white/30">
            0{activeTab + 1} / 0{tabs.length}
          </span>
        </div>

        {/* SAĞ AÇIKLAMA */}
        <div key={activeTab} className="animate-[fadeIn_0.4s_ease-in-out]">
          <span className="inline-flex rounded-full bg-[#EAF1EC] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#246B75] dark:bg-[#246B75]/20 dark:text-[#65B8B0]">
            Çalışma Alanı 0{activeTab + 1}
          </span>

          <h3 className="mt-5 text-2xl font-bold text-[#17324D] dark:text-[#F1F5F9] md:text-3xl">
            {activeContent.title}
          </h3>

          <h4 className="mt-3 text-base font-semibold text-[#246B75] dark:text-[#65B8B0]">
            {activeContent.subtitle}
          </h4>

          <p className="mt-5 text-sm leading-8 text-[#667085] dark:text-[#CBD5E1] md:text-base">
            {activeContent.content}
          </p>

          {/* SEKME GEÇİŞLERİ */}
          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6 dark:border-white/10">
            <div className="flex gap-2">
              {tabs.map((tab, index) => (
                <button
                  key={tab.title}
                  onClick={() => setActiveTab(index)}
                  aria-label={`${tab.title} sekmesine geç`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeTab === index
                      ? "w-8 bg-[#246B75] dark:bg-[#65B8B0]"
                      : "w-2 bg-[#8FAF9D]/50 hover:bg-[#8FAF9D]"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  setActiveTab((prev) => (prev === 0 ? tabs.length - 1 : prev - 1))
                }
                aria-label="Önceki çalışma alanı"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#17324D] transition hover:bg-[#EAF1EC] dark:border-white/10 dark:text-white dark:hover:bg-[#246B75]/20"
              >
                ←
              </button>

              <button
                onClick={() =>
                  setActiveTab((prev) => (prev + 1) % tabs.length)
                }
                aria-label="Sonraki çalışma alanı"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17324D] text-white transition hover:bg-[#246B75]"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesCard;