import React from 'react';
import { motion } from 'motion/react';
import { 
  Database, 
  ArrowRight, 
  Check, 
  Zap, 
  Menu,
  X,
  ArrowUpRight,
  Globe,
  Activity,
  Cpu
} from 'lucide-react';

// --- Components ---

const Navbar = ({ onPageChange, currentPage }: { onPageChange: (page: 'home' | 'popups') => void, currentPage: string }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-bg">
      <div className="swiss-grid max-w-[1800px] mx-auto">
        <div 
          className="swiss-cell col-span-3 md:col-span-3 flex items-center gap-4 cursor-pointer group" 
          onClick={() => onPageChange('home')}
        >
          <div className="w-8 h-8 bg-accent flex items-center justify-center group-hover:rotate-90 transition-transform duration-700">
            <Database className="text-bg w-5 h-5" />
          </div>
          <span className="text-2xl font-black tracking-tighter">KLUVOS</span>
        </div>
        
        <div className="hidden md:flex col-span-6">
          <button 
            onClick={() => onPageChange('home')}
            className={`swiss-cell flex-1 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${currentPage === 'home' ? 'bg-fg text-bg' : 'hover:bg-accent hover:text-bg'}`}
          >
            Platform
          </button>
          <button 
            onClick={() => onPageChange('popups')}
            className={`swiss-cell flex-1 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${currentPage === 'popups' ? 'bg-fg text-bg' : 'hover:bg-accent hover:text-bg'}`}
          >
            Popups
          </button>
          <a href="#pricing" className="swiss-cell flex-1 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-fg/5 transition-colors text-center flex items-center justify-center">Pricing</a>
        </div>

        <div className="col-span-1 md:col-span-3 flex">
          <button className="swiss-cell flex-1 bg-accent text-bg text-[11px] font-black uppercase tracking-[0.2em] hover:bg-fg hover:text-bg transition-all">
            Start Trial
          </button>
          <button className="swiss-cell md:hidden flex items-center justify-center" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-bg border-b border-line flex flex-col">
          <button onClick={() => { onPageChange('home'); setIsOpen(false); }} className="p-8 border-b border-line text-[11px] font-black uppercase tracking-[0.2em] text-left">Platform</button>
          <button onClick={() => { onPageChange('popups'); setIsOpen(false); }} className="p-8 border-b border-line text-[11px] font-black uppercase tracking-[0.2em] text-left">Popups</button>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="p-8 border-b border-line text-[11px] font-black uppercase tracking-[0.2em] text-left">Pricing</a>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-bg">
    <div className="swiss-grid max-w-[1800px] mx-auto">
      <div className="swiss-cell col-span-4 md:col-span-5 py-20">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-accent flex items-center justify-center">
            <Database className="text-bg w-5 h-5" />
          </div>
          <span className="text-3xl font-black tracking-tighter">KLUVOS</span>
        </div>
        <p className="text-lg font-medium opacity-60 max-w-sm leading-tight">
          The complete data infrastructure layer for serious e-commerce brands. Built for speed, precision, and absolute ownership.
        </p>
      </div>
      
      <div className="swiss-cell col-span-2 md:col-span-2 py-20">
        <div className="label mb-10">01 / Product</div>
        <ul className="flex flex-col gap-4 text-[11px] font-black uppercase tracking-[0.2em]">
          <li><a href="#" className="hover:text-accent transition-colors">Enrichment</a></li>
          <li><a href="#" className="hover:text-accent transition-colors">Attribution</a></li>
          <li><a href="#" className="hover:text-accent transition-colors">Popups</a></li>
          <li><a href="#" className="hover:text-accent transition-colors">API Docs</a></li>
        </ul>
      </div>

      <div className="swiss-cell col-span-2 md:col-span-2 py-20">
        <div className="label mb-10">02 / Company</div>
        <ul className="flex flex-col gap-4 text-[11px] font-black uppercase tracking-[0.2em]">
          <li><a href="#" className="hover:text-accent transition-colors">About</a></li>
          <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
          <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
          <li><a href="#" className="hover:text-accent transition-colors">Legal</a></li>
        </ul>
      </div>

      <div className="swiss-cell col-span-4 md:col-span-3 py-20 flex flex-col justify-between">
        <div>
          <div className="label mb-10">03 / Newsletter</div>
          <div className="flex border border-line">
            <input type="text" placeholder="ENTER EMAIL" className="bg-transparent p-5 text-[11px] font-black w-full focus:outline-none" />
            <button className="bg-fg text-bg px-8 font-black text-[11px] uppercase transition-colors hover:bg-accent">→</button>
          </div>
        </div>
        <div className="flex justify-between items-end mt-16">
          <p className="text-[10px] font-black opacity-30 tracking-widest">© 2026 KLUVOS</p>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] font-black hover:text-accent tracking-widest">TW</a>
            <a href="#" className="text-[10px] font-black hover:text-accent tracking-widest">LI</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

