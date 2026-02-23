/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Home, 
  Info, 
  Database, 
  Cpu, 
  Workflow, 
  Zap, 
  Layers, 
  Table, 
  Network, 
  FileText,
  Atom,
  Binary,
  Link as LinkIcon,
  MousePointer2,
  GitBranch,
  MoreHorizontal,
  Timer,
  Package,
  RefreshCw,
  Plus,
  Calculator,
  Settings,
  Factory,
  CheckCircle2,
  Beaker,
  ClipboardList,
  TrendingUp,
  ArrowRightLeft,
  Scale,
  Check,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const slides = [
  {
    id: 1,
    title: "Balances de Materia en Sistemas No Reactivos",
    subtitle: "Comparación según naturaleza temporal y modo de operación",
    type: "title",
    content: [
      "Aleana Parra",
      "Procesos Químicos",
      "2026-1"
    ],
    image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/27514e28-240e-402f-874d-fe5215a4d945_rw_1920.jpg?h=4d3b715637401c7229809e2ab7acabd7",
    explanation: "El balance de materia es la aplicación de la ley de conservación de la masa. En sistemas no reactivos, nos permite rastrear el movimiento de la materia a través de fronteras definidas."
  },
  {
    id: 2,
    header: "Mapa Visual de Balances",
    title: "Cuadro Comparativo Completo",
    type: "table-comparison",
    headers: ["Tipo", "Definición", "Ecuación", "Condiciones", "Escenario"],
    rows: [
      ["Diferencial (Continuo)", "Instante determinado. Tasas de flujo.", "ṁ_ent = ṁ_sal", "Régimen permanente, sistema abierto.", "Destilación continua."],
      ["Integral (Batch)", "Intervalo de tiempo. Cantidades fijas.", "Δm = m_f - m_i", "Estado transitorio, sistema cerrado.", "Mezcla por lotes."],
      ["Semicontinuo", "Híbrido. Flujo parcial con acumulación.", "Δm = ∫(ṁ_e - ṁ_s) dt", "Estado transitorio, sistema semiabierto.", "Evaporador / Llenado."]
    ]
  },
  {
    id: 3,
    header: "1. Balance Diferencial",
    title: "Balance Diferencial (Continuo)",
    type: "click-reveal",
    tabs: [
      {
        id: 1,
        tabTitle: "Definición Técnica",
        contentTitle: "Modelo de Balance Diferencial",
        text: "Indica lo que ocurre en un sistema en un instante determinado, expresando términos como velocidades (tasas) de entrada, salida, generación y consumo. Se aplica a procesos donde el estado no cambia con el tiempo (régimen permanente).",
        image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/7cb566c3-a3c8-466b-b57e-a5e91b7680f2_rw_1920.jpg?h=06cd08cd70576add1fc6c76ef5fcad6e"
      },
      {
        id: 2,
        tabTitle: "Ecuación General",
        contentTitle: "Ecuación de Conservación de Masa",
        text: "Para masa total: ṁ_entrada = ṁ_salida. Para componentes: ṁ_entrada * x_i = ṁ_salida * x_i. Donde ṁ es el flujo másico en unidades como kg/h y x_i es la fracción másica.",
        image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/e265c3bf-6d76-4be7-8ba8-d373c0dee2b0_rw_1920.jpg?h=6dc969fcfaa3b1fa8615be0a1ddf8b17"
      },
      {
        id: 3,
        tabTitle: "Condiciones de Aplicación",
        contentTitle: "Requisitos del Sistema",
        text: "Requiere régimen permanente (acumulación = 0), estado transitorio nulo y sistema abierto con flujos continuos. Es aplicable a procesos estables sin variaciones temporales significativas.",
        image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/aaea065c-6508-4094-943d-ea479a292723_rw_1920.jpg?h=1e42a2222457926582fd63210e1f9d70"
      },
      {
        id: 4,
        tabTitle: "Escenario Real",
        contentTitle: "Columna de Destilación Continua",
        text: "En una mezcla de benceno y tolueno, el balance diferencial calcula flujos de salida y composiciones, asegurando el equilibrio en el separador sin acumulación interna de material.",
        image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/c5894cc1-f63a-442a-b6a3-c93347406b49_rw_1920.jpg?h=05acf676681733919bdfc90e152d065d"
      }
    ]
  },
  {
    id: 4,
    header: "2. Balance Integral Batch",
    title: "Balance Integral en Proceso Intermitente",
    type: "hotspot-split",
    explanation: "El balance integral se aplica a procesos por lotes (batch), donde el sistema se carga al inicio y se descarga al final, permaneciendo cerrado durante la operación.",
    hotspots: [
      { id: 1, x: "30%", y: "58%", title: "Sistema Cerrado", desc: "No hay flujo de entrada ni salida de materia mientras el proceso está en marcha.", icon: Package },
      { id: 2, x: "60%", y: "58%", title: "Estado Transitorio", desc: "Las propiedades del sistema cambian con el tiempo a medida que avanza el proceso.", icon: Timer },
      { id: 3, x: "15%", y: "75%", title: "Acumulación", desc: "La materia se acumula o se agota entre el instante inicial y el final.", icon: Database },
      { id: 4, x: "76%", y: "75%", title: "Carga/Descarga", desc: "La materia solo entra al inicio y sale al finalizar el ciclo de operación.", icon: RefreshCw }
    ],
    image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/db9231c0-b401-43f1-a5d0-f36d72dd5cfd_rw_1920.png?h=f15a4f80fe96ccefb9d85e9f60e2dc45",
    icon: Package
  },
  {
    id: 5,
    header: "3. Balance Integral Semicontinuo",
    title: "Balance Integral Semicontinuo",
    type: "image-slider",
    items: [
      {
        id: 1,
        title: "Concepto Híbrido",
        text: "El balance semicontinuo describe sistemas donde una corriente entra o sale, pero no ambas simultáneamente, o donde la velocidad de entrada y salida son diferentes, generando acumulación.",
        image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/60f195d5-645f-409d-a1d7-a8dd517d6003_rw_1920.png?h=9d639614a63ed2001ce7012c13a86328"
      },
      {
        id: 2,
        title: "Ecuación de Estado",
        text: "La ecuación general se integra en el tiempo: Δm = ∫(ṁ_entrada - ṁ_salida) dt. Esto permite calcular la masa final en el sistema tras un periodo de operación específico.",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhrGHSiUyz7IParQSktVLLyLo2PYnhOv7lnWUoHWLtanVxX0HGgb3FZCh6zltgd0ztu7p7gcMd4dK0k5BB3YXy5zAvyDSzLvRLZnpTRgiLrW-teAU4n7pDhZ9fTEAPFMd4nA1AocX6x8boA/s16000-rw/que-son-las-ecuaciones-de-estado-explicaci%25C3%25B3n-de-la-ecuacion-de-estado-mas-simple.jpg"
      },
      {
        id: 3,
        title: "Aplicación: Evaporación",
        text: "En un evaporador semicontinuo, se alimenta líquido constantemente mientras el vapor sale. El nivel y la concentración dentro del equipo cambian continuamente durante el proceso.",
        image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/13cfce1b-2c3f-4f50-b1dc-daf8e86ffb73_rw_1920.jpg?h=e249d1fce7e9474baa551e3a5dd79dcc"
      }
    ]
  },
  {
    id: 6,
    header: "Conclusión",
    title: "Conclusión Comparativa",
    type: "conclusion-table",
    rows: [
      ["Continuo", "No cambia", "Entrada = salida", "0"],
      ["Batch", "Intervalo", "No hay flujo", "Sí"],
      ["Semicontinuo", "Intervalo", "Flujo parcial", "Sí"]
    ],
    text: "La selección del modelo de balance depende estrictamente de la naturaleza temporal del proceso. Mientras que el régimen permanente simplifica los cálculos al eliminar la acumulación, los procesos batch y semicontinuos requieren un análisis integral para capturar la dinámica del sistema en el tiempo."
  }
];

