import React, { useState, useMemo } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { LeadForm } from "./LeadForm";
import { Eye, MapPin, X, ArrowUpRight, Sparkles, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Portfolio() {
  const [filter, setFilter] = useState<"All" | "Facade" | "Interior" | "Commercial">("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter computation
  const filteredProjects = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="w-full">
      {/* Category selector tags */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {[
          { id: "All", label: "Все проекты" },
          { id: "Facade", label: "Фасады зданий" },
          { id: "Interior", label: "Интерьеры" },
          { id: "Commercial", label: "Коммерческие зоны" }
        ].map((btn) => {
          const isActive = filter === btn.id;
          return (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-display font-medium rounded transition-all cursor-pointer outline-none border ${
                isActive
                  ? "bg-gold-500 text-brand-dark border-gold-500 font-semibold shadow-lg shadow-gold-500/10"
                  : "bg-brand-card/60 text-gray-400 border-brand-border/60 hover:text-white hover:border-gray-600"
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Grid of Portfolio projects layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p, idx) => (
            <motion.div
              layout
              key={p.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => setSelectedProject(p)}
              className="group bg-brand-card rounded-lg border border-brand-border/60 overflow-hidden cursor-pointer relative shadow-lg hover:border-gold-500/30 transition-all flex flex-col h-full"
            >
              {/* Card visual banner */}
              <div className="aspect-[4/3] w-full overflow-hidden relative bg-brand-dark">
                <img
                  src={p.imgUrl}
                  alt={p.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                />
                
                {/* Overlay visual dimming and icons */}
                <div className="absolute inset-0 bg-brand-dark/40 opacity-100 group-hover:opacity-100 group-hover:bg-brand-dark/20 transition-all flex items-center justify-center">
                  <div className="h-10 w-10 bg-gold-500/15 border border-gold-500/30 text-gold-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform duration-300 scale-90 group-hover:scale-100">
                    <Eye className="h-5 w-5" />
                  </div>
                </div>

                {/* Location pin tag overlay */}
                <div className="absolute bottom-3 left-3 bg-brand-dark/80 backdrop-blur border border-brand-border/60 rounded px-2.5 py-1 text-[10px] text-gray-300 flex items-center gap-1.5 font-mono">
                  <MapPin className="h-3 w-3 text-gold-500" />
                  {p.subtitle.split("•")[0].trim()}
                </div>

                {/* Category badge */}
                <div className="absolute top-3 right-3 bg-gold-500 text-brand-dark text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded shadow-md">
                  {p.categoryRu}
                </div>
              </div>

              {/* Text metadata */}
              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <h4 className="font-display font-semibold text-white group-hover:text-gold-500 text-md tracking-tight uppercase transition-colors">
                    {p.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1.5 font-mono line-clamp-1">
                    {p.subtitle.split("•")[1] || p.subtitle}
                  </p>
                </div>

                {/* Tags mapping */}
                <div className="flex flex-wrap gap-1 mt-4 pt-4 border-t border-brand-border/40">
                  {p.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] bg-brand-dark/40 text-gray-400 px-2 py-0.5 border border-brand-border/20 rounded font-sans"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="text-[9px] text-gold-500 ml-auto flex items-center gap-0.5 font-mono group-hover:translate-x-0.5 transition-transform">
                    Подробнее
                    <ArrowUpRight className="h-2 w-2" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* DETAIL MODAL OVERLAY */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brand-card border border-brand-border rounded-lg max-w-4xl w-full relative overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-brand-dark/80 hover:bg-brand-dark/100 border border-brand-border/80 hover:border-gold-500 text-gray-400 hover:text-white rounded-full p-2 cursor-pointer z-10 transition-colors"
                id="close-project-modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Grid content columns */}
              {/* Left Column: Huge visual */}
              <div className="md:w-1/2 bg-brand-dark/80 relative flex items-center justify-center min-h-[300px] md:min-h-0">
                <img
                  src={selectedProject.imgUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover pointer-events-none absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent md:hidden" />
              </div>

              {/* Right Column: Descriptions & Form */}
              <div className="p-6 md:p-8 md:w-1/2 flex flex-col justify-between overflow-y-auto">
                <div className="mb-6">
                  {/* Category tag */}
                  <span className="text-[10px] uppercase font-mono text-gold-500 tracking-widest block font-bold mb-1">
                    {selectedProject.categoryRu}
                  </span>

                  <h3 className="font-display font-semibold text-xl text-white uppercase tracking-tight mb-2">
                    {selectedProject.title}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-gray-400 font-mono mb-4 pb-4 border-b border-brand-border/50">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-gold-500" />
                      {selectedProject.subtitle.split("•")[0].trim()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-gold-500" />
                      {selectedProject.tags.find((t) => t.match(/^\d{4}$/)) || "2026 год"}
                    </span>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed font-sans mb-4">
                    Данный проект представляет собой монолитное технологическое решение фабрики GeArch. Легкий холст гибкой керамики позволил отказаться от возведения утяжеленных опорных каркасов металлической подсистемы, сэкономив до 30% бюджета заказчика на материалы и высотный монтаж.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] bg-brand-dark/50 text-gray-300 border border-brand-border/60 px-2.5 py-1 rounded font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Micro form */}
                <div className="pt-6 border-t border-brand-border bg-brand-dark/20 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="h-4 w-4 text-gold-500 animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase text-white font-display tracking-wider">
                      Узнать стоимость подобного решения
                    </span>
                  </div>
                  <LeadForm
                    formContext={`Консультация по проекту: ${selectedProject.title}`}
                    ctaText="Получить консультацию"
                    showNameField={false}
                    buttonClass="py-2.5 text-xs"
                    onSuccess={() => {}}
                  />
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
