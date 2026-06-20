import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AuthPages from './components/AuthPages';
import OnboardingWizard from './components/OnboardingWizard';
import Dashboard from './components/Dashboard';
import { 
  Menu, 
  X, 
  Sparkles, 
  Play, 
  Award,
  Video,
  ExternalLink,
  ChevronRight,
  BookOpen,
  FileCheck
} from 'lucide-react';

export default function App() {
  const [route, setRoute] = useState<string>('home'); // home, login, signup, forgot-password, onboarding, dashboard
  const [user, setUser] = useState<any>(null);
  
  // Mobile menu toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Demo Overlay control
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  
  // Blog / Integration modal
  const [activeModal, setActiveModal] = useState<'blog' | 'integrations-docs' | null>(null);

  // Parse location hash on mount & change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['login', 'signup', 'forgot-password', 'onboarding', 'dashboard'].includes(hash)) {
        setRoute(hash);
      } else {
        setRoute('home');
      }
    };
    
    // Set initial
    handleHashChange();
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync profile details from server session on mount
  useEffect(() => {
    fetch('/api/session')
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setUser(data.user);
        }
      })
      .catch(err => console.log('Session fetch failed, using memory state instead.'));
  }, []);

  const navigateTo = (targetRoute: string) => {
    window.location.hash = `#/${targetRoute}`;
    setRoute(targetRoute);
    setIsMobileMenuOpen(false);
    // Scroll components to top on navigate
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToId = (id: string) => {
    if (route !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleLoginSuccess = (loggedInUser: any) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
    navigateTo('home');
  };

  return (
    <div id="app-viewport" className="w-full min-h-screen text-white relative bg-[#060606] overflow-x-hidden font-sans">
      {/* Background cinematic visuals: Liquid flowing nodes */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Ambient top glow */}
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-indigo-500/5 rounded-full blur-[140px]" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-zinc-500/5 rounded-full blur-[120px]" />
        
        {/* Embedded Mux Video Background stream with premium radial mask */}
        <video 
          key="calm-video"
          src="https://stream.mux.com/kimF2ha9zLrX64H00UgLGPflCzNtl1T0215MlAmeOztv8.m3u8"
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-[0.03]"
        />
        
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#060606_100%)]" />
      </div>

      {/* Main navigation header (only hide inside full active dashboard) */}
      {route !== 'dashboard' && (
        <header className="relative z-40 border-b border-glass-border bg-black/35 backdrop-blur-md">
          <div className="max-w-container-max mx-auto px-6 h-20 flex items-center justify-between">
            {/* Logo */}
            <div onClick={() => navigateTo('home')} className="flex items-center gap-2 cursor-pointer group">
              <span className="font-display-lg text-xl tracking-widest text-white uppercase select-none font-semibold">
                ChurnLens
              </span>
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping group-hover:scale-150 transition-all"></span>
            </div>

            {/* Desktop Navigation links */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider uppercase font-semibold text-on-surface-variant">
              <button onClick={() => handleScrollToId('features')} className="hover:text-white cursor-pointer bg-transparent focus:outline-none">Features</button>
              <button onClick={() => handleScrollToId('pricing')} className="hover:text-white cursor-pointer bg-transparent focus:outline-none" href="#pricing">Pricing</button>
              <button onClick={() => setIsDemoOpen(true)} className="hover:text-white cursor-pointer bg-transparent focus:outline-none">Demo</button>
              <button onClick={() => setActiveModal('integrations-docs')} className="hover:text-white cursor-pointer bg-transparent focus:outline-none">Integrations</button>
              <button onClick={() => setActiveModal('blog')} className="hover:text-white cursor-pointer bg-transparent">Blog</button>
              <button onClick={() => handleScrollToId('faq')} className="hover:text-white cursor-pointer bg-transparent focus:outline-none">FAQ</button>
              <button onClick={() => handleScrollToId('contact')} className="hover:text-white cursor-pointer bg-transparent focus:outline-none">Contact</button>
            </nav>

            {/* CTAs */}
            <div className="hidden md:flex items-center gap-4">
              <button 
                id="nav-login-btn"
                onClick={() => navigateTo('login')}
                className="text-xs font-mono uppercase tracking-widest hover:text-white text-zinc-400 bg-transparent outline-none cursor-pointer"
              >
                Login
              </button>
              <button 
                id="nav-signup-btn"
                onClick={() => navigateTo('signup')}
                className="liquid-button text-xs px-5 py-2.5 rounded-full text-black hover:scale-105 active:scale-95 transition-all font-semibold"
              >
                Sign Up Free
              </button>
            </div>

            {/* Mobile hamburger menu button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded border border-glass-border flex items-center justify-center text-white bg-transparent outline-none focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile responsive drawer */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-glass-border bg-[#0e0e0e] flex flex-col p-6 space-y-4 text-xs font-mono uppercase tracking-wider text-zinc-400">
              <button onClick={() => handleScrollToId('features')} className="py-2 hover:text-white text-left">Features</button>
              <button onClick={() => handleScrollToId('pricing')} className="py-2 hover:text-white text-left">Pricing</button>
              <button onClick={() => { setIsDemoOpen(true); setIsMobileMenuOpen(false); }} className="py-2 hover:text-white text-left">Get Demo</button>
              <button onClick={() => { setActiveModal('integrations-docs'); setIsMobileMenuOpen(false); }} className="py-2 hover:text-white text-left">Integrations</button>
              <button onClick={() => { setActiveModal('blog'); setIsMobileMenuOpen(false); }} className="py-2 hover:text-white text-left">Blog</button>
              <button onClick={() => handleScrollToId('faq')} className="py-2 hover:text-white text-left">FAQ</button>
              <button onClick={() => handleScrollToId('contact')} className="py-2 hover:text-white text-left">Contact</button>
              <div className="pt-4 border-t border-glass-border grid grid-cols-2 gap-4">
                <button onClick={() => navigateTo('login')} className="py-2 text-center border border-white/10 hover:border-white rounded text-white">Login</button>
                <button onClick={() => navigateTo('signup')} className="py-2 text-center bg-white text-black font-semibold rounded">Sign Up Free</button>
              </div>
            </div>
          )}
        </header>
      )}

      {/* Primary Page routing render */}
      <main className="relative z-10 w-full animate-fadeIn">
        {route === 'home' && (
          <LandingPage 
            onNavigate={navigateTo} 
            onOpenDemo={() => setIsDemoOpen(true)} 
          />
        )}
        
        {(route === 'login' || route === 'signup' || route === 'forgot-password') && (
          <div className="min-h-[calc(screen-80px)] flex items-center justify-center py-20 px-6">
            <AuthPages 
              initialMode={route as any} 
              onNavigate={navigateTo} 
              onLoginSuccess={handleLoginSuccess}
            />
          </div>
        )}

        {route === 'onboarding' && (
          <OnboardingWizard 
            onComplete={() => navigateTo('dashboard')} 
            user={user} 
          />
        )}

        {route === 'dashboard' && (
          <Dashboard 
            onLogout={handleLogout} 
            user={user} 
          />
        )}
      </main>

      {/* Global persistent Floating CTA: "🚀 Start Free Trial" - only shows for non-authenticated marketing views */}
      {route !== 'dashboard' && route !== 'onboarding' && (
        <button
          id="global-floating-cta"
          onClick={() => navigateTo('signup')}
          className="fixed bottom-8 right-8 z-40 bg-white text-black hover:scale-105 active:scale-95 transition-all text-xs font-semibold px-6 py-4 rounded-full shadow-2xl tracking-widest uppercase flex items-center gap-2 border border-black/10 hover:border-white animate-bounce"
        >
          <span>🚀</span>
          Start Free Trial
        </button>
      )}

      {/* Footer layout (only display on marketing screens) */}
      {route !== 'dashboard' && route !== 'onboarding' && (
        <footer className="border-t border-glass-border bg-black/40 backdrop-blur-md relative z-20 py-20 px-6 text-xs text-on-surface-variant font-light mt-12">
          <div className="max-w-container-max mx-auto grid grid-cols-2 md:grid-cols-5 gap-10">
            <div className="col-span-2 space-y-4">
              <span className="font-display-lg text-lg text-white font-medium uppercase tracking-widest">ChurnLens</span>
              <p className="max-w-xs leading-relaxed text-zinc-500">
                Unlock real-time Gemini intelligence, analytical survival curves, and custom win-back email workflows.
              </p>
              <p className="text-[10px] font-mono text-zinc-500">© 2026 CHURNLENS CORP. ALL COORDINATES ENCRYPTED.</p>
            </div>
            
            <div className="space-y-4">
              <p className="font-mono text-white text-[10px] uppercase tracking-widest font-bold">Product</p>
              <ul className="space-y-2">
                <li><button onClick={() => navigateTo('home')} className="hover:text-white bg-transparent outline-none">Features</button></li>
                <li><button onClick={() => handleScrollToId('pricing')} className="hover:text-white bg-transparent outline-none">Pricing</button></li>
                <li><button onClick={() => setIsDemoOpen(true)} className="hover:text-white bg-transparent outline-none">Demo</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-white text-[10px] uppercase tracking-widest font-bold">Resources</p>
              <ul className="space-y-2">
                <li><button onClick={() => setActiveModal('blog')} className="hover:text-white bg-transparent outline-none">Blog</button></li>
                <li><button onClick={() => setActiveModal('integrations-docs')} className="hover:text-white bg-transparent outline-none">Developer API</button></li>
                <li><button onClick={() => handleScrollToId('faq')} className="hover:text-white bg-transparent outline-none">Guides</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-white text-[10px] uppercase tracking-widest font-bold">Authorized Setup</p>
              <div className="flex flex-col gap-2">
                <button onClick={() => navigateTo('login')} className="px-5 py-2 bg-white/5 border border-white/10 hover:border-white rounded text-white font-mono uppercase text-[10px]">Login</button>
                <button onClick={() => navigateTo('signup')} className="px-5 py-2 bg-white text-black font-semibold rounded text-center uppercase tracking-wider text-[10px]">Sign Up</button>
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* MODAL 1: Watch Demo Overlay */}
      {isDemoOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 animate-fadeIn">
          <div className="glass-card w-full max-w-4xl rounded-2xl border border-glass-border bg-[#0e0e0e]/80 p-6 relative">
            <button 
              onClick={() => setIsDemoOpen(false)}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white text-black hover:scale-105 active:scale-95 transition-all flex items-center justify-center font-bold text-lg pointer-events-auto"
            >
              ✕
            </button>

            <header className="mb-6 flex justify-between items-center pr-10">
              <div>
                <span className="text-[10px] font-mono bg-white/10 text-white border border-white/20 px-2.5 py-1 rounded uppercase tracking-wider">VIDEO DEMO PLAYBACK</span>
                <h3 className="font-display-lg text-2xl text-white mt-2">ChurnLens 60-Second Walkthrough</h3>
              </div>
            </header>

            {/* Video preview container */}
            <div className="aspect-video w-full rounded-lg bg-zinc-950 border border-white/5 overflow-hidden relative flex flex-col justify-center items-center">
              <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#fff_1.2px,transparent_1.2px)] [background-size:16px_16px] pointer-events-none" />
              <div className="text-center z-10 p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Video className="w-6 h-6 fill-black text-black" />
                </div>
                <p className="font-semibold text-lg text-white">Continuous Churn Detection Simulation</p>
                <p className="text-xs text-on-surface-variant max-w-md mx-auto">Demonstrating: OAuth Stripe hooks, natural feedback semantic bucketing, sentiment ratio calculations, and custom discount trigger playbooks in background loops.</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-4">
              <button 
                onClick={() => { setIsDemoOpen(false); navigateTo('signup'); }}
                className="liquid-button px-6 py-2.5 rounded text-black font-semibold text-xs"
              >
                Launch Live Trial
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Simulated Engineering Blog */}
      {activeModal === 'blog' && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-6 animate-fadeIn">
          <div className="glass-card w-full max-w-2xl rounded-xl border border-glass-border bg-[#0a0a0a] p-8 max-h-[85vh] overflow-y-auto relative text-sm select-auto">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 text-zinc-500 hover:text-white"
            >
              ✕ Close
            </button>
            
            <span className="text-[9px] font-mono tracking-widest text-[#9d9d9d] uppercase">ENGINEERING AND INSIGHTS</span>
            <h2 className="font-display-lg text-3xl text-white mt-2 mb-8">ChurnLabs Blog</h2>

            <article className="space-y-4 border-b border-white/5 pb-8 mb-8">
              <span className="text-[10px] font-mono text-zinc-500">June 18, 2026 | Alex Rivera, VP Operations</span>
              <h3 className="font-semibold text-white text-lg">Uncovering the "Other" Option: Sentiment Analysis inside stripe metadata</h3>
              <p className="text-on-surface-variant leading-relaxed text-xs">
                When customer surveys contain unstructured feedback, standard SQL analytics break down. Learn how ChurnLens maps Gemini models across raw Stripe event metadata in real time to capture high-risk client frustration indexes before subscription keys expire.
              </p>
            </article>

            <article className="space-y-4">
              <span className="text-[10px] font-mono text-zinc-500">May 24, 2026 | ChurnLens Engineering</span>
              <h3 className="font-semibold text-white text-lg">Detecting Credit Card Refund abusers using Rapid-Cycle Heuristics</h3>
              <p className="text-on-surface-variant leading-relaxed text-xs">
                Standard chargeback reversals cost SaaS operators millions annually. We outline the technical implementation of our Refund Fraud Shield platform, looking at country IP geolocation differences and automated web script signatures.
              </p>
            </article>
          </div>
        </div>
      )}

      {/* MODAL 3: Developer Integration Documentation API */}
      {activeModal === 'integrations-docs' && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-6 animate-fadeIn">
          <div className="glass-card w-full max-w-2xl rounded-xl border border-glass-border bg-[#0a0a0a] p-8 max-h-[85vh] overflow-y-auto relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 text-zinc-500 hover:text-white"
            >
              ✕ Close
            </button>
            
            <span className="text-[9px] font-mono tracking-widest text-[#9d9d9d] uppercase">DEVELOPER KITS</span>
            <h2 className="font-display-lg text-3xl text-white mt-2 mb-6">Client SDK API Integration</h2>
            
            <div className="space-y-6 text-xs text-on-surface-variant">
              <div>
                <p className="font-bold text-white text-sm mb-2">Ingesting Cancellation events via Webhooks</p>
                <p className="mb-4 font-light leading-relaxed">Send unstructured customer exit surveys from your react forms straight to the ChurnLens analysis queue:</p>
                <pre className="p-4 bg-white/5 border border-white/5 rounded text-[11px] text-zinc-300 overflow-x-auto font-mono">
{`curl -X POST https://api.churnlens.com/v1/cancellations \\
  -H "Authorization: Bearer your_cl_live_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "customer": "Nova Labs",
    "email": "billing@novalabs.io",
    "feedback": "Budget cuts made this expensive."
  }'`}
                </pre>
              </div>

              <div>
                <p className="font-bold text-white text-sm mb-2">JSON REST Output Response Mapping</p>
                <p className="mb-4 font-light leading-relaxed">Retrieve instant structured parameters computed in deep background streams:</p>
                <pre className="p-4 bg-white/5 border border-white/5 rounded text-[11px] text-zinc-300 overflow-x-auto font-mono">
{`{
  "status": "success",
  "category": "Bad Pricing Perception",
  "sentiment": "negative",
  "riskScore": 88,
  "action_playbook": "Deliver custom starter coupon tier."
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