// --- Page: Home ---

const HomePage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Hero Section */}
      <section className="max-w-[1800px] mx-auto">
        <div className="swiss-grid">
          <div className="swiss-cell col-span-1 hidden md:flex items-center justify-center border-r border-line">
            <div className="vertical-text label tracking-[0.5em]">ESTABLISHED 2026</div>
          </div>
          
          <div className="swiss-cell col-span-4 md:col-span-7 flex flex-col justify-between min-h-[75vh]">
            <div className="label mb-16">00 / INFRASTRUCTURE LAYER</div>
            <div>
              <h1 className="tracking-[-0.05em]">Own Your Data.<br/>Maximize Every<br/><span className="text-accent">Signal.</span></h1>
            </div>
            <div className="flex flex-col md:flex-row gap-12 items-start md:items-end mt-12">
              <p className="max-w-md text-2xl font-bold leading-[1.1] tracking-tight">
                One system for enhanced data, attribution intelligence, and high-converting popups — all connected from the first session.
              </p>
              <button className="btn-swiss-accent whitespace-nowrap">Start Free Trial</button>
            </div>
          </div>
          
          <div className="swiss-cell col-span-4 md:col-span-4 bg-fg/5 flex flex-col justify-between">
            <div className="label">01 / LIVE SYSTEM FEED</div>
            <div className="space-y-8 my-16">
              {[
                { event: 'PURCHASE', user: 'SARAH K.', val: '$142.00', time: '0.2s' },
                { event: 'SIGNUP', user: 'JAMES L.', val: 'VERIFIED', time: '1.4s' },
                { event: 'CHECKOUT', user: 'ELENA R.', val: '$89.50', time: '2.8s' },
                { event: 'IDENTIFIED', user: 'MIKE T.', val: 'MATCH', time: '3.1s' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-end border-b border-line pb-3 group cursor-pointer">
                  <div>
                    <div className="text-[10px] font-black text-accent mb-1 group-hover:translate-x-1 transition-transform">{item.event}</div>
                    <div className="text-lg font-black tracking-tight">{item.user}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs opacity-40 mb-1">{item.time}</div>
                    <div className="font-mono text-xs font-black text-accent">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shadow-[0_0_10px_#00ff66]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">System Active</span>
              </div>
              <Activity size={16} className="opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Social Proof */}
      <div className="max-w-[1800px] mx-auto bg-bg">
        <div className="marquee">
          <div className="marquee-content">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-20 px-10">
                {['VERCEL', 'STRIPE', 'SHOPIFY', 'KLAVIYO', 'META', 'GOOGLE', 'AMAZON'].map(brand => (
                  <span key={brand} className="text-4xl font-black tracking-tighter opacity-20 hover:opacity-100 transition-opacity cursor-crosshair">{brand}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pillars Section */}
      <section className="max-w-[1800px] mx-auto">
        <div className="swiss-grid">
          <div className="swiss-cell col-span-4 md:col-span-12 py-20">
            <div className="label mb-6">02 / CORE PILLARS</div>
            <h2 className="max-w-4xl">The Infrastructure Layer for Serious E-commerce Growth.</h2>
          </div>
          
          {[
            { 
              title: 'Enriched Data', 
              val: '30%+', 
              label: 'LIFT', 
              desc: 'Recover what other platforms miss with deterministic identity and server-side recognition.',
              icon: <Globe size={24} />
            },
            { 
              title: 'Attribution', 
              val: '100%', 
              label: 'ACCURACY', 
              desc: 'Attribution without blind spots. Proprietary user recognition infrastructure built for scale.',
              icon: <Cpu size={24} />
            },
            { 
              title: 'Popups', 
              val: '40%+', 
              label: 'CONV', 
              desc: 'Beautiful popups. Measurable revenue. Capture 0-party data with high-signal intelligence.',
              icon: <Zap size={24} />
            }
          ].map((pillar, i) => (
            <div key={i} className="swiss-cell col-span-4 md:col-span-4 group hover:bg-accent text-fg hover:text-bg transition-all duration-700 cursor-pointer">
              <div className="flex justify-between items-start mb-20">
                <div className="text-6xl font-black tracking-tighter">{pillar.val}</div>
                <div className="label opacity-100 group-hover:text-bg">{pillar.label}</div>
              </div>
              <div className="mb-8 group-hover:translate-x-2 transition-transform">
                <div className="mb-4 opacity-40 group-hover:opacity-100">{pillar.icon}</div>
                <h3 className="mb-6">{pillar.title}</h3>
                <p className="text-sm font-bold mb-10 opacity-60 group-hover:opacity-100 leading-tight">{pillar.desc}</p>
              </div>
              <div className="flex justify-between items-center pt-6 border-t border-line group-hover:border-bg/20">
                <span className="text-[10px] font-black uppercase tracking-widest">Explore Pillar</span>
                <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison & Logic */}
      <section className="max-w-[1800px] mx-auto">
        <div className="swiss-grid">
          <div className="swiss-cell col-span-4 md:col-span-6 py-24">
            <div className="label mb-10">03 / STRATEGIC POSITIONING</div>
            <h2>Stop Fragmenting Your Data Stack.</h2>
            <p className="mt-10 text-xl font-bold leading-tight opacity-60 max-w-md">
              Most stores separate popup providers, email services, and ad events. Kluvos connects them, providing maximum context from the first session.
            </p>
            <div className="mt-16 space-y-8">
              {[
                'Unified Identity Infrastructure',
                'Server-side Event Propagation',
                'First-session Attribution Capture',
                'Zero-party Data Integration'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-1.5 h-1.5 bg-accent group-hover:w-4 transition-all duration-500" />
                  <span className="text-xs font-black uppercase tracking-widest">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="swiss-cell col-span-4 md:col-span-6 p-0 bg-fg/5">
            <div className="flex flex-col h-full">
              <div className="swiss-cell border-r-0 flex justify-between items-center bg-fg text-bg py-8">
                <span className="font-black text-[11px] uppercase tracking-[0.3em]">Infrastructure Feature</span>
                <span className="font-black text-[11px] uppercase tracking-[0.3em]">Kluvos Advantage</span>
              </div>
              {[
                { f: 'Server-side events', v: 'Native / Real-time' },
                { f: 'User Recognition', v: 'Proprietary / 99% Match' },
                { f: 'Built-in Popups', v: 'High-Signal / Included' },
                { f: 'Data Ownership', v: 'Absolute / Exportable' },
                { f: 'Implementation', v: 'Single Script / < 5min' },
                { f: 'Cost Efficiency', v: 'Usage-based / High ROI' },
              ].map((row, i) => (
                <div key={i} className="swiss-cell border-r-0 flex justify-between items-center hover:bg-accent hover:text-bg transition-all duration-300 group cursor-crosshair">
                  <span className="text-xs font-black uppercase opacity-40 group-hover:opacity-100">{row.f}</span>
                  <span className="text-xs font-black uppercase tracking-wider">{row.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-[1800px] mx-auto">
        <div className="swiss-grid">
          <div className="swiss-cell col-span-4 md:col-span-12 py-32 text-center bg-accent text-bg relative group overflow-hidden">
            <div className="absolute inset-0 bg-fg opacity-0 group-hover:opacity-5 transition-opacity duration-700" />
            <div className="label text-bg opacity-40 mb-10">04 / GET STARTED</div>
            <h2 className="text-bg mb-16 tracking-[-0.05em]">Ready to Own Your Data?</h2>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <button className="btn-swiss bg-bg text-fg border-bg hover:bg-fg hover:text-bg transition-all duration-500">Start Free Trial</button>
              <button className="btn-swiss border-bg text-bg hover:bg-bg hover:text-fg transition-all duration-500">Book a Demo</button>
            </div>
            <div className="mt-16 flex justify-center items-center gap-8 opacity-40">
              <div className="flex items-center gap-2">
                <Check size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">14-Day Trial</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">No Credit Card</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">Cancel Anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// --- Page: Popups ---

const PopupsPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <section className="max-w-[1800px] mx-auto">
        <div className="swiss-grid">
          <div className="swiss-cell col-span-1 hidden md:flex items-center justify-center border-r border-line">
            <div className="vertical-text label tracking-[0.5em]">CONVERSION ENGINE</div>
          </div>
          
          <div className="swiss-cell col-span-4 md:col-span-6 flex flex-col justify-center min-h-[75vh]">
            <div className="label mb-12">01 / CONVERSION PRODUCT</div>
            <h1>High Signal<br/><span className="text-accent">Conversion.</span></h1>
            <p className="max-w-md text-2xl font-bold mt-10 mb-16 leading-tight tracking-tight">
              Beautiful, intelligent popups that capture phone + email, collect meaningful customer data, and drive measurable revenue.
            </p>
            <button className="btn-swiss-accent self-start">Launch First Popup</button>
          </div>
          
          <div className="swiss-cell col-span-4 md:col-span-5 bg-fg/5 flex items-center justify-center p-12 md:p-24">
            <div className="border-4 border-fg p-12 md:p-16 bg-bg w-full max-w-md relative shadow-[20px_20px_0px_#00ff66]">
              <div className="absolute -top-4 -left-4 bg-accent text-bg px-4 py-1 text-[10px] font-black tracking-widest">LIVE PREVIEW</div>
              <h3 className="mb-8 text-4xl font-black tracking-tighter">Unlock 15% Off</h3>
              <p className="text-lg mb-10 opacity-60 font-bold leading-tight">Join our list and get exclusive access to new drops and private sales.</p>
              <div className="border-2 border-line mb-6">
                <input type="text" placeholder="EMAIL ADDRESS" className="w-full bg-transparent p-5 text-xs font-black focus:outline-none" />
              </div>
              <button className="w-full bg-fg text-bg py-5 font-black text-xs uppercase tracking-[0.2em] hover:bg-accent transition-all">Get Discount</button>
              <p className="text-[9px] font-black opacity-30 mt-6 text-center tracking-widest">BY SIGNING UP YOU AGREE TO OUR TERMS</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1800px] mx-auto">
        <div className="swiss-grid">
          <div className="swiss-cell col-span-4 md:col-span-12 py-20">
            <div className="label mb-6">02 / CAPABILITIES</div>
            <h2>Designed to Feel Native — Not Annoying.</h2>
          </div>
          
          {[
            { t: 'Conversion', v: '+40%', d: 'Turn more visitors into subscribers with behavior-triggered designs that recognize returning users.' },
            { t: 'Design', v: 'Native', d: 'Modern, brand-matched design with clean animations that work across desktop and mobile seamlessly.' },
            { t: 'Data', v: '0-Party', d: 'Collect data that actually gets used for segmentation, flow branching, and server-side AI events.' },
            { t: 'Logic', v: 'Smart', d: 'Different pathways for different users based on real-time cart activity, scroll depth, and source.' }
          ].map((item, i) => (
            <div key={i} className="swiss-cell col-span-4 md:col-span-3 group hover:bg-fg hover:text-bg transition-all duration-500 cursor-pointer">
              <div className="label mb-6 group-hover:text-bg/40">{item.t}</div>
              <div className="text-5xl font-black mb-8 tracking-tighter">{item.v}</div>
              <p className="text-sm font-bold opacity-60 group-hover:opacity-100 leading-tight">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1800px] mx-auto">
        <div className="swiss-grid">
          <div className="swiss-cell col-span-4 md:col-span-12 py-32 text-center">
            <div className="label mb-10">03 / UNIFIED STACK</div>
            <h2 className="mb-12">Stop Renting Your Data Stack.</h2>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <button className="btn-swiss-accent">Get Started Now</button>
              <button className="btn-swiss">View Case Studies</button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<'home' | 'popups'>('home');

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-bg selection:bg-accent selection:text-bg">
      <Navbar onPageChange={setCurrentPage} currentPage={currentPage} />
      <main className="flex-grow">
        {currentPage === 'home' ? <HomePage /> : <PopupsPage />}
      </main>
      <Footer />
    </div>
  );
}
