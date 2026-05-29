import React, { useState } from "react";
import { Check, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LeadFormProps {
  formContext: string;
  ctaText: string;
  showNameField?: boolean;
  showAreaField?: boolean;
  buttonClass?: string;
  onSuccess?: () => void;
}

export function LeadForm({
  formContext,
  ctaText,
  showNameField = true,
  showAreaField = false,
  buttonClass = "",
  onSuccess
}: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [selectedApplication, setSelectedApplication] = useState("Отделка интерьера");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!phone) {
      setError("Пожалуйста, введите корректный номер телефона");
      return;
    }

    // Basic Russian phone length check
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setError("Пожалуйста, введите номер полностью (минимум 10 цифр)");
      return;
    }

    setLoading(true);

    // Simulate server submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Save to localStorage so submissions persist
      const existingLeadsString = localStorage.getItem("gearch_leads");
      const existingLeads = existingLeadsString ? JSON.parse(existingLeadsString) : [];
      const newLead = {
        id: Date.now().toString(),
        name: name || "Анонимный клиент",
        phone,
        area: area || null,
        application: showAreaField ? selectedApplication : null,
        context: formContext,
        date: new Date().toLocaleString("ru-RU")
      };
      localStorage.setItem("gearch_leads", JSON.stringify([newLead, ...existingLeads]));

      if (onSuccess) {
        onSuccess();
      }
    }, 1200);
  };

  // Format phone number live as user types
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Keep digits and plus sign
    value = value.replace(/[^0-9+]/g, "");
    if (value.startsWith("8")) value = "+7" + value.slice(1);
    else if (value.startsWith("9")) value = "+7" + value;
    else if (!value.startsWith("+") && value.length > 0) value = "+" + value;
    setPhone(value);
  };

  return (
    <div id="lead-form-wrapper" className="relative w-full">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="lead-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-4"
          >
            {showNameField && (
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-mono">
                  Ваше имя
                </label>
                <input
                  type="text"
                  placeholder="Константин"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-dark/40 border border-brand-border/80 focus:border-gold-500 rounded px-4 py-3 text-sm text-gray-100 outline-none transition-all placeholder:text-gray-600 focus:bg-brand-dark/80"
                />
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-mono">
                Телефон <span className="text-gold-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="+7 (995) 000-00-00"
                value={phone}
                onChange={handlePhoneChange}
                required
                className={`w-full bg-brand-dark/40 border ${
                  error ? "border-red-500" : "border-brand-border/80"
                } focus:border-gold-500 rounded px-4 py-3 text-sm text-gray-100 outline-none transition-all placeholder:text-gray-600 focus:bg-brand-dark/80`}
              />
              {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
            </div>

            {showAreaField && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-mono">
                    Площадь укладки, м²
                  </label>
                  <input
                    type="number"
                    placeholder="45"
                    min="1"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full bg-brand-dark/40 border border-brand-border/80 focus:border-gold-500 rounded px-4 py-3 text-sm text-gray-100 outline-none transition-all placeholder:text-gray-600 focus:bg-brand-dark/80"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-mono">
                    Где применяется
                  </label>
                  <select
                    value={selectedApplication}
                    onChange={(e) => setSelectedApplication(e.target.value)}
                    className="w-full bg-brand-dark/40 border border-brand-border/85 focus:border-gold-500 rounded px-4 py-3 text-sm text-gray-100 outline-none transition-all focus:bg-brand-dark/80 font-sans cursor-pointer h-[46px]"
                  >
                    <option value="Отделка фасада" className="bg-brand-card">Отделка фасада</option>
                    <option value="Отделка интерьера" className="bg-brand-card">Отделка интерьера</option>
                    <option value="Благоустройство" className="bg-brand-card">Благоустройство</option>
                  </select>
                </div>
              </div>
            )}

            <p className="text-[11px] text-gray-500 leading-relaxed mt-1">
              Нажимая кнопку, вы подтверждаете соответствие с условиями <span className="underline cursor-pointer hover:text-gold-500 transition-colors">Политики конфиденциальности</span> и даете согласие на обработку персональных данных.
            </p>

            <button
              type="submit"
              disabled={loading}
              className={`relative overflow-hidden w-full bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-500 text-brand-dark font-display font-medium text-sm py-3.5 px-6 rounded uppercase tracking-wider shadow-lg hover:shadow-gold-500/10 cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-2 mt-2 ${buttonClass}`}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-brand-dark" />
                  <span>Отправка данных...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-brand-dark animate-pulse" />
                  <span>{ctaText}</span>
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success-form"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center p-6 border border-gold-500/20 bg-brand-card rounded-lg overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-1 bg-gold-500/10 rounded-bl-lg text-[10px] text-gold-500 font-mono">
              Lead Secured
            </div>
            <div className="h-16 w-16 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500 mb-4 animate-bounce">
              <Check className="h-8 w-8" />
            </div>
            <h3 className="font-display font-semibold text-lg text-white mb-2 uppercase tracking-wide">
              Заявка успешно принята!
            </h3>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed mb-4">
              Мы зафиксировали ваш интерес к направлению{" "}
              <strong className="text-gold-500">{formContext}</strong>. Наш ведущий
              дизайн-консультант GeArch свяжется с вами по номеру{" "}
              <span className="text-white font-semibold">{phone}</span> в течение 10
              минут для уточнения параметров.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-gold-500 hover:text-white transition-all underline outline-none"
            >
              Отправить еще раз
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
