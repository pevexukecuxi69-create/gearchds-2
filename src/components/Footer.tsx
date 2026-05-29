import React from "react";
import { MapPin, Mail, Phone, Calendar, Clock, Globe, ArrowUpRight } from "lucide-react";

interface FooterProps {
  onNavigate: (view: "home" | "catalog" | "calculator" | "contacts") => void;
  activeView: string;
}

export function Footer({ onNavigate, activeView }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-section" className="bg-brand-dark border-t border-brand-border pt-16 pb-8 px-4 md:px-8 relative overflow-hidden">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-brand-border/60">
          
          {/* Col 1 (4 Columns): Brand signature */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-2xl text-white tracking-widest">
                Ge<span className="text-gold-500">Arch</span>
              </span>
              <span className="text-[9px] font-mono border border-gold-500/20 bg-gold-500/5 text-gold-500 px-2 py-0.5 rounded uppercase tracking-widest">
                Mineral Canvas
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-sm">
              Инновационное научно-производственное объединение. Выпускаем гибкую керамику премиум-класса на запатентованной акрил-кварцевой минеральной основе с 2018 года.
            </p>

            <div className="flex items-center gap-3.5 mt-2">
              {/* WhatsApp icon */}
              <a
                href="https://wa.me/74950000000"
                target="_blank"
                rel="noreferrer"
                className="hover:scale-105 transition-transform"
                title="Связаться по WhatsApp"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrxa0UGRpmG8B8lfcfTgLadWVK58Bw8QoE3RFJlcRxR0b9RAG91_0lLKSd0C9WdXNIKUMixKENiQejDxBphRXRJI6q4SkiWynwLJGy1sB6OzBuJ6k980B46IijNwOgGof5qSYJNK_-k8Ia3wZ5OSlSw0hiCpBDeSusuRyYSZMfsnTFGNaV-q5bajwQx5D17sN-GT0meQ3C2BZws_4LkO-BJiuS0UMSzk24X103rV04KMIh3X8S4fiD44-ptwbh6RUV6CIcPxWdwEhP"
                  alt="WhatsApp"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full bg-brand-dark/40 border border-brand-border p-1.5 hover:border-gold-500/40"
                />
              </a>

              {/* Telegram icon */}
              <a
                href="https://t.me/gearch_flexible"
                target="_blank"
                rel="noreferrer"
                className="hover:scale-105 transition-transform"
                title="Написать в Telegram"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD55HV4YTV5LfU3qqTy6HpUtCFbVKy3qUJqjEwFFyts4b3IWFj1MmwlNXbOCRFDbElLFTmzrHyxuHrda77w4072PqrL098Rl8q3Hb0m95PfhJEdmD2lr9EEXG0LX1zrILaJkj3uZDllQ0FpDZZEVfUaWGGxTDWH2UQ5FW2doqar4QPVSZqt7gDZBm5fV4BnKL449aOxVGa4cYMV6wlvAjf2vR9ycHs1XABRO2yaSIupJt3kxHXTq0QVL5KBHSaJMdgvuuimV4ijRf9m"
                  alt="Telegram"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full bg-brand-dark/40 border border-brand-border p-1.5 hover:border-gold-500/40"
                />
              </a>
            </div>
          </div>

          {/* Col 2 (3 Columns): Contacts & Schedule */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-semibold">
              Шоурум и представительство
            </h4>

            <div className="flex flex-col gap-3 text-xs text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                <span>г. Москва, ул. Космонавтов, д. 18, оф. 415</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold-500 shrink-0" />
                <a href="mailto:info@gearch.ru" className="hover:text-white transition-colors">
                  info@gearch.ru
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold-500 shrink-0" />
                <a href="tel:+74950000000" className="hover:text-white transition-colors font-mono font-semibold">
                  +7 (495) 000-00-00
                </a>
              </div>

              <div className="flex items-start gap-2.5 mt-1 border-t border-brand-border/40 pt-3">
                <Clock className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-gray-500 uppercase font-mono block">График работы</span>
                  <span>Пн-Пт: 09:00 - 19:00 • Сб-Вс: Выездные встречи по замеру</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3 (2 Columns): Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-semibold">
              Карта навигации
            </h4>

            <div className="flex flex-col gap-2.5 text-xs text-gray-400">
              {[
                { view: "home", label: "Главная страница" },
                { view: "catalog", label: "Коллекции" },
                { view: "calculator", label: "Калькулятор цен" },
                { view: "contacts", label: "Контакты шоурума" }
              ].map((link) => {
                const isActive = activeView === link.view;
                return (
                  <button
                    key={link.view}
                    onClick={() => {
                      onNavigate(link.view as any);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`text-left hover:text-white cursor-pointer transition-colors outline-none flex items-center justify-between group ${
                      isActive ? "text-gold-500 font-semibold" : ""
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-[9px] text-gray-600 group-hover:text-gold-500 opacity-0 group-hover:opacity-100 transition-all font-mono">
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Col 4 (3 Columns): Stylized maps widget */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-semibold">
              Интерактивная карта
            </h4>

            <div className="aspect-[16/10] w-full bg-brand-light border border-brand-border/80 rounded overflow-hidden relative shadow group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8WYwrNaLQUSG8p05ei57EfLpa0hJP-SCQ4uLztjEeE1jnYZhgexS5FF59nMfLheu7KhI91O0eleOZvFDWnNNUurjcn-QXFI2wQGFuNO-sz0ed59QiXwSbD3No_EDsuJtPtwpJ8lehypBqhRNxXmVBqamej-PncDvCei-BOQfYUQVmsKRBt8dYu9QCT02LiSzePRXhgwXvzZEIpPDXAWvvWe0vBSF15INkN0FdRb3jTomabpTe0Ayl2i_2w9PKVLmfc96WztAXigtG"
                alt="GeArch Шоурум Схема"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover grayscale brightness-85 contrast-125 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />
              
              {/* Floating marker pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-pulse">
                <div className="px-2 py-0.5 bg-brand-dark/95 border border-gold-500 text-[8px] font-mono uppercase tracking-widest rounded text-gold-500 shadow-md">
                  GeArch
                </div>
                <div className="h-2 w-2 bg-gold-500 rounded-full border border-white mt-1 shadow" />
              </div>
            </div>
          </div>

        </div>

        {/* Closing notes */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-[11px] text-gray-600 font-mono gap-4">
          <div>
            <span>&copy; 2018 - {currentYear} ООО «GeArch Гибкие Системы». Все права защищены.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hover:text-gray-400 cursor-pointer">Карта сайта</span>
            <span className="hover:text-gray-400 cursor-pointer">Политика безопасности</span>
            <span className="hover:text-gray-400 cursor-pointer flex items-center gap-0.5">
              En Version
              <ArrowUpRight className="h-2.5 w-2.5" />
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
