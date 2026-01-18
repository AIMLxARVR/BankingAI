
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  ShieldCheck, 
  Cpu, 
  Landmark, 
  Network, 
  BarChart3, 
  Activity,
  Clock,
  ArrowRightLeft,
  Scale,
  Zap,
  CheckCircle2,
  Database,
  Search,
  Scan,
  ShieldAlert,
  HardDrive,
  Globe,
  PieChart,
  Lock,
  Layers,
  Briefcase,
  TrendingUp as TrendingUpIcon,
  Fingerprint,
  Route,
  Coins,
  BrainCircuit,
  Info,
  BadgeAlert,
  Repeat,
  RefreshCw,
  ScanEye,
  Bot,
  UserCheck,
  BriefcaseBusiness,
  DollarSign,
  Book,
  ShieldX,
  Gavel,
  ZapIcon,
  Shield,
  Server,
  Terminal,
  FileCheck,
  SearchCode
} from 'lucide-react';
import { TRANSFORMATION_SCOPE, REGULATORY_ALIGNMENT, ROADMAP, PROPOSED_SOLUTIONS_DETAILED, GANTT_DATA, GLOSSARY_DATA } from './constants';
import { Navigation } from './components/Navigation';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';

const financialImpactData = [
  { year: 'Year 1', capex: 400, revUplift: 100 },
  { year: 'Year 2', capex: 250, revUplift: 350 },
  { year: 'Year 3', capex: 150, revUplift: 700 },
  { year: 'Year 4', capex: 100, revUplift: 950 },
  { year: 'Year 5', capex: 80, revUplift: 1200 },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white py-16 px-6 lg:px-12 border-b-4 border-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#1d4ed8,transparent)]"></div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6 relative z-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-blue-400 mb-2">
              <ShieldCheck className="w-10 h-10" />
              <span className="text-sm font-bold uppercase tracking-[0.4em]">Strategic Transformation 2024-2027</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight">
              LankaBangla & Prime Bank <br/>
              <span className="text-blue-500">Dual-Bank Digital Blueprint</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-3xl font-light italic">
              Empowering national financial resilience through AI-driven sovereign banking infrastructure.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col lg:flex-row gap-16">
        {/* Sticky Sidebar Navigation */}
        <Navigation />

        {/* Content Sections */}
        <div className="flex-1 space-y-32">
          
          {/* Executive Overview */}
          <section id="overview" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Landmark className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Executive Overview</h2>
            </div>
            
            <div className="prose prose-slate max-w-none space-y-12">
              <div className="bg-white border-2 border-blue-100 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <PieChart className="w-64 h-64" />
                </div>
                <h3 className="text-3xl font-black mb-8 text-slate-900 flex items-center gap-3">
                  <ZapIcon className="w-10 h-10 text-blue-600" />
                  Why Digital Transformation Matters
                </h3>
                <div className="space-y-6 mb-12">
                  <p className="text-xl text-slate-600 leading-relaxed font-medium">
                    Digital transformation in Bangladesh is a <strong>survival imperative</strong>. For Banks and NBFIs, the transition represents a fundamental shift from human-intensive processes to data-sovereign intelligence.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-600 text-sm leading-relaxed">
                    <div className="space-y-4">
                      <p>
                        <strong>National Strategic Imperative:</strong> Supporting the 2041 "Smart Bangladesh" vision by modernizing core tech to bridge the gap between legacy trust and digital agility.
                      </p>
                      <p>
                        <strong>Financial Inclusion:</strong> Enabling Hyper-Local Risk Assessment for unbanked and CMSME sectors with high-precision credit pricing.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p>
                        <strong>Data Sovereignty:</strong> Ensuring 100% onshore data residency to protect against APT threats and adhere to national security essentials.
                      </p>
                      <p>
                        <strong>Capital Efficiency:</strong> Lowering Cost-to-Income (CTI) ratios through AI-first operations that scale without linear headcount increases.
                      </p>
                    </div>
                  </div>
                </div>
                
                <ArchitectureDiagram />
              </div>
            </div>
          </section>

          {/* Financial Impact */}
          <section id="financial-impact" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <TrendingUpIcon className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Financial Impact & ROI</h2>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
                    <DollarSign className="w-6 h-6 text-emerald-600" />
                    Capex vs. Revenue Uplift Projection
                  </h3>
                  <div className="space-y-6">
                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Revenue Uplift Drivers</h4>
                      <ul className="text-xs text-slate-500 space-y-2 italic">
                        <li>• AI-Enabled CMSME Credit unlocking new regional clusters.</li>
                        <li>• ML-driven cross-selling and portfolio optimization.</li>
                        <li>• Digital-first onboarding reducing customer acquisition cost.</li>
                      </ul>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Cost Efficiency Themes</h4>
                      <ul className="text-xs text-slate-500 space-y-2 italic">
                        <li>• Automated middle-office processing reducing CTI.</li>
                        <li>• Legacy decommissioning spend reallocated to innovation.</li>
                        <li>• Fraud loss prevention via real-time AML AI shields.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="h-[350px] w-full bg-slate-50 rounded-3xl p-6 border border-slate-100 shadow-inner">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={financialImpactData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{fill: '#64748b', fontSize: 10}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fill: '#64748b', fontSize: 10}} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }} />
                      <Legend verticalAlign="top" align="right" iconType="circle" />
                      <Bar dataKey="capex" name="Infrastructure Capex" fill="#1d4ed8" radius={[4, 4, 0, 0]} barSize={30} />
                      <Bar dataKey="revUplift" name="Revenue Uplift" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </section>

          {/* AI Financial Legislation Support */}
          <section id="legislation" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Scale className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">AI Financial Legislation Support</h2>
            </div>
            
            <div className="bg-slate-900 text-white rounded-[3rem] p-12 shadow-2xl relative overflow-hidden border-b-8 border-emerald-600">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none text-emerald-500/10"><Gavel className="w-80 h-80" /></div>
              <div className="relative z-10 space-y-12">
                <div className="flex items-center gap-4">
                   <div className="bg-emerald-600 p-4 rounded-2xl shadow-lg"><Cpu className="w-8 h-8 text-white" /></div>
                   <div>
                     <h3 className="text-3xl font-black">Regulatory Intelligent Assistant (RIA)</h3>
                     <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mt-1">Sovereign Private LLM Governance</p>
                   </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <p className="text-slate-400 text-sm leading-relaxed font-light">
                      RIA processes sensitive Bangladesh Bank (BB) and BFIU circulars using an onshore, air-gapped Private LLM. Our governance framework ensures total institutional control over AI reasoning.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-emerald-500 transition-colors">
                        <Server className="w-6 h-6 text-emerald-400 mb-3" />
                        <h4 className="text-[11px] font-black uppercase text-white mb-1">Onshore Data Residency</h4>
                        <p className="text-[10px] text-slate-400 italic">100% of data and model weights reside in Tier-3 onshore data centers, eliminating international cloud jurisdiction risks.</p>
                      </div>
                      <div className="p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-emerald-500 transition-colors">
                        <Terminal className="w-6 h-6 text-emerald-400 mb-3" />
                        <h4 className="text-[11px] font-black uppercase text-white mb-1">Strict RBAC Access</h4>
                        <p className="text-[10px] text-slate-400 italic">Multi-factor, biometric-bound access control via internal AD, with comprehensive cryptographic auditing of every prompt.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-950/40 p-10 rounded-[2.5rem] border border-emerald-500/30">
                    <h4 className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-8 flex items-center gap-2">
                      <ShieldX className="w-4 h-4" /> Defense & Maintenance Logic
                    </h4>
                    <div className="space-y-8">
                      <div className="flex gap-6">
                         <div className="bg-emerald-500/10 p-3 rounded-xl h-fit"><SearchCode className="w-5 h-5 text-emerald-400"/></div>
                         <div>
                            <p className="text-sm font-bold text-white mb-1">Prompt Injection Mitigation</p>
                            <p className="text-[10px] text-slate-400 italic">Semantic firewalling and 'system-prompt' immutability layers prevent adversarial manipulation of regulatory interpretation.</p>
                         </div>
                      </div>
                      <div className="flex gap-6">
                         <div className="bg-emerald-500/10 p-3 rounded-xl h-fit"><RefreshCw className="w-5 h-5 text-emerald-400"/></div>
                         <div>
                            <p className="text-sm font-bold text-white mb-1">Defined Fine-Tuning Cycle</p>
                            <p className="text-[10px] text-slate-400 italic">Scheduled, human-in-the-loop updates using verified BB/BFIU circular datasets to ensure the model's knowledge base remains current.</p>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Proposed Solutions & Services */}
          <section id="solutions-services" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Briefcase className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Proposed Solutions & Services</h2>
            </div>
            
            <div className="grid grid-cols-1 gap-12">
              {PROPOSED_SOLUTIONS_DETAILED.map((sol, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-[2.5rem] shadow-xl overflow-hidden hover:shadow-2xl transition-all border-l-[16px] border-l-blue-600">
                  <div className="p-10 lg:p-14">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                      <div>
                        <h3 className="text-3xl font-black text-slate-900 mb-2">{sol.title}</h3>
                        <p className="text-blue-600 font-bold text-sm tracking-widest uppercase">{sol.whyHow}</p>
                      </div>
                      <div className="bg-slate-900 text-white px-6 py-4 rounded-3xl shadow-lg border border-slate-700 text-center">
                         <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Cruciality Score</p>
                         <p className="text-sm font-bold italic">"{sol.cruciality}"</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Institutional Alignment</p>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-xl border border-blue-50">
                            <p className="text-[9px] font-black text-blue-600 uppercase mb-1">LBFL Strategy</p>
                            <p className="text-xs text-slate-700 font-semibold leading-relaxed">{sol.lbflAlignment}</p>
                          </div>
                          <div className="p-3 bg-white rounded-xl border border-emerald-50">
                            <p className="text-[9px] font-black text-emerald-600 uppercase mb-1">PBL Strategy</p>
                            <p className="text-xs text-slate-700 font-semibold leading-relaxed">{sol.pblAlignment}</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                          <Activity className="w-4 h-4" /> Strategic Impact
                        </p>
                        <p className="text-sm text-emerald-900 font-bold leading-relaxed">{sol.businessImpact}</p>
                      </div>

                      {sol.xaiDetails && (
                        <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 relative overflow-hidden">
                          <div className="absolute top-2 right-2 opacity-10"><BrainCircuit className="w-16 h-16 text-blue-900" /></div>
                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                            <Info className="w-4 h-4" /> XAI: Reasoning Framework
                          </p>
                          <p className="text-[11px] text-blue-900 font-medium leading-relaxed italic relative z-10">
                            <strong>Transparent AI Oversight:</strong> {sol.xaiDetails}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Operational AI Solutions */}
          <section id="operational-ai" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Zap className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Operational AI Solutions</h2>
            </div>

            <div className="space-y-12">
              <div className="bg-white border-2 border-blue-100 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
                <div className="flex flex-col lg:flex-row gap-12">
                  <div className="lg:w-1/2 space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-600 p-4 rounded-2xl shadow-lg text-white"><Bot className="w-8 h-8" /></div>
                      <div>
                        <h3 className="text-2xl font-black text-slate-900">Conversational AI Chatbot</h3>
                        <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Unified Service Hub</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                        <Search className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                        <div className="text-xs font-medium text-slate-600 leading-relaxed italic">Assists leads with product discovery and eligibility pre-screening questions.</div>
                      </div>
                      <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-4">
                        <RefreshCw className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
                        <div className="text-xs font-bold text-blue-700 italic">Existing customers: Application status and automated PII profile updates.</div>
                      </div>
                      <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-4">
                        <BriefcaseBusiness className="w-6 h-6 text-emerald-600 shrink-0 mt-1" />
                        <div className="text-xs font-bold text-emerald-800 italic">Employees: Project tracking, HR policies, and internal KB queries.</div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-1/2 bg-slate-900 rounded-[3rem] p-10 border border-slate-700 shadow-2xl space-y-8">
                    <div className="bg-slate-800 p-5 rounded-3xl rounded-bl-none text-slate-300 text-[11px] max-w-[85%] border border-slate-700/50">
                      "RM-08 verified. Project Infrastructure-Migration-X is at 74% completion. Cutover scheduled for Sunday 2AM."
                    </div>
                    <div className="bg-blue-600 p-5 rounded-3xl rounded-br-none text-white text-[11px] font-bold max-w-[85%] ml-auto">
                      "What is the policy for regional remote access?"
                    </div>
                    <div className="bg-slate-800 p-5 rounded-3xl rounded-bl-none text-slate-300 text-[11px] max-w-[85%] border border-slate-700/50">
                      "IT-Policy-v4.2: Hardware-bound VPN tokens and biometric 2FA are mandatory for all regional cluster access."
                    </div>
                  </div>
                </div>
              </div>

              {/* KYC Verifier */}
              <div id="kyc-verifier" className="bg-slate-900 text-white rounded-[3rem] p-12 shadow-2xl relative overflow-hidden border-b-8 border-blue-500">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none text-blue-500/20"><ScanEye className="w-64 h-64" /></div>
                <div className="relative z-10 space-y-10">
                   <div className="flex items-center gap-4">
                      <div className="bg-blue-600 p-4 rounded-2xl shadow-xl"><ScanEye className="w-8 h-8 text-white" /></div>
                      <h3 className="text-2xl font-black uppercase tracking-tight">AI-Powered KYC Verifier</h3>
                   </div>
                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="p-8 bg-white/5 rounded-3xl border border-white/10 group">
                         <Scan className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
                         <h4 className="text-lg font-bold mb-3">Multi-Doc OCR</h4>
                         <p className="text-xs text-slate-400 italic leading-relaxed">Precision extraction from NID, Trade Licenses, and utility bills with cross-validation.</p>
                      </div>
                      <div className="p-8 bg-white/5 rounded-3xl border border-white/10 group">
                         <Fingerprint className="w-10 h-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                         <h4 className="text-lg font-bold mb-3">Facial Recognition</h4>
                         <p className="text-xs text-slate-400 italic leading-relaxed">Deep neural matching with 3D liveness detection to prevent spoofing.</p>
                      </div>
                      <div className="p-8 bg-white/5 rounded-3xl border border-white/10 group">
                         <Database className="w-10 h-10 text-amber-400 mb-6 group-hover:scale-110 transition-transform" />
                         <h4 className="text-lg font-bold mb-3">Onshore Validation</h4>
                         <p className="text-xs text-slate-400 italic leading-relaxed">Real-time handshake with national EC and RJSC databases onshore.</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </section>

          {/* Payments & Trade Finance Architecture */}
          <section id="payments" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Route className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Payments & Trade Architecture</h2>
            </div>
            
            <div className="bg-white border-2 border-slate-200 rounded-[3.5rem] p-12 shadow-2xl space-y-16 relative overflow-hidden">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
                  <div className="space-y-8">
                    <h3 className="text-3xl font-black text-slate-900 leading-tight">Payment Orchestration Layer (POL)</h3>
                    <p className="text-slate-600 leading-relaxed font-medium">The POL serves as an intelligent, sovereign dynamic switch, routing institutional fund flows by matching business intent with physical infrastructure rails based on cost, speed, and reliability.</p>
                    
                    <div className="space-y-6">
                      <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm group hover:border-blue-400 transition-colors">
                        <div className="flex items-center gap-4 mb-4">
                           <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg"><Landmark className="w-6 h-6"/></div>
                           <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">Prime Bank Dynamic Pathing</h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed italic mb-4">
                          Direct protocol-level handshake with national payment rails. POL dynamically selects the optimal path for every transaction:
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="bg-white p-3 rounded-xl text-[9px] font-black text-blue-700 border border-blue-100 text-center shadow-sm">NPSB (Instant P2P)</div>
                          <div className="bg-white p-3 rounded-xl text-[9px] font-black text-blue-700 border border-blue-100 text-center shadow-sm">BEFTN (Batch)</div>
                          <div className="bg-white p-3 rounded-xl text-[9px] font-black text-blue-700 border border-blue-100 text-center shadow-sm">RTGS (High-Value)</div>
                        </div>
                      </div>

                      <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm group hover:border-emerald-400 transition-colors">
                        <div className="flex items-center gap-4 mb-4">
                           <div className="p-3 bg-emerald-600 rounded-2xl text-white shadow-lg"><ArrowRightLeft className="w-6 h-6"/></div>
                           <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">LankaBangla Sponsor Railing</h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed italic">
                          Automated fund tunneling via secure <strong>Sponsor Bank APIs</strong>. POL manages virtual sub-ledgering for SME collections and enables bulk disbursements with integrated settlement tracking.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl border-t-8 border-blue-600 space-y-12">
                    <div className="flex items-start gap-4 group">
                       <ShieldCheck className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
                       <div>
                          <p className="text-sm font-black uppercase tracking-widest text-white">In-Flight Fraud & Sanction Screening</p>
                          <p className="text-[10px] text-slate-400 leading-relaxed italic">Real-time velocity screening and BFIU sanction list matching (PEP/Watchlist) performed mid-flight before final message dispatch.</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4 group">
                       <Repeat className="w-8 h-8 text-amber-400 group-hover:scale-110 transition-transform" />
                       <div>
                          <p className="text-sm font-black uppercase tracking-widest text-white">Dynamic FX Conversion Engine</p>
                          <p className="text-[10px] text-slate-400 leading-relaxed italic">Real-time mid-market rate application for trade finance LCs and inward remittances, ensuring institutional margin preservation on every corridor.</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4 group">
                       <RefreshCw className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-transform" />
                       <div>
                          <p className="text-sm font-black uppercase tracking-widest text-white">Automated T+0 Reconciliation</p>
                          <p className="text-[10px] text-slate-400 leading-relaxed italic">Automated matching of core institutional ledgers against rail settlement reports. Exceptions are flagged for immediate treasury intervention.</p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </section>

          {/* Enterprise Deep Tech Proposals */}
          <section id="cyber-security" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <ShieldAlert className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Enterprise Deep Tech Proposals</h2>
            </div>
            <div className="bg-slate-900 text-white rounded-[3.5rem] p-12 shadow-2xl relative overflow-hidden">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
                  <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-blue-500 transition-all group">
                     <Shield className="w-10 h-10 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                     <h4 className="text-sm font-black uppercase mb-2">Fraud Detection & AML AI</h4>
                     <p className="text-[10px] text-slate-400 italic">Graph neural networks identifying mule account chains and high-velocity laundering clusters onshore.</p>
                  </div>
                  <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-emerald-500 transition-all group">
                     <Lock className="w-10 h-10 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                     <h4 className="text-sm font-black uppercase mb-2">Cyber-Attack Prevention AI</h4>
                     <p className="text-[10px] text-slate-400 italic">Neutralizing bot-driven credential stuffing and isolating APT lateral movement at the perimeter.</p>
                  </div>
                  <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-amber-500 transition-all group">
                     <Network className="w-10 h-10 text-amber-400 mb-4 group-hover:scale-110 transition-transform" />
                     <h4 className="text-sm font-black uppercase mb-2">Network Traffic Analytics AI</h4>
                     <p className="text-[10px] text-slate-400 italic">Behavioral modeling and Deep Packet Inspection (DPI) to detect unauthorized data exfiltration attempts.</p>
                  </div>
               </div>
            </div>
          </section>

          {/* Roadmap */}
          <section id="roadmap" className="scroll-mt-24">
             <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Clock className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">3-Year Strategic Roadmap</h2>
            </div>
            <div className="bg-white border border-slate-200 p-8 rounded-[3rem] shadow-xl">
               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={GANTT_DATA} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" hide domain={[0, 36]} />
                        <YAxis dataKey="task" type="category" width={140} tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}} axisLine={false} tickLine={false} />
                        <Tooltip cursor={{fill: '#f8fafc'}} />
                        <Bar dataKey="duration" radius={[0, 10, 10, 0]} barSize={15}>
                           {GANTT_DATA.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.phase === "Phase 1" ? "#1d4ed8" : "#10b981"} />
                           ))}
                        </Bar>
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>
          </section>

          {/* Glossary Section */}
          <section id="glossary" className="scroll-mt-24 pb-32">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Book className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Glossary of Terms</h2>
            </div>
            <div className="bg-white border-2 border-slate-100 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                {GLOSSARY_DATA.map((item, idx) => (
                  <div key={idx} className="group border-b border-slate-100 pb-6 hover:border-blue-200 transition-all">
                    <h3 className="text-sm font-black text-slate-900 mb-2 group-hover:text-blue-700 transition-colors uppercase tracking-widest">{item.term}</h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed italic">{item.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </main>

      <footer className="bg-slate-900 text-white py-20 px-6 lg:px-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 text-blue-400">
            <ShieldCheck className="w-8 h-8" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">Enterprise Strategy v2.1</span>
          </div>
          <p className="text-[10px] text-slate-500 italic max-w-sm text-right leading-relaxed">
            Confidential Documentation for Board Review. Handled under Sovereign Privacy Laws of Bangladesh. Developed for LankaBangla Finance & Prime Bank Limited.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
