import React, { useState, useMemo } from "react";
import { COLLECTIONS } from "../data";
import { LeadForm } from "./LeadForm";
import { Check, Info, ShieldCheck, Scale, Calculator as CalcIcon, Percent, FileDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CalculatorProps {
  initialMaterialId?: string;
}

export function Calculator({ initialMaterialId }: CalculatorProps) {
  const [materialId, setMaterialId] = useState(initialMaterialId || COLLECTIONS[0].id);
  const [area, setArea] = useState(50);
  const [application, setApplication] = useState("Interior"); // Interior, Facade, Landscaping
  const [format, setFormat] = useState("large"); // standard (600x1200), large (1200x2400), ultra (1200x3000)
  
  // Services
  const [hasSealant, setHasSealant] = useState(true);
  const [hasGlue, setHasGlue] = useState(false);
  const [hasChiefInstall, setHasChiefInstall] = useState(false);
  const [hasCustomColor, setHasCustomColor] = useState(false);

  const [calcSubmitted, setCalcSubmitted] = useState(false);

  // Find active material
  const activeMaterial = useMemo(() => {
    return COLLECTIONS.find((c) => c.id === materialId) || COLLECTIONS[0];
  }, [materialId]);

  // Derived calculations
  const calculation = useMemo(() => {
    const basePrice = activeMaterial.priceFrom;
    
    // Format multiplier
    let formatMultiplier = 1.0;
    let formatLabel = "600 x 1200 мм";
    if (format === "large") {
      formatMultiplier = 1.15; // +15%
      formatLabel = "1200 x 2400 мм";
    } else if (format === "ultra") {
      formatMultiplier = 1.25; // +25%
      formatLabel = "1200 x 3000 мм";
    }

    // Application multiplier
    let appMultiplier = 1.0;
    let appLabel = "Интерьеры";
    if (application === "Facade") {
      appMultiplier = 1.08; // Outdoor UV/Atmospheric resistance premium
      appLabel = "Фасад здания";
    } else if (application === "Landscaping") {
      appMultiplier = 1.12; // Extra heavy traffic reinforcement
      appLabel = "Благоустройство";
    }

    const pricePerSqm = Math.round(basePrice * formatMultiplier * appMultiplier);
    const materialCost = pricePerSqm * area;

    // Optional services
    const sealantPricePerSqm = 250;
    const gluePricePerSqm = 450;
    const chiefInstallPrice = 15000;
    const customColorPrice = 12000;

    const sealantCost = hasSealant ? sealantPricePerSqm * area : 0;
    const glueCost = hasGlue ? gluePricePerSqm * area : 0;
    const chiefInstallCost = hasChiefInstall ? chiefInstallPrice : 0;
    const customColorCost = hasCustomColor ? customColorPrice : 0;

    const servicesSubtotal = sealantCost + glueCost + chiefInstallCost + customColorCost;
    const subtotal = materialCost + servicesSubtotal;

    // Loyalty wholesale discount
    let discountPercent = 0;
    if (area >= 300) {
      discountPercent = 15;
    } else if (area >= 150) {
      discountPercent = 10;
    } else if (area >= 50) {
      discountPercent = 5;
    }

    const discountAmount = Math.round((materialCost * discountPercent) / 100);
    const total = subtotal - discountAmount;

    // Material spec logic (weight representation)
    const weightPerSqm = activeMaterial.id === "slate" ? 4.3 : activeMaterial.id === "granite" ? 4.6 : 3.9;
    const estimatedWeightKg = Math.round(area * weightPerSqm);

    return {
      pricePerSqm,
      materialCost,
      sealantCost,
      glueCost,
      chiefInstallCost,
      customColorCost,
      servicesSubtotal,
      subtotal,
      discountPercent,
      discountAmount,
      total,
      estimatedWeightKg,
      formatLabel,
      appLabel
    };
  }, [activeMaterial, area, application, format, hasSealant, hasGlue, hasChiefInstall, hasCustomColor]);

  return (
    <div className="w-full bg-brand-dark min-h-screen py-16 px-4 md:px-8 border-t border-brand-border/60">
      <div className="max-w-7xl mx-auto">
        {/* Title and Badge */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-500 text-xs font-mono uppercase tracking-widest rounded mb-3">
            <CalcIcon className="h-3 w-3" />
            Интерактивный Инженерный Калькулятор 2026
          </div>
          <h1 className="font-display font-semibold text-3xl md:text-4xl text-white tracking-tight uppercase leading-none">
            Расчет стоимости проекта
          </h1>
          <p className="text-gray-400 mt-2 text-sm max-w-xl mx-auto leading-relaxed">
            Спланируйте бюджет укладки гибкой керамики GeArch в реальном времени. Сконфигурируйте объемы, форматы и получите моментальный расчет с оптовой скидкой.
          </p>
        </div>

        {/* Calculator Work Area GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Step 1: Material Selection */}
            <div className="p-6 bg-brand-card rounded-lg border border-brand-border/60">
              <h2 className="font-display font-semibold text-sm text-gray-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="h-5 w-5 bg-gold-500/10 text-gold-500 rounded-full flex items-center justify-center font-mono text-xs font-semibold">1</span>
                Выберите текстуру коллекции
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {COLLECTIONS.map((c) => {
                  const isActive = c.id === materialId;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setMaterialId(c.id)}
                      className={`flex flex-col items-center justify-center text-center p-3 rounded border transition-all cursor-pointer outline-none relative overflow-hidden ${
                        isActive
                          ? "bg-gold-500/10 border-gold-500 text-white"
                          : "bg-brand-dark/30 border-brand-border/60 text-gray-400 hover:border-gray-600 hover:text-gray-200"
                      }`}
                    >
                      <div className="h-10 w-full mb-2 rounded overflow-hidden relative">
                        <img
                          src={c.textureCover}
                          alt={c.titleRu}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all pointer-events-none"
                        />
                      </div>
                      <span className="text-[11px] font-display font-medium leading-tight">
                        {c.titleRu}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Surface Area Configuration */}
            <div className="p-6 bg-brand-card rounded-lg border border-brand-border/60">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-semibold text-sm text-gray-200 uppercase tracking-wider flex items-center gap-2">
                  <span className="h-5 w-5 bg-gold-500/10 text-gold-500 rounded-full flex items-center justify-center font-mono text-xs font-semibold">2</span>
                  Площадь облицовки, м²
                </h2>
                <div className="flex items-center bg-brand-dark/50 border border-brand-border rounded">
                  <input
                    type="number"
                    min="1"
                    max="5000"
                    value={area}
                    onChange={(e) => {
                      const v = parseInt(e.target.value);
                      setArea(isNaN(v) ? 0 : Math.min(Math.max(1, v), 5000));
                    }}
                    className="w-16 bg-transparent text-center text-sm font-semibold text-gold-500 outline-none p-1.5 font-mono"
                  />
                  <span className="text-xs text-gray-400 pr-3 font-mono">м²</span>
                </div>
              </div>
              
              <div className="px-2 py-4">
                <input
                  type="range"
                  min="5"
                  max="500"
                  step="5"
                  value={area}
                  onChange={(e) => setArea(parseInt(e.target.value))}
                  className="w-full h-1 bg-brand-dark/80 rounded-lg appearance-none cursor-pointer accent-gold-500 border border-brand-border"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-2.5">
                  <span>5 м²</span>
                  <span>100 м²</span>
                  <span>200 м²</span>
                  <span>300 м² (Скидка 15%)</span>
                  <span>500 м²</span>
                </div>
              </div>

              {/* Promo Banner for Discounts */}
              <div className="mt-4 flex items-center gap-3 bg-brand-dark/40 border border-brand-border/40 p-3 rounded text-xs text-gray-400">
                <Percent className="h-5 w-5 text-gold-500 shrink-0" />
                <div>
                  <span className="text-white font-medium">Система лояльности: </span>
                  от 50 м² скидка <span className="text-gold-500 font-semibold">5%</span>, от 150 м² — <span className="text-gold-500 font-semibold">10%</span>, от 300 м² и выше — <span className="text-gold-500 font-semibold">15%</span> на объем холста!
                </div>
              </div>
            </div>

            {/* Step 3: Architecture Variables */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Application Field */}
              <div className="p-6 bg-brand-card rounded-lg border border-brand-border/60">
                <h3 className="font-display font-semibold text-sm text-gray-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="h-5 w-5 bg-gold-500/10 text-gold-500 rounded-full flex items-center justify-center font-mono text-xs font-semibold">3</span>
                  Где применяется?
                </h3>
                <div className="flex flex-col gap-2.5">
                  {[
                    { id: "Interior", label: "Интерьеры (Стандарт)", desc: "Сухие и влажные зоны гостиных, душевых" },
                    { id: "Facade", label: "Фасад здания (+8%)", desc: "Стойкость к ветровым нагрузкам, морозам" },
                    { id: "Landscaping", label: "Благоустройство (+12%)", desc: "Входные зоны, ступени, малые формы" }
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      onClick={() => setApplication(opt.id)}
                      className={`flex items-start gap-3 p-3 rounded border cursor-pointer select-none transition-all ${
                        application === opt.id
                          ? "bg-gold-500/5 border-gold-500 text-white"
                          : "bg-brand-dark/20 border-brand-border/50 text-gray-400 hover:border-gray-700"
                      }`}
                    >
                      <input
                        type="radio"
                        name="application-calc"
                        checked={application === opt.id}
                        onChange={() => {}}
                        className="mt-1 accent-gold-500 cursor-pointer"
                      />
                      <div>
                        <div className="text-xs font-display font-medium text-gray-200">{opt.label}</div>
                        <div className="text-[10px] text-gray-500 mt-0.5">{opt.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Format / Sizing */}
              <div className="p-6 bg-brand-card rounded-lg border border-brand-border/60">
                <h3 className="font-display font-semibold text-sm text-gray-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="h-5 w-5 bg-gold-500/10 text-gold-500 rounded-full flex items-center justify-center font-mono text-xs font-semibold">4</span>
                  Формат листов холста
                </h3>
                <div className="flex flex-col gap-2.5">
                  {[
                    { id: "standard", label: "600 x 1200 мм (Базовый)", desc: "Компактный формат, минимальный вес" },
                    { id: "large", label: "1200 x 2400 мм (+15%)", desc: "Максимально бесшовная плоскость • Бестселлер", badge: "Best Choice" },
                    { id: "ultra", label: "1200 x 3000 мм (+25%)", desc: "Гигантские цельные слэбы на высоту этажа" }
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      onClick={() => setFormat(opt.id)}
                      className={`flex items-start gap-3 p-3 rounded border cursor-pointer select-none transition-all relative overflow-hidden ${
                        format === opt.id
                          ? "bg-gold-500/5 border-gold-500 text-white"
                          : "bg-brand-dark/20 border-brand-border/50 text-gray-400 hover:border-gray-700"
                      }`}
                    >
                      {opt.badge && (
                        <div className="absolute top-0 right-0 bg-gold-500 text-brand-dark text-[8px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded-bl">
                          {opt.badge}
                        </div>
                      )}
                      <input
                        type="radio"
                        name="format-calc"
                        checked={format === opt.id}
                        onChange={() => {}}
                        className="mt-1 accent-gold-500 cursor-pointer"
                      />
                      <div>
                        <div className="text-xs font-display font-medium text-gray-200">{opt.label}</div>
                        <div className="text-[10px] text-gray-500 mt-0.5">{opt.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

            </div>

            {/* Step 4: Optional Premium Services */}
            <div className="p-6 bg-brand-card rounded-lg border border-brand-border/60">
              <h2 className="font-display font-semibold text-sm text-gray-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="h-5 w-5 bg-gold-500/10 text-gold-500 rounded-full flex items-center justify-center font-mono text-xs font-semibold">5</span>
                Сопутствующие сертифицированные адгезивы и покрытия
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Sealant */}
                <label className="flex items-start gap-3 p-3 bg-brand-dark/30 hover:bg-brand-dark/50 border border-brand-border/80 rounded cursor-pointer select-none transition-colors">
                  <input
                    type="checkbox"
                    checked={hasSealant}
                    onChange={(e) => setHasSealant(e.target.checked)}
                    className="mt-1 accent-gold-500 h-4 w-4 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                      Гидрофобный лак GeArch
                      <span className="text-[10px] bg-brand-border text-gray-400 px-1 py-0.2 rounded font-mono">+250 ₽/м²</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-0.5">
                      Специализированная финишная пропитка. Защищает поры от жиров, грибка, гарантирует легкий уход.
                    </p>
                  </div>
                </label>

                {/* Flexible Glue */}
                <label className="flex items-start gap-3 p-3 bg-brand-dark/30 hover:bg-brand-dark/50 border border-brand-border/80 rounded cursor-pointer select-none transition-colors">
                  <input
                    type="checkbox"
                    checked={hasGlue}
                    onChange={(e) => setHasGlue(e.target.checked)}
                    className="mt-1 accent-gold-500 h-4 w-4 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                      Высокоэластичный клей GeGlue
                      <span className="text-[10px] bg-brand-border text-gray-400 px-1 py-0.2 rounded font-mono">+450 ₽/м²</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-0.5">
                      Готовая акриловая дисперсионная смесь класса деформативности S2. Исключает оползание.
                    </p>
                  </div>
                </label>

                {/* Chief Installation */}
                <label className="flex items-start gap-3 p-3 bg-brand-dark/30 hover:bg-brand-dark/50 border border-brand-border/80 rounded cursor-pointer select-none transition-colors">
                  <input
                    type="checkbox"
                    checked={hasChiefInstall}
                    onChange={(e) => setHasChiefInstall(e.target.checked)}
                    className="mt-1 accent-gold-500 h-4 w-4 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                      Шеф-монтаж технолога
                      <span className="text-[10px] bg-brand-border text-gray-400 px-1 py-0.2 rounded font-mono">+15 000 ₽</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-0.5">
                      Выезд нашего инженера на объект. Экспертный замер, обучение бригады, контроль швов.
                    </p>
                  </div>
                </label>

                {/* Custom Color Match */}
                <label className="flex items-start gap-3 p-3 bg-brand-dark/30 hover:bg-brand-dark/50 border border-brand-border/80 rounded cursor-pointer select-none transition-colors">
                  <input
                    type="checkbox"
                    checked={hasCustomColor}
                    onChange={(e) => setHasCustomColor(e.target.checked)}
                    className="mt-1 accent-gold-500 h-4 w-4 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                      Индивидуальный колеровочный подбор
                      <span className="text-[10px] bg-brand-border text-gray-400 px-1 py-0.2 rounded font-mono">+12 000 ₽</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-0.5">
                      Адаптация оттенка материала к вашей мебели или фасадным деталям по каталогу RAL/NCS.
                    </p>
                  </div>
                </label>
              </div>
            </div>

          </div>

          {/* Results Column (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
            
            {/* Calculation Card */}
            <div className="bg-brand-card rounded-lg border border-gold-500/20 p-6 shadow-xl relative overflow-hidden">
              {/* Highlight ribbon */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-700 via-gold-500 to-gold-600"></div>

              <div className="flex items-center justify-between mb-6">
                <span className="text-xs uppercase tracking-wider text-gray-400 font-mono">Смета проекта</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-gold-500/10 text-gold-500 border border-gold-500/25">
                  Цены 2026 года
                </span>
              </div>

              {/* Major Items list */}
              <div className="flex flex-col gap-3 pb-6 border-b border-brand-border/80">
                <div className="flex justify-between items-start text-xs">
                  <div>
                    <span className="text-gray-300 font-display font-medium">Коллекция:</span>
                    <p className="text-gray-400 mt-0.5">{activeMaterial.title} ({activeMaterial.titleRu})</p>
                  </div>
                  <span className="text-white font-mono">{activeMaterial.priceFrom} ₽/м²</span>
                </div>

                <div className="flex justify-between items-start text-xs">
                  <div>
                    <span className="text-gray-300 font-display font-medium">Суммарная площадь:</span>
                    <p className="text-gray-400 mt-0.5">Формат {calculation.formatLabel}</p>
                  </div>
                  <span className="text-white font-mono">{area} м²</span>
                </div>

                <div className="flex justify-between items-start text-xs">
                  <div>
                    <span className="text-gray-300 font-display font-medium">Область использования:</span>
                    <p className="text-gray-400 mt-0.5">{calculation.appLabel}</p>
                  </div>
                  <span className="text-gray-400 font-mono">мн. x{calculation.pricePerSqm / activeMaterial.priceFrom > 1 ? (calculation.pricePerSqm / activeMaterial.priceFrom).toFixed(2) : "1.0"}</span>
                </div>
              </div>

              {/* Subtotal Breakdowns */}
              <div className="flex flex-col gap-2.5 py-5 border-b border-brand-border/80 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Объем холстов GeArch:</span>
                  <span className="text-gray-300 font-mono">{calculation.materialCost.toLocaleString()} ₽</span>
                </div>

                {hasSealant && (
                  <div className="flex justify-between">
                    <span>Финишный лак (пропитка):</span>
                    <span className="text-gray-300 font-mono">+{calculation.sealantCost.toLocaleString()} ₽</span>
                  </div>
                )}

                {hasGlue && (
                  <div className="flex justify-between">
                    <span>Полимерный клей GeGlue:</span>
                    <span className="text-gray-300 font-mono">+{calculation.glueCost.toLocaleString()} ₽</span>
                  </div>
                )}

                {hasChiefInstall && (
                  <div className="flex justify-between">
                    <span>Инженерное сопровождение:</span>
                    <span className="text-gray-300 font-mono">+{calculation.chiefInstallCost.toLocaleString()} ₽</span>
                  </div>
                )}

                {hasCustomColor && (
                  <div className="flex justify-between">
                    <span>Подбор тона по вееру RAL:</span>
                    <span className="text-gray-300 font-mono">+{calculation.customColorCost.toLocaleString()} ₽</span>
                  </div>
                )}

                {calculation.discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-400 bg-emerald-500/5 p-2 rounded border border-emerald-500/10">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" />
                      Оптовая скидка {calculation.discountPercent}%:
                    </span>
                    <span className="font-semibold font-mono">-{calculation.discountAmount.toLocaleString()} ₽</span>
                  </div>
                )}
              </div>

              {/* WEIGHT & SPECS METADATA */}
              <div className="py-4 bg-brand-dark/40 rounded border border-brand-border/40 p-4 mt-4 flex items-center justify-between text-xs text-gray-400 gap-4">
                <div className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-gold-500 shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase font-mono block tracking-wider text-gray-500">Вес груза (приблизительно)</span>
                    <span className="text-white font-semibold font-mono">{calculation.estimatedWeightKg} кг</span>
                  </div>
                </div>
                <div className="text-right text-[10px] text-gray-500">
                  <span className="block">Легче керамогранита в 5-7 раз!</span>
                  <span className="text-gold-500 block hover:underline cursor-pointer">Тариф доставки</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="mt-8 mb-6">
                <span className="text-xs uppercase tracking-wider text-gray-400 font-mono">Итоговая стоимость</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl md:text-4xl font-display font-semibold text-gold-500 tracking-tight font-mono">
                    {calculation.total.toLocaleString()}
                  </span>
                  <span className="text-lg text-white font-display">₽</span>
                </div>
                <p className="text-[10px] text-gray-500 mt-1">
                  Стоимость ориентировочная. Включает НДС 20%. Окончательный расчет зависит от геометрии стен.
                </p>
              </div>

              {/* Download / Submit Lead Section */}
              <div className="mt-6 pt-6 border-t border-brand-border">
                {!calcSubmitted ? (
                  <div className="flex flex-col gap-4">
                    <div className="bg-brand-dark/20 p-4 border border-brand-border/60 rounded">
                      <p className="text-xs text-gray-300 font-medium mb-3">
                        Желаете закрепить скидку и получить развернутое КП в PDF?
                      </p>
                      <LeadForm
                        formContext={`Расчет калькулятора: ${activeMaterial.title} на площадь ${area} кв.м`}
                        ctaText="Получить расчет со скидкой"
                        showNameField={true}
                        showAreaField={false}
                        onSuccess={() => setCalcSubmitted(true)}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4 text-xs text-green-400 flex flex-col items-center gap-2">
                    <div className="h-10 w-10 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full flex items-center justify-center animate-pulse">
                      <Check className="h-5 w-5" />
                    </div>
                    <span>Расчет отправлен! Мы подготовим PDF-спецификацию и отправим вам на WhatsApp.</span>
                    <button
                      onClick={() => setCalcSubmitted(false)}
                      className="text-[10px] text-gray-500 hover:text-white underline mt-2 bg-transparent border-0 cursor-pointer outline-none"
                    >
                      Рассчитать проект заново
                    </button>
                  </div>
                )}
              </div>

            </div>

            {/* Engineer Help Box */}
            <div className="bg-brand-card p-5 border border-brand-border/60 rounded-lg flex items-start gap-3">
              <Info className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">
                  Нужен нестандартный раскрой?
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Помимо стандартных форматов, фабрика GeArch выпускает радиальные, ригельные раскладки и декоры по индивидуальным чертежам архитекторов. Свяжитесь напрямую с техническим бюро по тел: <a href="tel:+74950000000" className="text-gold-500 hover:underline">+7 (495) 000-00-00</a>
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
