import React, { useState } from "react";
import { Header } from "./components/Header";
import { Quiz } from "./components/Quiz";
import { Comparisons } from "./components/Comparisons";
import { Portfolio } from "./components/Portfolio";
import { Calculator } from "./components/Calculator";
import { LeadForm } from "./components/LeadForm";
import { Footer } from "./components/Footer";
import { CookieBanner } from "./components/CookieBanner";
import { COLLECTIONS, ADVANTAGES } from "./data";
import {
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  Download,
  Info,
  Layers,
  ChevronRight,
  Flame,
  Award,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [view, setView] = useState<"home" | "catalog" | "calculator" | "contacts" | "collection-detail">("home");
  const [activeCollectionId, setActiveCollectionId] = useState<string>("travertine");
  
  // Catalog filter variables
  const [materialFilter, setMaterialFilter] = useState<string>("All");
  const [appFilter, setAppFilter] = useState<string>("All");

  const [catalogDownloaded, setCatalogDownloaded] = useState(false);

  // Helper navigation to catalog
  const handleNavigate = (targetView: "home" | "catalog" | "calculator" | "contacts") => {
    setView(targetView);
  };

  // Find active collection for detail page
  const activeCollection = COLLECTIONS.find((c) => c.id === activeCollectionId) || COLLECTIONS[0];

  // Materials list for catalog sidebar
  const sidebarMaterials = [
    { id: "All", label: "Все материалы" },
    { id: "travertine", label: "Травертин римский" },
    { id: "concrete", label: "Индустриальный бетон" },
    { id: "wood", label: "Натуральное дерево" },
    { id: "slate", label: "Благородный сланец" },
    { id: "granite", label: "Кавказский Гранит" }
  ];

  // Applications list for catalog sidebar
  const sidebarApplications = [
    { id: "All", label: "Любая укладка" },
    { id: "Interior", label: "Внутренняя отделка" },
    { id: "Facade", label: "Облицовка фасадов" },
    { id: "Landscaping", label: "Благоустройство" }
  ];

  // Computed catalog collections based on filter
  const filteredCollections = COLLECTIONS.filter((col) => {
    // Material filter
    if (materialFilter !== "All" && col.id !== materialFilter) return false;
    
    // Application filter (check if specs match or describe application targets logically)
    if (appFilter === "Facade") {
      // wood Series is mostly eco interior but can do facade. All others do facade beautifully.
      return true; 
    }
    if (appFilter === "Landscaping") {
      // granite, slate, and travertine are excellent for landscaping
      return ["granite", "slate", "travertine"].includes(col.id);
    }
    if (appFilter === "Interior") {
      // All items can serve interior
      return true;
    }
    return true;
  });

  return (
    <div className="bg-brand-dark min-h-screen text-gray-200 selection:bg-gold-500 selection:text-brand-dark overflow-x-hidden font-sans">
      
      {/* Sticky Glass Navigation Bar */}
      <Header activeView={view} onNavigate={handleNavigate} />

      {/* Main Container with top padding matching header height */}
      <main className="pt-[80px]">
        <AnimatePresence mode="wait">
          
          {/* ==============================================
              SCREEN 1 - HOME PAGE / LANDING
              ============================================== */}
          {view === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col"
            >
              {/* Hero Banner Section */}
              <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center py-16 px-4 md:px-8 overflow-hidden z-10">
                {/* Background image hotlink with referrer security */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcjl7PXP1otCjZ6awrEvGu9-XAz1pTm0RzmO452_oIunn7SFERtXq7okfVkgGafpfPFc4iDLwh22a-VlxHlihur1MXIQM_cySVdyq1avlnC9pqHTbslJCCksRPt699tNSMROEaL9uuIIFFdZpEy9-3POPnGIHF5tPfVyK1dkA_F0fHaPgWCwDneOgIBn877_Ib3X7sYJKaHCwka2Xtu3YfjJwqIabVEzsj0kBobWgXTdajcKfBC-JVvFHSBTmk9zCFchLMhrokwbh2"
                    alt="GeArch flexible ceramics facade architecture"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-[0.25] scale-100 transition-transform duration-1000"
                  />
                  {/* Subtle golden atmospheric glow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark via-brand-dark/85 to-transparent" />
                </div>

                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                  {/* Left Column (7 Columns): Branding Copy */}
                  <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-500 text-xs font-mono uppercase tracking-widest rounded">
                      <Sparkles className="h-3 w-3" />
                      Premium Flexible Ceramics 2026
                    </div>

                    <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[1.05] uppercase">
                      Архитектура будущего <br className="hidden sm:inline" />
                      в ваших руках
                    </h1>

                    <p className="text-sm md:text-md text-gray-300 leading-relaxed max-w-xl font-sans">
                      Гибкая минеральная керамика нового поколения{" "}
                      <strong className="text-gold-500 font-semibold font-display">GeArch</strong>.
                      Тонкие, сверхлегкие и пластичные плиты на кварцевой основе воссоздают благородный рисунок Травертина, Бетона и ценных Сланцев со 100% влагостойкостью для фасадов и роскошных лофт-интерьеров.
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-2">
                      <button
                        onClick={() => {
                          setView("catalog");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="bg-gold-500 hover:bg-gold-600 text-brand-dark font-display font-semibold text-xs tracking-wider uppercase py-4 px-8 rounded shadow-lg hover:shadow-gold-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        Смотреть каталог
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => {
                          setView("calculator");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="bg-transparent hover:bg-brand-card/60 text-white hover:text-gold-500 border border-brand-border/80 hover:border-gold-500/30 font-display font-semibold text-xs tracking-wider uppercase py-4 px-8 rounded transition-all cursor-pointer flex items-center justify-center"
                      >
                        Рассчитать в калькуляторе
                      </button>
                    </div>
                  </div>

                  {/* Right Column (5 Columns): Digital quiz container */}
                  <div className="lg:col-span-5 w-full">
                    <Quiz />
                  </div>
                </div>
              </section>

              {/* SECTION 2: Advantages Grid / Superior Features */}
              <section className="py-20 px-4 md:px-8 bg-brand-card/40 border-t border-b border-brand-border/60">
                <div className="max-w-7xl mx-auto">
                  <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 gap-4">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-gold-500 block">
                        Технические Инновации
                      </span>
                      <h2 className="font-display font-bold text-3xl md:text-4xl text-white uppercase tracking-tight mt-1">
                        Превосходство в каждой детали
                      </h2>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-brand-dark border border-brand-border rounded">
                      {/* Stamp badge */}
                      <div className="h-12 w-12 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500 border border-gold-500/20 text-xs font-mono font-bold shrink-0 animate-pulse">
                        25
                      </div>
                      <div>
                        <span className="text-white text-xs font-semibold uppercase tracking-wider block">
                          Гарантия на выцветание
                        </span>
                        <p className="text-[11px] text-gray-500">
                          Литосферные пигменты не выгорают на солнце до 25 лет
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Advantages grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ADVANTAGES.map((adv, idx) => (
                      <div
                        key={idx}
                        className="p-6 bg-brand-card border border-brand-border/60 rounded-lg hover:border-gold-500/20 transition-all flex flex-col gap-3 group shadow hover:shadow-lg"
                      >
                        <div className="h-10 w-10 bh-dark rounded bg-brand-dark border border-brand-border/80 flex items-center justify-center text-gold-500 group-hover:bg-gold-500/5 group-hover:border-gold-500/30 transition-all">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <h3 className="font-display font-semibold text-white group-hover:text-gold-500 text-sm uppercase tracking-wide transition-colors">
                          {adv.title}
                        </h3>
                        <p className="text-xs text-gray-400 leading-relaxed font-sans mt-0.5">
                          {adv.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION 3: Portfolio Showcase */}
              <section id="portfolio-section" className="py-24 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-16">
                    <span className="text-xs font-mono uppercase tracking-widest text-gold-500 block">
                      Реализованные объекты
                    </span>
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-white uppercase tracking-tight mt-1">
                      Архитектурное портфолио
                    </h2>
                    <p className="text-xs text-gray-400 mt-2 max-w-lg mx-auto">
                      Посмотрите, как гибкая керамика GeArch преображает жилые особняки, премиальные гостиные и фасады городских резиденций.
                    </p>
                  </div>

                  {/* Portfolio Grid */}
                  <Portfolio />
                </div>
              </section>

              {/* SECTION 4: Comparisons Matrix */}
              <section className="py-20 px-4 md:px-8 bg-brand-card/25 border-t border-b border-brand-border/60">
                <div className="max-w-7xl mx-auto font-sans">
                  <Comparisons />
                </div>
              </section>

              {/* SECTION 5: Big Promo Gift Form */}
              <section className="py-24 px-4 md:px-8 relative overflow-hidden">
                {/* Decorative background light panel */}
                <div className="absolute left-1/3 top-1/4 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[150px] pointer-events-none" />

                <div className="max-w-5xl mx-auto bg-gradient-to-r from-brand-card to-brand-card/90 border border-gold-500/10 rounded-xl p-8 md:p-12 relative shadow-2xl">
                  {/* Stamp ribbon */}
                  <div className="absolute top-0 right-10 bg-gold-500 text-brand-dark text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-b font-bold shadow">
                    Spec-Offer
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left text column */}
                    <div className="lg:col-span-7 flex flex-col items-start gap-4 text-left">
                      <div className="h-10 w-10 bg-gold-500/10 text-gold-500 rounded border border-gold-500/20 flex items-center justify-center">
                        <Award className="h-5 w-5" />
                      </div>
                      <h3 className="font-display font-bold text-2xl md:text-3xl text-white uppercase tracking-tight leading-tight">
                        Дизайн-проект раскладки <br />в подарок!
                      </h3>
                      <p className="text-xs text-gray-300 leading-relaxed max-w-md font-sans">
                        Закажите консультацию сегодня — и наши технологи бесплатно подготовят раскладку швов по чертежам вашего фасада или стены. Это позволит сэкономить до 15% материала при подрезке!
                      </p>
                      <ul className="flex flex-col gap-2.5 text-xs text-gray-400 font-sans mt-2">
                        <li className="flex items-center gap-2">
                          <Check className="h-4.5 w-4.5 text-gold-500 shrink-0" />
                          <span>3D-визуализация текстуры в вашем масштабе</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4.5 w-4.5 text-gold-500 shrink-0" />
                          <span>Инженерный ведомый расчет вспомогательных адгезивов</span>
                        </li>
                      </ul>
                    </div>

                    {/* Right form column */}
                    <div className="lg:col-span-5 bg-brand-dark/40 border border-brand-border/60 p-6 rounded-lg">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-4 block font-semibold text-center border-b border-brand-border pb-3">
                        Оставьте контакты для резервирования подарка
                      </h4>
                      <LeadForm
                        formContext="Дизайн-проект в подарок (Главная)"
                        ctaText="Получить привилегию"
                        showNameField={true}
                        buttonClass="py-3.5"
                      />
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* ==============================================
              SCREEN 2 - CATALOG SECTION
              ============================================== */}
          {view === "catalog" && (
            <motion.div
              key="catalog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 md:px-8 py-16 flex flex-col gap-12"
            >
              {/* Catalog Intro Title */}
              <div className="text-center md:text-left">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-500 block">
                  Модельный ряд 2026
                </span>
                <h1 className="font-display font-semibold text-3xl md:text-4xl text-white uppercase tracking-tight leading-none mt-1">
                  Каталог гибкой керамики
                </h1>
                <p className="text-xs text-gray-400 mt-2 max-w-xl leading-relaxed">
                  Мы осуществляем резку и напыление в нескольких типовых размерах. Каждая плита защищена водоотталкивающим грунтовочным барьером. Упорядочите серии по текстурным группам.
                </p>
              </div>

              {/* Sidebar filter + Items Grid layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left side: Sidebar filters (3 Columns) */}
                <aside className="lg:col-span-3 flex flex-col gap-6 sticky top-24">
                  
                  {/* Material filter widget */}
                  <div className="p-5 bg-brand-card border border-brand-border/80 rounded-lg flex flex-col gap-4">
                    <h3 className="text-xs uppercase tracking-wider text-white font-semibold font-display border-b border-brand-border pb-2.5">
                      Текстурная Группа
                    </h3>
                    <div className="flex flex-col gap-1.5 text-xs text-gray-400">
                      {sidebarMaterials.map((mat) => {
                        const isSelected = materialFilter === mat.id;
                        return (
                          <button
                            key={mat.id}
                            onClick={() => setMaterialFilter(mat.id)}
                            className={`text-left px-3 py-2 rounded transition-colors cursor-pointer outline-none flex items-center justify-between ${
                              isSelected
                                ? "bg-gold-500/10 text-gold-500 font-semibold"
                                : "hover:bg-brand-dark/50 hover:text-white"
                            }`}
                          >
                            <span>{mat.label}</span>
                            {isSelected && <span className="h-1.5 w-1.5 bg-gold-500 rounded-full"></span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Application target filter widget */}
                  <div className="p-5 bg-brand-card border border-brand-border/80 rounded-lg flex flex-col gap-4">
                    <h3 className="text-xs uppercase tracking-wider text-white font-semibold font-display border-b border-brand-border pb-2.5">
                      Зона Применения
                    </h3>
                    <div className="flex flex-col gap-1.5 text-xs text-gray-400">
                      {sidebarApplications.map((app) => {
                        const isSelected = appFilter === app.id;
                        return (
                          <button
                            key={app.id}
                            onClick={() => setAppFilter(app.id)}
                            className={`text-left px-3 py-2 rounded transition-colors cursor-pointer outline-none flex items-center justify-between ${
                              isSelected
                                ? "bg-gold-500/10 text-gold-500 font-semibold"
                                : "hover:bg-brand-dark/50 hover:text-white"
                            }`}
                          >
                            <span>{app.label}</span>
                            {isSelected && <span className="h-1.5 w-1.5 bg-gold-500 rounded-full"></span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Calculator quick CTA helper block */}
                  <div className="p-5 bg-gradient-to-br from-gold-700/10 to-transparent border border-gold-500/10 rounded-lg text-xs flex flex-col gap-3">
                    <h4 className="text-white font-semibold flex items-center gap-1.5 font-display">
                      <Layers className="h-4 w-4 text-gold-500" />
                      Посчитать раскладку?
                    </h4>
                    <p className="text-gray-400 leading-relaxed">
                      Используйте наш моментальный интерактивный калькулятор, чтобы сложить стоимость проекта по метрам.
                    </p>
                    <button
                      onClick={() => setView("calculator")}
                      className="text-[10px] text-brand-dark bg-gold-500 py-2.5 rounded uppercase font-display font-bold tracking-wider hover:bg-gold-600 transition-colors cursor-pointer"
                    >
                      К калькулятору
                    </button>
                  </div>

                </aside>

                {/* Right side: Items Grid (9 Columns) */}
                <div className="lg:col-span-9 flex flex-col gap-6">
                  {filteredCollections.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredCollections.map((col) => (
                        <div
                          key={col.id}
                          className="bg-brand-card rounded-lg border border-brand-border/60 overflow-hidden hover:border-gold-500/20 transition-all flex flex-col h-full group"
                        >
                          {/* Image texture preview under cover */}
                          <div className="aspect-[16/10] w-full relative overflow-hidden bg-brand-dark">
                            <img
                              src={col.textureCover}
                              alt={col.titleRu}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-103 pointer-events-none"
                            />
                            
                            {/* Gold Badge */}
                            <div className="absolute top-3 left-3 bg-gold-500 text-brand-dark text-[8px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded shadow">
                              {col.badge}
                            </div>

                            {/* Base Price ribbon */}
                            <div className="absolute bottom-3 right-3 bg-brand-dark/90 backdrop-blur border border-brand-border/60 rounded px-2.5 py-1 text-[11px] text-white font-mono">
                              от <span className="text-gold-500 font-semibold">{col.priceFrom} ₽</span> / м²
                            </div>
                          </div>

                          {/* Body Information */}
                          <div className="p-6 flex flex-col justify-between flex-grow">
                            <div>
                              <span className="text-[10px] uppercase font-mono text-gold-500 tracking-wider font-bold block mb-1">
                                {col.title}
                              </span>
                              <h3 className="font-display font-bold text-lg text-white group-hover:text-gold-500 uppercase tracking-tight transition-colors">
                                {col.titleRu}
                              </h3>
                              <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                                {col.subtitle}
                              </p>

                              {/* Small technical features tags */}
                              <div className="grid grid-cols-2 gap-2 mt-4 py-3 border-t border-b border-brand-border/50 text-[10px] text-gray-500 font-mono">
                                <div>
                                  Thickness: <span className="text-gray-300">{col.specs[0]?.value || "3.5 мм"}</span>
                                </div>
                                <div>
                                  Frost rate: <span className="text-gray-300">{col.specs[2]?.value || "F150"}</span>
                                </div>
                              </div>
                            </div>

                            {/* Action CTA buttons */}
                            <div className="grid grid-cols-2 gap-3 mt-5">
                              <button
                                onClick={() => {
                                  setActiveCollectionId(col.id);
                                  setView("collection-detail");
                                  window.scrollTo({ top: 0, behavior: "smooth" });
                                }}
                                className="box-border border border-brand-border hover:border-gold-500/30 bg-transparent text-white hover:text-gold-500 py-2.5 rounded text-xs font-display font-semibold uppercase tracking-wider transition-colors cursor-pointer text-center"
                              >
                                Подробнее
                              </button>

                              <button
                                onClick={() => {
                                  setActiveCollectionId(col.id);
                                  setView("calculator");
                                  window.scrollTo({ top: 0, behavior: "smooth" });
                                }}
                                className="bg-gold-500 hover:bg-gold-600 text-brand-dark py-2.5 rounded text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer text-center"
                              >
                                На расчет
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20 bg-brand-card rounded-lg border border-brand-border/60">
                      <span className="text-gray-500 text-xs">Нет коллекций, полностью удовлетворяющих критериям фильтра.</span>
                    </div>
                  )}

                  {/* Bottom lead request for Catalog price list PDF */}
                  <div className="mt-8 bg-brand-card p-6 md:p-8 rounded-lg border border-brand-border/80 relative overflow-hidden">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="text-left max-w-sm">
                        <span className="text-[10px] uppercase font-mono text-gold-500 font-bold block mb-0.5">Оптовый прайс-лист</span>
                        <h4 className="font-display font-bold text-md text-white uppercase tracking-wider">
                          Скачать полный каталог 2026 в PDF
                        </h4>
                        <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                          Чертежи укладок, полный ведомый ассортимент из 48 декоров и партнерские цены со скидками до 20%.
                        </p>
                      </div>

                      <div className="w-full md:w-[320px]">
                        <LeadForm
                          formContext="Скачивание полного каталога (Каталог)"
                          ctaText="Скачать прайс"
                          showNameField={false}
                        />
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          )}

          {/* ==============================================
              SCREEN 3 - COLLECTION DETAIL PAGE
              ============================================== */}
          {view === "collection-detail" && (
            <motion.div
              key="collection-detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col"
            >
              {/* Detailed Materials Hero banner */}
              <section className="relative py-24 px-4 md:px-8 border-b border-brand-border/60">
                <div className="absolute inset-0 z-0">
                  <img
                    src={activeCollection.bannerImg}
                    alt={activeCollection.titleRu}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-[0.20] scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/85 to-transparent" />
                </div>

                <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 flex flex-col items-start gap-4">
                    <button
                      onClick={() => setView("catalog")}
                      className="text-xs font-mono text-gold-500 hover:text-white transition-colors cursor-pointer bg-transparent border-0 outline-none flex items-center gap-1 mb-2"
                    >
                      ← Вернуться в каталог
                    </button>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-500 text-xs font-mono uppercase tracking-widest rounded">
                      Collection ID: {activeCollection.id}
                    </div>

                    <h1 className="font-display font-black text-5xl md:text-6xl text-white tracking-widest uppercase leading-none select-none">
                      {activeCollection.title}
                    </h1>

                    <p className="text-xs text-gray-400 font-mono italic max-w-xl">
                      {activeCollection.subtitle}
                    </p>

                    <p className="text-xs text-gray-300 leading-relaxed max-w-2xl font-sans mt-2">
                      {activeCollection.description}
                    </p>

                    <div className="flex items-center gap-4 mt-2">
                      <button
                        onClick={() => {
                          setView("calculator");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="bg-gold-500 hover:bg-gold-600 text-brand-dark py-3.5 px-6 rounded text-xs font-display font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                      >
                        Рассчитать стоимость
                      </button>

                      <span className="text-xs text-gray-500 font-mono">
                        Базовый тариф от: <strong className="text-white text-sm font-semibold">{activeCollection.priceFrom} ₽/м²</strong>
                      </span>
                    </div>
                  </div>

                  {/* Sidebar quick tech specs overview inside header (4 columns) */}
                  <div className="lg:col-span-4 p-5 bg-brand-card/90 backdrop-blur border border-brand-border rounded-lg mt-4 lg:mt-0">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-white border-b border-brand-border pb-2.5 font-bold mb-3">
                      Характеристики холста
                    </h3>
                    <div className="flex flex-col gap-2.5 text-xs">
                      {activeCollection.specs.map((sp, idx) => (
                        <div key={idx} className="flex justify-between items-center text-gray-400">
                          <span className="font-sans">{sp.label}:</span>
                          <span className="text-white font-mono font-medium">{sp.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION: Subcategories list in collection */}
              <section className="py-20 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center md:text-left mb-12">
                    <span className="text-xs font-mono uppercase tracking-widest text-gold-500 block">Коллеры серии</span>
                    <h2 className="font-display font-bold text-2xl md:text-3xl text-white uppercase tracking-tight mt-1">
                      Модификации декора и текстур
                    </h2>
                  </div>

                  {/* Grid layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {activeCollection.items.map((it) => (
                      <div
                        key={it.id}
                        className="bg-brand-card rounded-lg border border-brand-border/60 overflow-hidden flex flex-col h-full group"
                      >
                        {/* Zoomed in application rendering photo */}
                        <div className="aspect-[4/3] w-full overflow-hidden bg-brand-dark relative">
                          <img
                            src={it.imgUrl}
                            alt={it.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-104 pointer-events-none"
                          />

                          <div className="absolute bottom-3 left-3 bg-brand-dark/90 backdrop-blur border border-brand-border/60 rounded px-2.5 py-1 text-[11px] text-white font-mono">
                            от <span className="text-gold-500 font-semibold">{it.price} ₽</span> / м²
                          </div>
                        </div>

                        {/* Text information */}
                        <div className="p-5 flex flex-col justify-between flex-grow text-left">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-gray-500 font-mono block mb-1">
                              Размеры: {it.size || "1200х2400 мм"}
                            </span>
                            <h4 className="font-display font-semibold text-white group-hover:text-gold-400 text-sm uppercase tracking-wide transition-colors">
                              {it.name}
                            </h4>
                            <p className="text-xs text-gray-400 leading-relaxed font-sans mt-2">
                              {it.desc}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-brand-border/60 mt-4 flex items-center justify-between text-xs font-mono">
                            <span className="text-gray-500">Минералы 96%</span>
                            <button
                              onClick={() => {
                                setView("calculator");
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="text-gold-500 hover:text-white transition-colors cursor-pointer bg-transparent border-0 outline-none flex items-center gap-0.5"
                            >
                              Купить
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION: Formats selection tile bar */}
              <section className="py-16 px-4 md:px-8 bg-brand-card/40 border-t border-b border-brand-border/60">
                <div className="max-w-5xl mx-auto text-center">
                  <h3 className="font-display font-semibold text-md text-white uppercase tracking-wider mb-8">
                    Доступные Крупноформатные Размеры листов
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                    {[
                      { size: "600 x 1200 мм", label: "Стандарт лист", desc: "Удобен для малых простенков, фартуков, укладки в одиночку." },
                      { size: "1200 x 2400 мм", label: "Макси формат", desc: "Бестселлер облицовки фасадов. Покрывает сразу 2.88 м².", badge: "Рекомендуем" },
                      { size: "1200 x 3000 мм", label: "Ультра слэб", desc: "Супер бесшовная деталь на всю высоту жилой комнаты." }
                    ].map((sz, idx) => (
                      <div
                        key={idx}
                        className={`p-6 bg-brand-dark/40 border rounded-lg text-left relative overflow-hidden ${
                          sz.badge ? "border-gold-500/30" : "border-brand-border/80"
                        }`}
                      >
                        {sz.badge && (
                          <div className="absolute top-0 right-0 bg-gold-500 text-brand-dark text-[8px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-bl font-bold">
                            {sz.badge}
                          </div>
                        )}
                        <span className="text-white font-mono font-bold text-md block mb-1">{sz.size}</span>
                        <span className="text-xs uppercase text-gold-500 font-display tracking-widest block mb-2 font-medium">
                          {sz.label}
                        </span>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-sans">{sz.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION: Lead estimator form */}
              <section className="py-24 px-4 md:px-8">
                <div className="max-w-4xl mx-auto bg-brand-card rounded-lg border border-brand-border p-6 md:p-10 relative overflow-hidden shadow-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="text-left">
                      <div className="h-10 w-10 bg-gold-500/10 text-gold-500 rounded border border-gold-500/20 flex items-center justify-center mb-4">
                        <Phone className="h-5 w-5" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-white uppercase tracking-tight">
                        Рассчитать стоимость проекта {activeCollection.titleRu}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed mt-2 font-sans">
                        Укажите объемы в м², выберите планируемую зону укладки — и мы рассчитаем полную материальную смету клея GeGlue и защитного лака с индивидуальной скидкой на закуп.
                      </p>
                    </div>

                    <div>
                      <LeadForm
                        formContext={`Расчет ведомости: ${activeCollection.titleRu}`}
                        ctaText="Получить точные расчеты"
                        showNameField={true}
                        showAreaField={true}
                      />
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* ==============================================
              SCREEN 4 - INTERACTIVE CALCULATOR VIEW
              ============================================== */}
          {view === "calculator" && (
            <motion.div
              layout
              key="calculator-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Calculator initialMaterialId={activeCollectionId} />
            </motion.div>
          )}

          {/* ==============================================
              SCREEN 5 - CONTACTS PAGE
              ============================================== */}
          {view === "contacts" && (
            <motion.div
              key="contacts-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 md:px-8 py-16 flex flex-col gap-12"
            >
              {/* Headline */}
              <div className="text-center">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-500 block">Обратная СВЯЗЬ</span>
                <h1 className="font-display font-semibold text-3xl md:text-4xl text-white uppercase tracking-tight leading-none mt-1">
                  Контакты Шоурума
                </h1>
                <p className="text-xs text-gray-400 mt-2 max-w-lg mx-auto">
                  Ждем вас в гости! В нашем московском офисе представлены все 48 декоров гибкого камня, бетона и дерева в полноформатных холстах. Вы сможете лично убедиться в качестве напыления.
                </p>
              </div>

              {/* Grid block */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                
                {/* Left details (5 columns) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  
                  {/* Location widget card */}
                  <div className="p-6 bg-brand-card border border-brand-border/80 rounded-lg flex gap-4 items-start text-left">
                    <div className="p-3 bg-gold-500/10 border border-gold-500/20 text-gold-500 rounded shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono uppercase text-gray-400">Шоурум в Москве</h4>
                      <p className="text-sm text-white font-semibold font-sans mt-0.5">г. Москва, ул. Космонавтов, д. 18, оф. 415</p>
                      <span className="text-[11px] text-gray-500 mt-1 block">Станция метро ВДНХ (6 минут пешком). Парковка для клиентов бесплатная.</span>
                    </div>
                  </div>

                  {/* Mail widget card */}
                  <div className="p-6 bg-brand-card border border-brand-border/80 rounded-lg flex gap-4 items-start text-left">
                    <div className="p-3 bg-gold-500/10 border border-gold-500/20 text-gold-500 rounded shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono uppercase text-gray-400">Технические запросы</h4>
                      <p className="text-sm text-white font-semibold font-sans mt-0.5">
                        <a href="mailto:info@gearch.ru" className="hover:underline hover:text-gold-500">info@gearch.ru</a>
                      </p>
                      <span className="text-[11px] text-gray-500 mt-1 block">Присылайте архитектурные ведомости и чертежи DWG/PDF для раскладки.</span>
                    </div>
                  </div>

                  {/* Phone widget card */}
                  <div className="p-6 bg-brand-card border border-brand-border/80 rounded-lg flex gap-4 items-start text-left">
                    <div className="p-3 bg-gold-500/10 border border-gold-500/20 text-gold-500 rounded shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono uppercase text-gray-400">Горячая линия бюро</h4>
                      <p className="text-sm text-white font-semibold font-mono mt-0.5">
                        <a href="tel:+74950000000" className="hover:underline hover:text-gold-500">+7 (495) 000-00-00</a>
                      </p>
                      <span className="text-[11px] text-gray-500 mt-1 block">Принимаем звонки с 09:00 до 19:00 по московскому времени.</span>
                    </div>
                  </div>

                  {/* Messenger direct chat options */}
                  <div className="flex items-center gap-4 bg-brand-card/40 border border-brand-border p-4 rounded-lg">
                    <span className="text-xs text-gray-400 font-sans">Чат поддержки 24/7 в мессенджерах:</span>
                    <div className="flex items-center gap-3">
                      <a href="https://wa.me/74950000000" target="_blank" rel="noreferrer" className="hover:scale-105 transition-transform">
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrxa0UGRpmG8B8lfcfTgLadWVK58Bw8QoE3RFJlcRxR0b9RAG91_0lLKSd0C9WdXNIKUMixKENiQejDxBphRXRJI6q4SkiWynwLJGy1sB6OzBuJ6k980B46IijNwOgGof5qSYJNK_-k8Ia3wZ5OSlSw0hiCpBDeSusuRyYSZMfsnTFGNaV-q5bajwQx5D17sN-GT0meQ3C2BZws_4LkO-BJiuS0UMSzk24X103rV04KMIh3X8S4fiD44-ptwbh6RUV6CIcPxWdwEhP"
                          alt="WhatsApp"
                          referrerPolicy="no-referrer"
                          className="h-8 w-8"
                        />
                      </a>
                      <a href="https://t.me/gearch_flexible" target="_blank" rel="noreferrer" className="hover:scale-105 transition-transform">
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD55HV4YTV5LfU3qqTy6HpUtCFbVKy3qUJqjEwFFyts4b3IWFj1MmwlNXbOCRFDbElLFTmzrHyxuHrda77w4072PqrL098Rl8q3Hb0m95PfhJEdmD2lr9EEXG0LX1zrILaJkj3uZDllQ0FpDZZEVfUaWGGxTDWH2UQ5FW2doqar4QPVSZqt7gDZBm5fV4BnKL449aOxVGa4cYMV6wlvAjf2vR9ycHs1XABRO2yaSIupJt3kxHXTq0QVL5KBHSaJMdgvuuimV4ijRf9m"
                          alt="Telegram"
                          referrerPolicy="no-referrer"
                          className="h-8 w-8"
                        />
                      </a>
                    </div>
                  </div>

                </div>

                {/* Right form submission (7 columns) */}
                <div className="lg:col-span-7 bg-brand-card p-6 md:p-8 border border-brand-border/80 rounded-lg flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-md text-white uppercase tracking-wider mb-2">
                      Запрос обратной связи
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans mb-6">
                      Оставьте заявку и наши инженеры отправят вам каталоги, технические карты укладок, списки необходимых грунтовок для ваших стен и подробно ответят на строительные нюансы.
                    </p>
                  </div>

                  <LeadForm
                    formContext="Контакты обратная связь (Контакты)"
                    ctaText="Отправить запрос технологу"
                    showNameField={true}
                    showAreaField={true}
                  />
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Unified Corporate Brand Footer */}
      <Footer onNavigate={handleNavigate} activeView={view} />

      {/* Floating Bottom Consent Bar */}
      <CookieBanner />

    </div>
  );
}