const InteractiveComparison = ({ slide }: { slide: any }) => {
  const [selectedId, setSelectedId] = useState(slide.items[0].id);
  const selectedItem = slide.items.find((item: any) => item.id === selectedId);

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
      {/* Top Navigation - Infographic Style */}
      <div className="bg-white border-b border-slate-200 p-3 shadow-sm z-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <div className="accent-bar mb-1" />
            <h2 className="text-2xl font-display font-bold text-slate-900 leading-tight">
              {slide.title}
            </h2>
          </div>
          
          <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
            {slide.items.map((item: any) => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-display font-bold text-[10px] uppercase tracking-wider ${
                  selectedId === item.id
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-200"
                    : "text-slate-500 hover:bg-white hover:text-orange-500"
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content - Dashboard/Infographic Style */}
      <div className="flex-1 p-5 overflow-y-auto bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedId}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -10 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-7xl mx-auto grid grid-cols-12 gap-4"
          >
            {/* Header Card */}
            <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row gap-6 items-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              
              <div className="w-20 h-20 bg-orange-500 rounded-[1.25rem] flex items-center justify-center shadow-2xl shadow-orange-200 shrink-0 relative z-10">
                <selectedItem.icon className="w-10 h-10 text-white" />
              </div>
              
              <div className="relative z-10 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-3">
                  <TrendingUp className="w-3 h-3" /> {selectedItem.subtitle}
                </div>
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-2">{selectedItem.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-2xl font-medium">
                  {selectedItem.definition}
                </p>
              </div>
            </div>

            {/* Equation Display */}
            <div className="col-span-12 lg:col-span-4 bg-slate-900 p-6 rounded-[1.5rem] shadow-2xl flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl group-hover:bg-orange-500/30 transition-colors" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6 text-slate-400">
                  <Calculator className="w-5 h-5 text-orange-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Ecuación de Balance</span>
                </div>
                
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-md">
                  <div className="text-center">
                    <code className="text-2xl text-white font-mono font-bold block mb-2">
                      {selectedItem.equation}
                    </code>
                    <div className="h-1 w-16 bg-orange-500 mx-auto rounded-full mt-3" />
                  </div>
                </div>
                
                <p className="mt-8 text-slate-400 text-sm font-medium leading-relaxed text-center italic">
                  "La materia no se crea ni se destruye, solo se transforma y se redistribuye."
                </p>
              </div>
            </div>

            {/* Conditions Grid */}
            <div className="col-span-12 lg:col-span-5 bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center">
                  <Settings className="w-4 h-4 text-sky-600" />
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Condiciones de Operación</span>
              </div>
              
              <div className="grid gap-3">
                {selectedItem.conditions.split(',').map((cond: string, i: number) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-sky-200 hover:bg-sky-50 transition-all"
                  >
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-sky-500 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-sm text-slate-700 font-bold">{cond.trim()}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Scenario Card */}
            <div className="col-span-12 lg:col-span-7 bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Factory className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Escenario de Aplicación Real</span>
              </div>
              
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <div className="relative">
                    <div className="absolute -left-3 top-0 text-5xl text-slate-100 font-serif leading-none">“</div>
                    <p className="text-base text-slate-700 font-display font-bold leading-relaxed relative z-10 italic">
                      {selectedItem.scenario}
                    </p>
                  </div>
                  
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                      <Beaker className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Ingeniería de Procesos</p>
                      <p className="text-[8px] text-slate-400 font-bold">Operación Unitaria</p>
                    </div>
                  </div>
                </div>
                
                <div className="w-full md:w-48 aspect-square rounded-[1.5rem] overflow-hidden shadow-2xl relative group">
                  <img 
                    src={`https://picsum.photos/seed/${selectedItem.id}/600/600`} 
                    alt="Scenario" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <p className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                      <ArrowRightLeft className="w-4 h-4" /> Ver diagrama
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const ImageSlider = ({ slide }: { slide: any }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentItem = slide.items[currentIndex];

  const nextItem = () => {
    setCurrentIndex((prev) => (prev + 1) % slide.items.length);
  };

  const prevItem = () => {
    setCurrentIndex((prev) => (prev - 1 + slide.items.length) % slide.items.length);
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden pt-6">
      {/* Top Image */}
      <div className="h-[38%] w-full overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            src={currentItem.image}
            alt={currentItem.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
      </div>

      {/* Separator Bar */}
      <div className="h-1.5 w-full bg-rose-500" />

      {/* Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#f8f9fa] relative">
        <div className="max-w-4xl w-full text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-3xl font-display font-black text-slate-800 mb-4 uppercase tracking-tight">
                {currentItem.title}
              </h2>
              
              <div className="flex items-center gap-8">
                <button 
                  onClick={prevItem}
                  className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 hover:border-rose-500 hover:text-rose-500 transition-all shrink-0"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>
                
                <p className="text-lg text-slate-600 leading-relaxed font-medium flex-1">
                  {currentItem.text}
                </p>

                <button 
                  onClick={nextItem}
                  className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 hover:border-rose-500 hover:text-rose-500 transition-all shrink-0"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Counter */}
          <div className="mt-8 text-slate-900 font-bold tracking-widest text-base">
            {currentIndex + 1} / {slide.items.length}
          </div>
        </div>
      </div>
    </div>
  );
};

const ClickReveal = ({ slide }: { slide: any }) => {
  const [activeTabId, setActiveTabId] = useState(slide.tabs[0].id);
  const [visitedTabs, setVisitedTabs] = useState(new Set([slide.tabs[0].id]));

  const activeTab = slide.tabs.find((t: any) => t.id === activeTabId);

  const handleTabClick = (id: number) => {
    setActiveTabId(id);
    setVisitedTabs(prev => new Set(prev).add(id));
  };

  return (
    <div className="flex-1 flex h-full bg-white overflow-hidden">
      {/* Sidebar */}
      <div className="w-[30%] bg-slate-900 flex flex-col">
        <div className="p-8 pb-12">
          <p className="text-rose-500 text-xs font-black uppercase tracking-widest mb-2">Información Detallada</p>
          <h2 className="text-3xl font-display font-black text-white leading-tight uppercase">
            {slide.title}
          </h2>
        </div>
        
        <div className="flex-1 flex flex-col">
          {slide.tabs.map((tab: any) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`relative p-6 text-left transition-all border-b border-white/5 last:border-0 group ${
                activeTabId === tab.id 
                  ? "bg-rose-500 text-white" 
                  : "bg-transparent text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {/* Visited Indicator */}
              {visitedTabs.has(tab.id) && (
                <div className="absolute top-0 left-0 overflow-hidden w-8 h-8">
                  <div className="absolute top-0 left-0 w-full h-full bg-rose-500 -rotate-45 -translate-x-1/2 -translate-y-1/2" />
                  <Check className="absolute top-0.5 left-0.5 w-3 h-3 text-white z-10" />
                </div>
              )}
              
              <span className={`text-sm font-bold leading-tight block ${activeTabId === tab.id ? "opacity-100" : "opacity-80 group-hover:opacity-100"}`}>
                {tab.tabTitle}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex flex-col">
        <div className="h-[40%] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeTabId}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              src={activeTab.image}
              alt={activeTab.tabTitle}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
        </div>
        
        <div className="flex-1 p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTabId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-2xl font-display font-black text-slate-900 mb-4 uppercase tracking-tight leading-tight">
                {activeTab.contentTitle}
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                {activeTab.text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const HotspotSplit = ({ slide }: { slide: any }) => {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  return (
    <div className="flex-1 flex h-full bg-white">
      {/* Left Content */}
      <div className="w-[40%] p-10 flex flex-col justify-center relative z-10">
        <div className="accent-bar" />
        <h2 className="text-4xl font-display font-black text-slate-900 mb-6 leading-tight uppercase tracking-tight">
          {slide.title}
        </h2>
        <p className="text-lg text-slate-600 leading-relaxed font-medium mb-8">
          {slide.explanation}
        </p>
        
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl group-hover:bg-rose-500/10 transition-colors" />
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
              <Info className="w-5 h-5 text-rose-600" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Instrucción</span>
          </div>
          <p className="text-slate-700 font-bold leading-relaxed text-sm">
            Haz clic en los puntos <span className="text-rose-500 font-black">+</span> sobre la imagen para explorar los conceptos clave del balance batch.
          </p>
        </div>
      </div>

      {/* Right Image with Hotspots */}
      <div className="flex-1 relative h-full overflow-hidden">
        <img 
          src={slide.image} 
          alt={slide.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {/* Hotspots */}
        {slide.hotspots.map((hs: any) => (
          <div 
            key={hs.id}
            className="absolute"
            style={{ left: hs.x, top: hs.y }}
          >
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveHotspot(activeHotspot === hs.id ? null : hs.id)}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-md border-2 transition-all duration-300 ${
                activeHotspot === hs.id 
                  ? "bg-rose-500 border-white text-white rotate-45" 
                  : "bg-white/80 border-rose-500 text-rose-500"
              }`}
            >
              <Plus className="w-6 h-6 font-bold" />
            </motion.button>

            <AnimatePresence>
              {activeHotspot === hs.id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 10 }}
                  className="absolute bottom-16 left-1/2 -translate-x-1/2 w-72 bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] p-8 z-50 border border-slate-100"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                      <hs.icon className="w-5 h-5 text-slate-600" />
                    </div>
                    <h4 className="text-lg font-display font-black text-slate-900 uppercase tracking-tight leading-none">
                      {hs.title}
                    </h4>
                  </div>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    {hs.desc}
                  </p>
                  <div className="mt-6 pt-4 border-t border-slate-50 flex justify-end">
                    <button 
                      onClick={() => setActiveHotspot(null)}
                      className="text-xs font-black text-rose-500 uppercase tracking-widest hover:text-rose-600"
                    >
                      Cerrar
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // 🖼️ COLOCA AQUÍ LA URL DE TU IMAGEN DE FONDO:
  const BACKGROUND_IMAGE_URL = "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/dbe975e7-daf2-4a19-9dcd-cf9a89e9e65f_rw_1920.png?h=28634e970f15e32da879837191f657cc"; 

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <div 
      className="h-screen w-screen diag-gradient-bg flex flex-col relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: BACKGROUND_IMAGE_URL ? `url(${BACKGROUND_IMAGE_URL})` : undefined 
      }}
    >
      {/* Full-width Header */}
      <div className="slide-header">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <Database className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl leading-tight">Balances de Materia</h2>
            <p className="text-xs text-sky-100 font-medium">{slide.header || "Presentación"}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <span className="text-xs font-display font-bold bg-black/20 px-3 py-1 rounded-full">
            {currentSlide + 1} / {slides.length}
          </span>
          <div className="flex gap-2">
            <button onClick={() => goToSlide(1)} className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="Índice">
              <Home className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="slide-container">
          {/* Content Area */}
          <div className={`slide-content ${['title', 'split-content', 'hotspot-split', 'click-reveal', 'image-slider', 'section-title', 'article-grid', 'table-comparison', 'interactive-comparison', 'conclusion-table'].includes(slide.type) ? 'p-0' : 'p-8'}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="h-full flex flex-col w-full"
              >
                {/* ... (other types) */}

                {slide.type === "interactive-comparison" && (
                  <InteractiveComparison slide={slide} />
                )}

                {slide.type === "hotspot-split" && (
                  <HotspotSplit slide={slide} />
                )}

                {slide.type === "click-reveal" && (
                  <ClickReveal slide={slide} />
                )}

                {slide.type === "image-slider" && (
                  <ImageSlider slide={slide} />
                )}

                {slide.type === "table-comparison" && (
                  <div className="flex-1 flex flex-col justify-center p-8">
                    <div className="accent-bar mb-3" />
                    <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">
                      {slide.title}
                    </h2>
                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl bg-white">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-900 text-white">
                            {slide.headers?.map((header: string, i: number) => (
                              <th key={i} className="p-4 font-display font-bold text-xs uppercase tracking-widest border-r border-slate-700 last:border-0">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {slide.rows?.map((row: string[], i: number) => (
                            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                              {row.map((cell: string, j: number) => (
                                <td key={j} className="p-4 text-slate-700 font-medium border-r border-slate-100 last:border-0 leading-relaxed text-sm">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {slide.type === "conclusion-table" && (
                  <div className="flex-1 flex flex-col justify-center p-10">
                    <div className="max-w-6xl mx-auto w-full">
                      <div className="accent-bar mb-4" />
                      <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">
                        {slide.title}
                      </h2>
                      
                      <div className="grid grid-cols-12 gap-8 items-center">
                        <div className="col-span-12 lg:col-span-7">
                          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-2xl bg-white">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="bg-orange-500 text-white">
                                  <th className="p-4 font-display font-bold text-[10px] uppercase tracking-widest">Tipo</th>
                                  <th className="p-4 font-display font-bold text-[10px] uppercase tracking-widest">Tiempo</th>
                                  <th className="p-4 font-display font-bold text-[10px] uppercase tracking-widest">Flujo</th>
                                  <th className="p-4 font-display font-bold text-[10px] uppercase tracking-widest">Acum.</th>
                                </tr>
                              </thead>
                              <tbody>
                                {slide.rows?.map((row: string[], i: number) => (
                                  <tr key={i} className="border-b border-slate-100 last:border-0">
                                    {row.map((cell: string, j: number) => (
                                      <td key={j} className="p-4 text-slate-700 font-bold text-xs">
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                        
                        <div className="col-span-12 lg:col-span-5">
                          <div className="bg-slate-50 p-6 rounded-[1.5rem] border border-slate-200 relative">
                            <div className="absolute -top-3 -left-3 w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center">
                              <Info className="w-5 h-5 text-orange-500" />
                            </div>
                            <p className="text-base text-slate-600 font-medium leading-relaxed italic">
                              "{slide.text}"
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {slide.type === "title" && (
                  <div className="flex-1 flex relative overflow-hidden bg-white">
                    {/* Background Diagonal Shapes */}
                    <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                      {/* Top Left Grey Stripes */}
                      <div className="absolute -top-20 -left-20 w-64 h-[600px] bg-slate-100 -rotate-[35deg] opacity-60" />
                      <div className="absolute -top-40 -left-10 w-48 h-[600px] bg-slate-200 -rotate-[35deg] opacity-40" />
                      
                      {/* Bottom Right Red Stripes */}
                      <div className="absolute -bottom-32 -right-20 w-72 h-[800px] bg-rose-500 -rotate-[35deg]" />
                      <div className="absolute -bottom-48 right-20 w-48 h-[800px] bg-rose-600 -rotate-[35deg] opacity-80" />
                    </div>

                    {/* Left Content */}
                    <div className="w-[50%] p-12 flex flex-col justify-center relative z-10">
                      <div className="flex items-center gap-2 mb-8">
                        
                      </div>

                      <h1 className="text-5xl font-display font-black text-slate-900 mb-4 leading-[1.1] uppercase tracking-tight">
                        {slide.title}
                      </h1>
                      
                      <h3 className="text-xl font-display font-bold text-slate-700 mb-8">
                        {slide.subtitle.split(' ').map((word: string, i: number) => (
                          <span key={i} className={i >= slide.subtitle.split(' ').length - 2 ? "text-rose-500" : ""}>
                            {word}{" "}
                          </span>
                        ))}
                      </h3>

                      <div className="max-w-xl">
                        <p className="text-slate-500 leading-relaxed text-lg mb-6">
                          {slide.explanation}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 mb-8">
                          {slide.content?.map((text: string, i: number) => (
                            <div key={i} className="bg-slate-50 px-4 py-2 rounded-lg border border-slate-100 text-slate-600 font-bold text-sm">
                              {text}
                            </div>
                          ))}
                        </div>
                      </div>

                      <button 
                        onClick={nextSlide}
                        className="w-fit bg-slate-900 text-white px-8 py-3 rounded-full font-display font-bold shadow-2xl hover:bg-rose-600 transition-all transform hover:scale-105 flex items-center gap-3 group"
                      >
                        EMPEZAR <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                    {/* Right Image with Fade */}
                    <div className="flex-1 relative">
                      <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-white/40 to-transparent" />
                      <img 
                        src={slide.image} 
                        alt="Portada" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                )}

                {slide.type === "split-content" && (
                  <div className="flex-1 flex h-full">
                    <div className="w-[45%] p-10 flex flex-col justify-center bg-white">
                      <div className="accent-bar" />
                      <h2 className="text-4xl font-display font-bold text-slate-900 mb-8 leading-tight">
                        {slide.title}
                      </h2>
                      <div className="space-y-6">
                        {(slide as any).bullets?.map((bullet: string, i: number) => (
                          <div key={i} className="bullet-item">
                            <div className="bullet-icon w-2.5 h-2.5 mt-1.5" />
                            <p className="text-lg font-medium leading-relaxed text-slate-700">{bullet}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="w-1.5 bg-orange-500 h-full z-10" />
                    <div className="flex-1 h-full relative">
                      <img 
                        src={(slide as any).image} 
                        alt={slide.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Bar */}
          <div className="px-10 py-6 bg-white border-t border-slate-100 flex justify-between items-center">
            <div className="flex gap-6">
              <button 
                onClick={prevSlide} 
                disabled={currentSlide === 0}
                className="nav-button p-4"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button 
                onClick={nextSlide} 
                disabled={currentSlide === slides.length - 1}
                className="nav-button p-4"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>
            
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`h-2 rounded-full transition-all ${
                    currentSlide === i ? 'w-8 bg-sky-600' : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>

            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Ingeniería de Procesos
            </div>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-400/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-400/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
