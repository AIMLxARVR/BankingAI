
import React, { useState } from 'react';

interface LayerProps {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
  activeLayer: string | null;
  setActiveLayer: (id: string | null) => void;
  className?: string;
}

const Layer: React.FC<LayerProps> = ({ id, title, description, children, activeLayer, setActiveLayer, className = "" }) => {
  const isActive = activeLayer === id;
  return (
    <div 
      onMouseEnter={() => setActiveLayer(id)}
      onMouseLeave={() => setActiveLayer(null)}
      className={`relative transition-all duration-300 p-6 rounded-2xl cursor-pointer ${className} ${
        isActive ? 'ring-4 ring-blue-500/30 scale-[1.03] shadow-2xl z-20' : 'opacity-80 grayscale-[0.1]'
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">{title}</span>
        {isActive && (
          <div className="absolute top-0 right-0 -translate-y-[calc(100%+8px)] bg-slate-900 text-white p-4 rounded-xl shadow-2xl w-64 text-[11px] font-medium leading-relaxed animate-in fade-in zoom-in-95 duration-200 pointer-events-none border border-white/10">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-1 shrink-0"></div>
              {description}
            </div>
            <div className="absolute bottom-[-6px] right-8 w-3 h-3 bg-slate-900 rotate-45 border-r border-b border-white/10"></div>
          </div>
        )}
      </div>
      {children}
    </div>
  );
};

export const ArchitectureDiagram: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<string | null>(null);

  return (
    <div className="bg-white border border-slate-200 rounded-[3rem] p-8 lg:p-14 my-10 shadow-2xl overflow-visible">
      <div className="w-full flex flex-col items-center">
        {/* Layer 4: Channels */}
        <Layer 
          id="channels" 
          title="Layer 4: Sovereign Access Channels" 
          description="High-velocity omni-channel touchpoints serving Retail, SME, and Corporate clients through a unified, secure UX framework."
          activeLayer={activeLayer}
          setActiveLayer={setActiveLayer}
          className="w-full bg-blue-50/40 border border-blue-100"
        >
          <div className="flex justify-around gap-6">
            <div className="bg-white border border-blue-200 px-5 py-3 rounded-xl text-[10px] font-bold text-blue-800 shadow-sm transition-transform hover:-translate-y-1">Mobile App</div>
            <div className="bg-white border border-blue-200 px-5 py-3 rounded-xl text-[10px] font-bold text-blue-800 shadow-sm transition-transform hover:-translate-y-1">Web Portal</div>
            <div className="bg-white border border-blue-200 px-5 py-3 rounded-xl text-[10px] font-bold text-blue-800 shadow-sm transition-transform hover:-translate-y-1">API Gateway</div>
            <div className="bg-white border border-blue-200 px-5 py-3 rounded-xl text-[10px] font-bold text-blue-800 shadow-sm transition-transform hover:-translate-y-1">Agent Hub</div>
          </div>
        </Layer>

        <div className="w-px h-10 bg-gradient-to-b from-blue-200 to-slate-200 my-1"></div>

        {/* Layer 3: Services */}
        <Layer 
          id="services" 
          title="Layer 3: Business Orchestration" 
          description="Stateful business logic engines managing workflow lifecycle, institutional approvals, and complex multi-rail integrations."
          activeLayer={activeLayer}
          setActiveLayer={setActiveLayer}
          className="w-11/12 bg-slate-50 border border-slate-200"
        >
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 p-4 rounded-xl text-[11px] shadow-sm font-bold text-slate-700 text-center">Payment Hub (POL)</div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl text-[11px] shadow-sm font-bold text-slate-700 text-center">LOS / LMS Core</div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl text-[11px] shadow-sm font-bold text-slate-700 text-center">e-KYC Verifier</div>
          </div>
        </Layer>

        <div className="w-px h-10 bg-gradient-to-b from-slate-200 to-slate-800 my-1"></div>

        {/* Layer 2: Intelligence */}
        <Layer 
          id="intelligence" 
          title="Layer 2: AI Intelligence & Lakehouse" 
          description="The sovereign brain of the institution: providing real-time risk scoring (XAI), fraud shielding, and regulatory compliance oracle (RIA)."
          activeLayer={activeLayer}
          setActiveLayer={setActiveLayer}
          className="w-full bg-slate-900 border border-slate-800"
        >
          <div className="flex justify-around items-center text-white py-4 px-2">
             <div className="text-[11px] font-black uppercase flex items-center gap-3">
               <span className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.5)]"></span>
               AI Governance (XAI)
             </div>
             <div className="bg-white/5 px-4 py-2 rounded-xl text-[10px] font-bold border border-white/10 uppercase tracking-widest">Sovereign Lakehouse</div>
             <div className="bg-white/5 px-4 py-2 rounded-xl text-[10px] font-bold border border-white/10 uppercase tracking-widest">BFIU Audit Vault</div>
          </div>
        </Layer>

        <div className="w-px h-10 bg-gradient-to-b from-slate-800 to-slate-200 my-1"></div>

        {/* Layer 1: Core Systems */}
        <Layer 
          id="core" 
          title="Layer 1: Sovereign Systems of Record" 
          description="On-premise core ledgers and loan management modules ensuring 100% data residency and transaction integrity."
          activeLayer={activeLayer}
          setActiveLayer={setActiveLayer}
          className="w-11/12 bg-slate-100/60 border border-slate-200"
        >
          <div className="w-full flex justify-center gap-16">
            <div className="flex flex-col items-center">
              <div className="bg-white border-2 border-slate-300 p-5 rounded-2xl text-[11px] font-black w-40 text-center shadow-md">Prime Bank CBS</div>
              <div className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tight">RTGS / BEFTN / NPSB</div>
            </div>
            <div className="flex flex-col items-center">
               <div className="bg-white border-2 border-slate-300 p-5 rounded-2xl text-[11px] font-black w-40 text-center shadow-md">LankaBangla LMS</div>
               <div className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tight">Sponsor Bank Rails</div>
            </div>
          </div>
        </Layer>
      </div>
    </div>
  );
};
