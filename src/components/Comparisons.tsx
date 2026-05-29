import React from "react";
import { Check, X, HelpCircle, Shield, ArrowRight } from "lucide-react";

interface ComparisonRowProps {
  feature: string;
  gearch: string | React.ReactNode;
  stone: string;
  tile: string;
  isPositive?: boolean;
}

function ComparisonRow({ feature, gearch, stone, tile, isPositive = true }: ComparisonRowProps) {
  return (
    <tr className="border-b border-brand-border/60 hover:bg-brand-card/40 transition-colors">
      <td className="py-4 px-4 text-xs font-medium text-gray-300 font-display">
        {feature}
      </td>
      <td className="py-4 px-4 text-xs text-white bg-gold-500/5 border-l border-r border-gold-500/10 font-semibold font-mono">
        {gearch}
      </td>
      <td className="py-4 px-4 text-xs text-gray-400 font-mono">
        {stone}
      </td>
      <td className="py-4 px-4 text-xs text-gray-400 font-mono">
        {tile}
      </td>
    </tr>
  );
}

export function Comparisons() {
  return (
    <div id="comparisons-table" className="w-full bg-brand-dark/30 rounded-lg border border-brand-border/80 overflow-hidden shadow-2xl p-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div>
          <span className="text-[10px] uppercase font-mono text-gold-500 tracking-widest block font-bold">
            Выверенно инженерами
          </span>
          <h3 className="font-display font-semibold text-lg text-white uppercase tracking-wider mt-0.5">
            Почему GeArch лучше стандартных решений
          </h3>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-500 text-[10px] uppercase font-mono rounded">
          <Shield className="h-3 w-3" />
          Гарантия фабрики 25 лет
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-brand-border text-[10px] font-mono text-gray-500 uppercase tracking-wider">
              <th className="py-3 px-4 font-normal">Параметр сравнения</th>
              <th className="py-3 px-4 text-gold-500 font-semibold bg-gold-500/5">Гибкая керамика GeArch</th>
              <th className="py-3 px-4 font-normal">Натуральный камень</th>
              <th className="py-3 px-4 font-normal">Керамогранит (плиты)</th>
            </tr>
          </thead>
          <tbody>
            <ComparisonRow
              feature="Вес облицовки на 1 м²"
              gearch="3.5 - 4.5 кг (Минимальный)"
              stone="45 - 80 кг (Экстремальный)"
              tile="16 - 28 кг (Тяжелый)"
            />
            <ComparisonRow
              feature="Гибкость и укладка на колонны"
              gearch={
                <span className="flex items-center gap-1 text-gold-500 font-semibold font-sans">
                  Да (Изгиб до 360°)
                </span>
              }
              stone="Исключено (Только распил)"
              tile="Исключено (Хрупкий слом)"
            />
            <ComparisonRow
              feature="Толщина материала"
              gearch="3.0 - 4.8 мм"
              stone="20.0 - 50.0 мм"
              tile="9.0 - 20.0 мм"
            />
            <ComparisonRow
              feature="Монтаж (подсистемы)"
              gearch="Прямо на клей (Без анкеров)"
              stone="Тяжелая металл. подсистема"
              tile="Дорогая скрытая подсистема"
            />
            <ComparisonRow
              feature="Угроза растрескивания стен"
              gearch="Исключена (Тянется при усадке)"
              stone="Высокая при деформациях"
              tile="Высокая (Лопается от пустот)"
            />
            <ComparisonRow
              feature="Бюджет проекта 'под ключ'"
              gearch={
                <span className="text-emerald-400 font-semibold">От 4 500 ₽ / м² с работой</span>
              }
              stone="От 18 000 ₽ / м² с подсистемой"
              tile="От 8 500 ₽ / м² со скрытым крепежом"
            />
          </tbody>
        </table>
      </div>

      {/* Highlights underneath */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-brand-border/60">
        <div className="p-4 bg-brand-card rounded border border-brand-border/40 text-xs">
          <span className="text-white font-semibold block uppercase tracking-wider mb-1 font-display">
            Простая транспортировка
          </span>
          <p className="text-gray-400 leading-relaxed font-sans">
            Гибкие холсты поставляются в экономичной горизонтальной паллетной упаковке, снижая затраты на доставку до объекта на 80%.
          </p>
        </div>

        <div className="p-4 bg-brand-card rounded border border-brand-border/40 text-xs">
          <span className="text-white font-semibold block uppercase tracking-wider mb-1 font-display">
            Монтаж силами 1 человека
          </span>
          <p className="text-gray-400 leading-relaxed font-sans">
            Никаких тяжелых тельферов или вакуумных присосок. Лист кроится обычным строительным ножом и клеится силами одного монтажника.
          </p>
        </div>

        <div className="p-4 bg-brand-card rounded border border-brand-border/40 text-xs">
          <span className="text-white font-semibold block uppercase tracking-wider mb-1 font-display">
            Тактильное превосходство
          </span>
          <p className="text-gray-400 leading-relaxed font-sans">
            Материал полностью натурален на ощупь, сохраняя прохладу камня, шероховатость бетона или деликатный рельеф дерева.
          </p>
        </div>
      </div>
    </div>
  );
}
