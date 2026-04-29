import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowRight, Settings2, Printer, Scissors, Bot, Wrench, Gauge } from 'lucide-react';


const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.35, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

const machines = [
  { name: 'All Machines', icon: Settings2, color: 'text-tecdia-cyan', glow: 'rgba(78,215,241,0.15)', border: 'hover:border-tecdia-cyan/40', description: 'Full fleet diagnostics & unified troubleshooting' },
  { name: 'Injection Molding Machine', icon: Gauge, color: 'text-purple-400', glow: 'rgba(168,85,247,0.15)', border: 'hover:border-purple-400/40', description: 'Pressure, temperature & cycle anomaly detection' },
  { name: 'Industrial 3D Printer', icon: Printer, color: 'text-pink-400', glow: 'rgba(244,114,182,0.15)', border: 'hover:border-pink-400/40', description: 'Layer integrity & filament feed monitoring' },
  { name: 'Laser Cutting Machine', icon: Scissors, color: 'text-amber-400', glow: 'rgba(251,191,36,0.15)', border: 'hover:border-amber-400/40', description: 'Beam calibration & lens wear diagnostics' },
  { name: '6-Axis Industrial Robot Arm', icon: Bot, color: 'text-emerald-400', glow: 'rgba(52,211,153,0.15)', border: 'hover:border-emerald-400/40', description: 'Joint torque, drift & collision alert tracking' },
  { name: 'Hydraulic Press', icon: Wrench, color: 'text-orange-400', glow: 'rgba(251,146,60,0.15)', border: 'hover:border-orange-400/40', description: 'Seal integrity & pressure variance tracking' },
];

const LandingPage = () => (
  <PageWrapper>
    <div className="relative overflow-hidden bg-tecdia-dark min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative px-6 pt-36 pb-16 md:pt-52 md:pb-20 overflow-hidden text-center">
        <div className="absolute inset-0 -z-10 bg-mesh opacity-60 animate-gradient-x" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-tecdia-cyan/5 blur-[140px] rounded-full -z-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-tecdia-cyan/10 border border-tecdia-cyan/20 text-tecdia-cyan text-xs font-bold uppercase tracking-widest mb-8">
              Introducing Tecdia SmartFix
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              AI Diagnostics for{' '}
              <span className="text-tecdia-cyan">Industrial</span> Machines
            </h1>
            <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Select your machine, describe the issue, and get instant expert-level fault analysis powered by AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/chat" className="btn-primary flex items-center gap-2 text-base px-8 py-4">
                Start Diagnosing <ArrowRight size={18} />
              </Link>
              <a href="#machines" className="btn-secondary text-base px-8 py-4">View Machines</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Machines */}
      <section id="machines" className="px-6 py-24 bg-tecdia-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Select Your Machine</h2>
            <p className="text-white/40 text-lg">Choose a machine to start AI-powered diagnostics</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {machines.map((machine, index) => {
              const Icon = machine.icon;
              return (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07, duration: 0.45 }}>
                  <Link to={`/chat?machine=${encodeURIComponent(machine.name)}`} className={`group relative bg-white/[0.03] border border-white/[0.07] rounded-2xl p-7 transition-all duration-300 ${machine.border} hover:-translate-y-1 hover:bg-white/[0.06] overflow-hidden block`}>
                    <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: machine.glow }} />
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={24} className={machine.color} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2.5">{machine.name}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{machine.description}</p>
                    <div className="absolute bottom-0 left-0 h-[2px] w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" style={{ background: machine.glow.replace('0.15', '0.8') }} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>



      <Footer />
    </div>
  </PageWrapper>
);

export default LandingPage;
