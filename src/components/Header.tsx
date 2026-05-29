import React, { useState, useEffect } from "react";
import { Phone, Menu, X, Sparkles, Send } from "lucide-react";
import { LeadForm } from "./LeadForm";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeView: "home" | "catalog" | "calculator" | "contacts" | "collection-detail";
  onNavigate: (view: "home" | "catalog" | "calculator" | "contacts") => void;
}

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);

  // Monitor screen scroll to add backdrop-blur to Nav
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Главная" },
    { id: "catalog", label: "Коллекции" },
    { id: "calculator", label: "Калькулятор" },
    { id: "contacts", label: "Контакты" }
  ];

  return (
    <>
      <header
        id="app-navigation-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-brand-dark/90 backdrop-blur-md border-b border-brand-border py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo Branding */}
          <div
            onClick={() => {
              onNavigate("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <span className="font-display font-black text-2xl text-white tracking-widest transition-colors duration-300">
              Ge<span className="text-gold-500 group-hover:text-gold-600">Arch</span>
            </span>
            <span className="hidden sm:inline-block text-[8px] font-mono border border-gold-500/20 bg-gold-500/5 text-gold-500 px-1.5 py-0.5 rounded tracking-widest uppercase">
              2026 Edition
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-display font-medium uppercase tracking-wider">
            {navLinks.map((link) => {
              // Highlight if view is corresponding or if sub-view matches parent logical route
              let isActive = activeView === link.id;
              if (link.id === "catalog" && activeView === "collection-detail") {
                isActive = true;
              }

              return (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id as any);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`relative py-1 hover:text-white transition-colors cursor-pointer outline-none ${
                    isActive ? "text-gold-500" : "text-gray-400"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-line-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right side Actions (Callback and Phone) */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:+74950000000"
              className="text-xs font-mono font-medium text-gray-300 hover:text-gold-500 transition-colors"
            >
              +7 (495) 000-00-00
            </a>

            <button
              onClick={() => setIsCallbackOpen(true)}
              className="px-4 py-2 bg-transparent hover:bg-gold-500/5 border border-gold-500/30 text-gold-500 hover:text-white rounded text-[11px] font-display font-semibold uppercase tracking-wider cursor-pointer outline-none transition-all duration-300"
            >
              Заказать звонок
            </button>
          </div>

          {/* Mobile phone + Hamburger buttons */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href="tel:+74950000000"
              className="p-2 bg-brand-card border border-brand-border/60 text-gold-500 rounded-full hover:bg-brand-dark transition-colors"
              title="Позвонить нам"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 bg-brand-card border border-brand-border/60 text-gray-300 rounded-full hover:text-white hover:bg-brand-dark transition-all cursor-pointer outline-none"
            >
              {isMobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE SCREEN MENU DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[74px] left-0 right-0 bg-brand-card border-b border-brand-border z-30 md:hidden overflow-hidden shadow-2xl"
          >
            <div className="p-6 flex flex-col gap-5 text-sm uppercase tracking-wider font-display font-medium text-gray-300">
              {navLinks.map((link) => {
                const isActive = activeView === link.id || (link.id === "catalog" && activeView === "collection-detail");
                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      onNavigate(link.id as any);
                      setIsMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`text-left outline-none ${isActive ? "text-gold-500 font-bold" : "text-gray-400"}`}
                  >
                    {link.label}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-brand-border/60 flex flex-col gap-4">
                <a
                  href="tel:+74950000000"
                  className="text-sm font-mono font-semibold text-white flex items-center gap-2"
                >
                  <Phone className="h-4 w-4 text-gold-500" />
                  +7 (495) 000-00-00
                </a>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsCallbackOpen(true);
                  }}
                  className="w-full text-center bg-gold-500 text-brand-dark font-display font-semibold py-2.5 rounded text-xs uppercase tracking-wider cursor-pointer outline-none"
                >
                  Заказать звонок
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CALLBACK PHONE REQUEST DIALOG */}
      <AnimatePresence>
        {isCallbackOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brand-card border border-brand-border rounded-lg max-w-sm w-full p-6 md:p-8 relative overflow-hidden shadow-2xl"
            >
              {/* Close icon */}
              <button
                onClick={() => setIsCallbackOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white cursor-pointer outline-none bg-brand-dark/20 p-1 rounded-full border border-brand-border/40"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="text-center mb-6">
                <div className="h-10 w-10 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500 mx-auto mb-3 border border-gold-500/20">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white uppercase tracking-wide">
                  Обратный звонок
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mt-1">
                  Оставьте контакты и дежурный инженер GeArch перезвонит вам для консультации.
                </p>
              </div>

              {/* Embed Lead Form */}
              <LeadForm
                formContext="Обратный звонок (Хедер)"
                ctaText="ПЕРЕЗВОНИТЬ МНЕ"
                showNameField={true}
                buttonClass="py-3 text-xs"
                onSuccess={() => {}}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
