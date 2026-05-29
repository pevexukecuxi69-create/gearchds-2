import React, { useState } from "react";
import { Check, ArrowLeft, ArrowRight, Loader2, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Quiz() {
  const [step, setStep] = useState(1);
  const [application, setApplication] = useState<string | null>(null);
  const [texture, setTexture] = useState<string | null>(null);
  
  // Form states in Step 3
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState("");

  const handleNextStep = () => {
    if (step === 1 && !application) {
      alert("Пожалуйста, выберите область применения.");
      return;
    }
    if (step === 2 && !texture) {
      alert("Пожалуйста, выберите предпочтительную текстуру.");
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!phone) {
      setError("Пожалуйста, введите корректный номер телефона");
      return;
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setError("Пожалуйста, введите номер полностью");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setCompleted(true);

      // Save consultant lead to localStorage
      const existingLeads = localStorage.getItem("gearch_leads") 
        ? JSON.parse(localStorage.getItem("gearch_leads")!) 
        : [];
      
      const newLead = {
        id: Date.now().toString(),
        name: name || "Посетитель опроса",
        phone,
        context: "Дифровой Квиз-Консультант",
        details: {
          application,
          texture
        },
        date: new Date().toLocaleString("ru-RU")
      };
      
      localStorage.setItem("gearch_leads", JSON.stringify([newLead, ...existingLeads]));
    }, 1500);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    value = value.replace(/[^0-9+]/g, "");
    if (value.startsWith("8")) value = "+7" + value.slice(1);
    else if (value.startsWith("9")) value = "+7" + value;
    else if (!value.startsWith("+") && value.length > 0) value = "+" + value;
    setPhone(value);
  };

  // Progress bar calculation
  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div id="quiz-consultant" className="bg-brand-card rounded-lg border border-brand-border/80 overflow-hidden relative shadow-2xl">
      {/* Quiz Header Bar */}
      <div className="bg-brand-dark/60 border-b border-brand-border px-6 py-4 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-mono text-gold-500 tracking-widest block font-bold mb-0.5">
            Сервис подбора материалов
          </span>
          <h3 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
            Цифровой Консультант GeArch
          </h3>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-500 font-mono font-medium">Шаг {step} из 3</span>
        </div>
      </div>

      {/* Progress Line */}
      <div className="h-1 bg-brand-dark/80 relative w-full">
        <motion.div
          className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-gold-600 to-gold-500 h-full"
          initial={{ width: "33%" }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="p-6 min-h-[350px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {/* STEP 1: Application Select */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider mb-2">
                Где планируется применение гибкой керамики?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setApplication("Фасад здания");
                    setStep(2);
                  }}
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border transition-all cursor-pointer text-center outline-none ${
                    application === "Фасад здания"
                      ? "bg-gold-500/10 border-gold-500 text-white"
                      : "bg-brand-dark/20 border-brand-border/60 text-gray-400 hover:border-gray-600 hover:text-gray-200"
                  }`}
                >
                  <div className="h-12 w-12 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500 mb-4 font-mono font-bold text-lg border border-gold-500/20">
                    A
                  </div>
                  <span className="text-sm font-display font-semibold tracking-wide text-gray-100">Фасад здания</span>
                  <p className="text-[11px] text-gray-500 mt-1 max-w-[180px] leading-relaxed">
                    Высокая морозостойкость (F150), класс Г1, защита от УФ лучей
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setApplication("Интерьер");
                    setStep(2);
                  }}
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border transition-all cursor-pointer text-center outline-none ${
                    application === "Интерьер"
                      ? "bg-gold-500/10 border-gold-500 text-white"
                      : "bg-brand-dark/20 border-brand-border/60 text-gray-400 hover:border-gray-600 hover:text-gray-200"
                  }`}
                >
                  <div className="h-12 w-12 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500 mb-4 font-mono font-bold text-lg border border-gold-500/20">
                    B
                  </div>
                  <span className="text-sm font-display font-semibold tracking-wide text-gray-100">Внутренняя отделка</span>
                  <p className="text-[11px] text-gray-500 mt-1 max-w-[180px] leading-relaxed">
                    Экологичность 100%, влагостойкость для спа, легкость ухода
                  </p>
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Desire Texture */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider mb-2">
                Выберите желаемую текстуру
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    id: "Stone",
                    label: "Натуральный камень",
                    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDO2m5PyP4I6G7afPvRaWNgR_ecg95FO6sFzkrdyBKk4fCSWIO2FlTKkwmsoUn-apuJoBHwx84dKz_iQahFg-Xr2bVSkKxUgmaIoOQso3CecWVb0IFuvkTj31-zrTb8NIrjlKJVDlSpRDbvpWMx_MIUl0mxyRDQZoPC7bTOOnQAgIgTezt1ODRNgDDAKmVK_mpbBKEMf8nwRVY9zfMTtCVl97KxsoEomzP5VuHrg5AqzsyJrWKsH1mzws-ifsHThNHhEXOlVn8uMUnm"
                  },
                  {
                    id: "Concrete",
                    label: "Индустриальный бетон",
                    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZmkePP9LHOSxDE-KX35MmNLjF_5LPZ-5q11nmpBDJJyyslmaP6ymRtJL1kr2DqwiLkjEKiUk44C7Jey1exMCpzm0UM18nfaEXL61u1S5UE7bvcdjoIVpjCfpo-MMiacMoza8fvo3h0B9OKuge1zSMq3J0-ifEuIpIKvp2lcS5z9RLzuMJ-Gs1MzGzthMn2KG8jpyg2D7AUaDf-cSqUK0zx_UPDB8BUMVl6c2W6QmJUV_MBqelKpYP8n0nUgV85-DF6fuszIuWhYey"
                  },
                  {
                    id: "Wood",
                    label: "Ценное дерево",
                    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB27xNCJWRGdh6ZkzUP-ApFUI01Q6shNH8u4qiHxwMawmHdprmPKpaqSFnQLcPIHjuXpczjmmWDyyl7b5yKi6N56O3Rm_lgeNUFrWCbJ62Sb6vJbuSDkuOADtuvhFLI6BxtXhxsx-8bsCGJlxeSGvgB_TTuZi4lfEw4ChiwJqzbX1xIz1_MXig25vFFx84CPCavjiu4CSXoECcBwibm59EUxnb_2GNEp26qH8LUyoeazUK0TkG-Yo2Mrtn5w7Z3dnhwMlHMNH-HxU3C"
                  }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTexture(item.id);
                      setStep(3);
                    }}
                    className={`flex flex-col rounded border p-2 text-left cursor-pointer transition-all outline-none relative overflow-hidden group ${
                      texture === item.id
                        ? "bg-gold-500/10 border-gold-500 text-white"
                        : "bg-brand-dark/20 border-brand-border/60 text-gray-400 hover:border-gray-500 hover:text-gray-200"
                    }`}
                  >
                    <div className="h-24 w-full rounded overflow-hidden relative mb-2">
                      <img
                        src={item.imgUrl}
                        alt={item.label}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all group-hover:scale-105 pointer-events-none"
                      />
                    </div>
                    <span className="text-xs font-display font-medium text-gray-100">{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 3: Complete Lead Form */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-3"
            >
              {!completed ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <div className="text-center bg-gold-500/5 p-3 rounded border border-gold-500/10 flex items-center gap-3">
                    <BookOpen className="h-8 w-8 text-gold-500 shrink-0" />
                    <div className="text-left text-xs">
                      <span className="text-white font-medium block">Готово! Каталог сформирован</span>
                      Мы сгруппировали решения по запросу: <span className="text-gold-500 font-semibold">{texture === "Stone" ? "каменные" : texture === "Concrete" ? "бетонные" : "деревянные"}</span> текстуры для применения (<span className="text-gold-500">{application}</span>).
                    </div>
                  </div>

                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mt-2">
                    Введите контакты, чтобы скачать PDF-каталог тех. чертежей 2026:
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        placeholder="Ваше имя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-brand-dark/50 border border-brand-border/80 focus:border-gold-500 rounded px-3 py-2.5 text-xs text-gray-100 outline-none transition-all placeholder:text-gray-600"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Контактный телефон *"
                        value={phone}
                        onChange={handlePhoneChange}
                        required
                        className={`w-full bg-brand-dark/50 border ${
                          error ? "border-red-500" : "border-brand-border/80"
                        } focus:border-gold-500 rounded px-3 py-2.5 text-xs text-gray-100 outline-none transition-all placeholder:text-gray-600`}
                      />
                    </div>
                  </div>
                  {error && <p className="text-[11px] text-red-400 mt-0.5">{error}</p>}

                  <p className="text-[9px] text-gray-500 leading-tight">
                    Отправив форму, вы моментально зарезервируете кэшбек-карту скидки 10% на ваш первый закуп по номеру телефона.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-500 text-brand-dark font-display font-medium text-xs py-3 px-6 rounded uppercase tracking-wider hover:opacity-90 cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-2 mt-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-brand-dark" />
                        <span>Формируем ссылку...</span>
                      </>
                    ) : (
                      <>
                        <span>Скачать каталог PDF + Скидка</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-6">
                  <div className="h-12 w-12 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500 mb-3 border border-gold-500/20">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-display font-semibold text-sm text-white uppercase tracking-wide">
                    Успешно! Доступ открыт
                  </h4>
                  <p className="text-xs text-gray-400 max-w-sm mt-2 leading-relaxed">
                    Спасибо! Ссылка на PDF-файл подготовлена и отправлена по СМС / WhatsApp на номер <strong className="text-white">{phone}</strong>. Наши инженеры уже проверяют наличие образцов по вашему направлению (<strong className="text-gold-500">{texture} • {application}</strong>).
                  </p>
                  <button
                    onClick={() => {
                      setStep(1);
                      setApplication(null);
                      setTexture(null);
                      setCompleted(false);
                      setPhone("");
                      setName("");
                    }}
                    className="text-[10px] text-gold-500 hover:text-white underline mt-4 cursor-pointer"
                  >
                    Пройти опрос сначала
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back and Next navigation buttons for Step 2 and Step 3 (when not completed) */}
        {!completed && (
          <div className="flex items-center justify-between border-t border-brand-border/40 pt-4 mt-4">
            {step > 1 ? (
              <button
                onClick={handlePrevStep}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer bg-transparent border-0 outline-none"
              >
                <ArrowLeft className="h-3 w-3" />
                Назад
              </button>
            ) : (
              <span className="text-[10px] text-gray-600 font-mono">Выбор применения</span>
            )}

            {step < 3 && (
              <button
                onClick={handleNextStep}
                disabled={(step === 1 && !application) || (step === 2 && !texture)}
                className="flex items-center gap-1.5 text-xs text-gold-500 hover:text-white disabled:opacity-30 disabled:hover:text-gold-500 transition-colors cursor-pointer bg-transparent border-0 outline-none"
              >
                Далее
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
