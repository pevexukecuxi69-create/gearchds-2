import React, { useState, useEffect } from "react";
import { ShieldAlert, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user already accepted cookie terms
    const accepted = localStorage.getItem("gearch_cookies_accepted");
    if (!accepted) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 3000); // Wait 3 seconds before showing
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("gearch_cookies_accepted", "true");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          id="cookie-consent-banner"
          className="fixed bottom-6 right-6 left-6 md:left-auto md:max-w-sm bg-brand-card/95 backdrop-blur border border-gold-500/10 rounded-lg p-5 shadow-2xl z-50 flex items-start gap-4"
        >
          <div className="h-9 w-9 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500 shrink-0 border border-gold-500/20">
            <ShieldAlert className="h-4 w-4" />
          </div>

          <div className="flex-1">
            <h4 className="text-xs font-semibold uppercase text-white font-display tracking-wider mb-1">
              Обработка файлов Cookie
            </h4>
            <p className="text-[11px] text-gray-400 leading-relaxed font-sans mb-3">
              Мы используем файлы cookie для анализа трафика и повышения удобства пользования сайтом. Продолжая навигацию по сайту GeArch, вы соглашаетесь с условиями хранения данных.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={handleAccept}
                className="bg-gold-500 hover:bg-gold-600 text-brand-dark px-4 py-1.5 rounded text-[10px] font-display font-semibold uppercase tracking-wider cursor-pointer outline-none transition-colors"
              >
                Согласен
              </button>
              <button
                onClick={() => setIsVisible(false)}
                className="text-[10px] text-gray-500 hover:text-white transition-colors outline-none h-6"
              >
                Отклонить
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsVisible(false)}
            className="text-gray-600 hover:text-white transition-colors cursor-pointer outline-none mt-1"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
