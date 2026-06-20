import React, { useState } from 'react';
import { 
  TrendingDown, 
  Play, 
  Layers, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  ChevronRight, 
  CheckCircle,
  HelpCircle,
  MessageSquare,
  Users,
  Search,
  BookOpen,
  FileText,
  Mail
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (route: string) => void;
  onOpenDemo: () => void;
}

export default function LandingPage({ onNavigate, onOpenDemo }: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState('');

  const trustedCompanies = [
    { name: 'Stripe', logo: 'https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=120&h=40&fit=crop&q=60' },
    { name: 'Shopify', logo: 'https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=120&h=40&fit=crop&q=60' },
    { name: 'HubSpot', logo: 'https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=120&h=40&fit=crop&q=60' },
    { name: 'Slack', logo: 'https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=120&h=40&fit=crop&q=60' },
    { name: 'Intercom', logo: 'https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=120&h=40&fit=crop&q=60' },
    { name: 'Salesforce', logo: 'https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=120&h=40&fit=crop&q=60' },
  ];

  const problems = [
    { title: 'Hidden churn reasons', desc: 'Exit surveys are ignored or filled with unhelpful, generic answers like "other" or "too expensive".' },
    { title: 'Refund abuse', desc: 'Bad actors and serial abusers exploit support loops to get free access and reverse charges.' },
    { title: 'Poor onboarding', desc: 'New users feel abandoned and drop out in their first week without ever testing your value.' },
    { title: 'Bad pricing perception', desc: 'Price adjustments feel offensive without clear ROI metrics communicated to clients.' },
    { title: 'Feature dissatisfaction', desc: 'Critical features go unnoticed, while bugs inside key flows cause silent cancellations.' },
    { title: 'Competitor switching', desc: 'Subscribers swap over to your competitors overnight without giving you a chance to save them.' },
  ];

  const features = [
    { id: 'ai-analysis', title: 'AI Cancellation Analysis', desc: 'Analyze logs through deep LLM engines to bucket reasons with 94% categorical precision.', cta: 'Explore', badge: 'Gemini 3.5' },
    { id: 'refunds', title: 'Refund Intelligence', desc: 'Pinpoint rapid-cycle refund requests, country mismatches, and automated script attacks.', cta: 'View Demo', badge: 'Fraud Shield' },
    { id: 'sentiment', title: 'Sentiment Detection', desc: 'Continuously monitors customer frustration levels inside Zendesk, Intercom and support emails.', cta: 'Try AI', badge: 'Real Time' },
    { id: 'prediction', title: 'Churn Prediction', desc: 'Forecast customer drop-offs and budget flags 30 days before they click delete.', cta: 'Learn More', badge: 'Predictive' },
    { id: 'dashboard', title: 'Dashboard Analytics', desc: 'Track aggregate lost revenue, average survival rates, and risk indices from any payment engine.', cta: 'Open Dashboard', badge: 'Intuitive' },
    { id: 'reports', title: 'Team Reports', desc: 'Deploy automated weekly intelligence files to executive slack channels and email hubs.', cta: 'See Reports', badge: 'Automated' },
  ];

  const howItWorks = [
    { step: 'Step 1', title: 'Connect Stripe', desc: 'Securely link your payment workspace in one single click using standard 256-bit encryption.', cta: 'Connect' },
    { step: 'Step 2', title: 'Import cancellations', desc: 'Sync automatic webhook web logs or upload direct historical surveys in CSV or JSON format.', cta: 'Import Data' },
    { step: 'Step 3', title: 'AI processes feedback', desc: 'Our background Gemini agents analyze semantic customer arguments, frustration signals, and competitor mentions.', cta: 'Analyze' },
    { step: 'Step 4', title: 'Receive recommendations', desc: 'Uncover immediate retention playbooks, targeted discount campaigns, and customized layout adjustments.', cta: 'View Insights' },
  ];

  const testimonials = [
    { quote: 'We saved over $12,400 in lost revenue in our first 15 days of deploying ChurnLens on Stripe.', author: 'Alex Rivera', role: 'Head of Growth, Acme Corp' },
    { quote: 'The refund fraud detection alone paid for our annual enterprise plan inside the very first week.', author: 'Sarah Larson', role: 'VP Operations, FinFlow' },
    { quote: 'Finally, an application that connects actual client complaints with actual payment outcomes beautifully.', author: 'David Mellor', role: 'Product Director, Saasify' }
  ];

  const faqs = [
    { q: 'How does the Stripe integration work?', a: 'ChurnLens uses secure, read-only Stripe Connect integrations. We scan metadata without storing sensitive billing details, maintaining full SOC2 level security.' },
    { q: 'Can we import offline cancellation CSVs?', a: 'Absolutely! Our onboarding tool parses custom headers automatically and maps reasons straight to our Gemini analysis pipeline.' },
    { q: 'Which models power the feedback analyzer?', a: 'Our pipeline is powered by the server-side Google GenAI SDK using Gemini 3.5 models for maximum extraction velocity and reasoning.' },
    { q: 'Is there a free trial?', a: 'Yes! We offer a 14-day fully featured Pro trial with no credit card requirement so you can run your first churn audit immediately.' }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    
    // Call server contact API
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactForm)
    })
    .then(res => res.json())
    .then(data => {
      setContactSuccess(data.message || 'Thank you for reaching out!');
      setContactForm({ name: '', email: '', message: '' });
    });
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="text-center pt-24 pb-20 px-6 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-6 drop-shadow-2xl leading-tight">
          Understand Why Customers Cancel Before It's Too Late
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl text-center mb-10 leading-relaxed">
          AI analyzes cancellations, refund requests, customer feedback, and support tickets to uncover the real reasons behind churn.
        </p>
        <div className="flex flex-col sm:flex-row gap-5">
          <button 
            id="cta-hero-trial"
            onClick={() => onNavigate('signup')}
            className="liquid-button font-label-md text-label-md px-8 py-4 rounded-full text-black hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
          <button 
            id="cta-hero-demo"
            onClick={onOpenDemo}
            className="secondary-glass-button font-label-md text-label-md px-8 py-4 rounded-full border border-glass-border hover:bg-white/5 active:scale-95 transition-all flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            Watch Demo
          </button>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="py-12 border-y border-glass-border bg-black/20 backdrop-blur-md mb-20">
        <div className="max-w-container-max mx-auto px-6 text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant/60 uppercase tracking-widest mb-8">
            Trusted by modern high-growth teams
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center opacity-60">
            {['Stripe', 'Shopify', 'HubSpot', 'Slack', 'Intercom', 'Salesforce'].map((name) => (
              <span key={name} className="text-xl font-display-lg text-white font-medium hover:opacity-100 transition-opacity">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="features" className="max-w-container-max mx-auto px-6 py-20 mb-20">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-white mb-4">
            Businesses Lose Customers Every Day Without Knowing Why
          </h2>
          <p className="text-on-surface-variant max-w-xl mx-auto text-body-md">
            Losing customers is expensive. Restoring them requires diagnosing the core issue before they hit unsubscribe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((p, idx) => (
            <div key={idx} className="glass-card p-8 rounded-xl flex flex-col justify-between border border-glass-border bg-glass-fill">
              <div>
                <div className="w-8 h-8 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6">
                  <TrendingDown className="w-4 h-4 text-red-400" />
                </div>
                <h3 className="font-headline-md text-headline-md text-white mb-2">{p.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{p.desc}</p>
              </div>
              <button 
                onClick={() => onNavigate('signup')} 
                className="mt-6 text-left text-xs font-label-md text-white hover:underline flex items-center gap-1 group"
              >
                Learn More
                <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Hero Features Bento Grid */}
      <section className="max-w-container-max mx-auto px-6 py-20 mb-20">
        <div className="text-center mb-16">
          <h2 className="font-display-lg-mobile md:font-headline-lg text-display-lg-mobile md:text-headline-lg text-white mb-4">
            Cancellation & Refund Intelligence Suite
          </h2>
          <p className="text-on-surface-variant max-w-xl mx-auto text-body-md">
            Fully automated background analysis matching exit survey words to Stripe metrics instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.id} className="glass-card p-8 rounded-xl flex flex-col justify-between min-h-[260px] border border-glass-border">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] text-white/50 bg-white/5 px-2.5 py-1 rounded border border-white/10 uppercase font-mono">
                    {f.badge}
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-white mb-2">{f.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{f.desc}</p>
              </div>
              <button 
                onClick={() => {
                  if (f.id === 'dashboard') onNavigate('dashboard');
                  else onNavigate('signup');
                }}
                className="mt-6 w-full py-2.5 rounded text-center font-label-md text-label-md border border-glass-border bg-white/5 text-white hover:bg-white/10 active:scale-95 transition-all"
              >
                {f.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="max-w-container-max mx-auto px-6 py-16 mb-20">
        <div className="glass-card rounded-xl p-4 border border-glass-border bg-black/40 backdrop-blur-2xl overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
          
          <div className="aspect-video w-full rounded-lg bg-zinc-900 overflow-hidden relative flex items-center justify-center border border-white/5">
            {/* Visual Simulator design */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
            <div className="relative text-center z-20 p-8">
              <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-6 shadow-2xl scale-100 group-hover:scale-110 transition-transform cursor-pointer" onClick={onOpenDemo}>
                <Play className="w-6 h-6 fill-black translate-x-0.5 text-black" />
              </div>
              <p className="font-display-lg text-headline-lg text-white mb-2">Interactive Dashboard Simulator</p>
              <p className="text-on-surface-variant text-sm max-w-md mx-auto">Click play to watch our 60-second visual presentation of the ChurnLens automated intelligence pipeline.</p>
            </div>
          </div>

          <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between mt-6 pt-4 border-t border-glass-border">
            <div>
              <p className="font-headline-md text-white text-base">Want a live custom evaluation?</p>
              <p className="text-on-surface-variant text-xs">Run a mock Stripe test or speak with data integrations engineers.</p>
            </div>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <button onClick={() => onNavigate('signup')} className="liquid-button font-label-md text-label-md px-6 py-2.5 rounded-full text-black">
                Interactive Demo
              </button>
              <button onClick={() => {
                const contactSec = document.getElementById('contact');
                contactSec?.scrollIntoView({ behavior: 'smooth' });
              }} className="secondary-glass-button px-6 py-2.5 rounded-full text-white font-label-md text-label-md">
                Book Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-container-max mx-auto px-6 py-20 mb-20 bg-black/20 rounded-2xl border border-glass-border">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-white mb-4">
            How It Works
          </h2>
          <p className="text-on-surface-variant max-w-xl mx-auto text-body-md">
            Integrate ChurnLens in under two minutes with these simple progressive layers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {howItWorks.map((h, idx) => (
            <div key={idx} className="flex flex-col justify-between h-full p-6 glass-card rounded-xl border border-glass-border relative bg-white/[0.01]">
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-4">{h.step}</span>
                <h3 className="font-headline-md text-lg text-white mb-2">{h.title}</h3>
                <p className="text-on-surface-variant text-xs leading-relaxed mb-6">{h.desc}</p>
              </div>
              <button 
                onClick={() => onNavigate('signup')} 
                className="w-full py-2 bg-white/5 hover:bg-white/10 text-white rounded text-xs font-label-md transition-all active:scale-95"
              >
                {h.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-container-max mx-auto px-6 py-20 mb-20 text-center">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-white mb-4">What Our Clients Say</h2>
          <p className="text-on-surface-variant max-w-md mx-auto text-sm">Hear how modern tech leaders recovered lost subscriptions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-card p-8 rounded-xl border border-glass-border text-left flex flex-col justify-between">
              <p className="font-body-md text-sm text-on-surface-variant italic mb-6 leading-relaxed">
                "{t.quote}"
              </p>
              <div>
                <p className="font-label-md text-white text-sm">{t.author}</p>
                <p className="text-xs text-on-surface-variant">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => onNavigate('signup')}
          className="secondary-glass-button px-8 py-3 rounded-full hover:bg-white/5 text-white font-label-md text-label-md"
        >
          Read Stories
        </button>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="max-w-container-max mx-auto px-6 py-20 mb-20">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-white mb-2">Flexible Clear Pricing</h2>
          <p className="text-on-surface-variant text-sm">All plans include our 14-day zero risk testing trial period.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Starter Plan */}
          <div className="glass-card p-8 rounded-xl border border-glass-border flex flex-col justify-between relative bg-black/20">
            <div>
              <p className="font-headline-md text-white text-xl">Starter</p>
              <p className="text-2xl font-light text-white my-4">$49<span className="text-xs text-on-surface-variant">/mo</span></p>
              <ul className="space-y-3 border-t border-glass-border pt-6 text-sm text-on-surface-variant">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Analyze up to 500 subscriptions</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Basic survey mapping</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Stripe standard webhooks</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Weekly report outputs</li>
              </ul>
            </div>
            <div className="mt-8">
              <button 
                onClick={() => onNavigate('signup')}
                className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-white font-label-md text-label-md border border-glass-border"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Pro Plan */}
          <div className="glass-card p-8 rounded-xl border-2 border-white flex flex-col justify-between relative bg-black/30">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black px-3 py-1 rounded text-[10px] font-mono tracking-widest uppercase">
              POPULAR
            </span>
            <div>
              <p className="font-headline-md text-white text-xl">Pro</p>
              <p className="text-2xl font-light text-white my-4">$149<span className="text-xs text-on-surface-variant">/mo</span></p>
              <ul className="space-y-3 border-t border-glass-border pt-6 text-sm text-on-surface-variant">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Analyze up to 2,500 subscriptions</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Advanced sentiment engine</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Multiple billing connectors</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Real-time active alerts</li>
              </ul>
            </div>
            <div className="mt-8">
              <button 
                onClick={() => onNavigate('signup')}
                className="w-full py-3 rounded-lg bg-white text-black hover:scale-[1.02] active:scale-95 transition-all font-label-md text-label-md"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="glass-card p-8 rounded-xl border border-glass-border flex flex-col justify-between relative bg-black/20">
            <div>
              <p className="font-headline-md text-white text-xl">Enterprise</p>
              <p className="text-2xl font-light text-white my-4">$499<span className="text-xs text-on-surface-variant">/mo</span></p>
              <ul className="space-y-3 border-t border-glass-border pt-6 text-sm text-on-surface-variant">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Unlimited subscriptions</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Enterprise Fraud Shields</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Gemini analysis pipelines</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-white" /> Win-back retention campaigns</li>
              </ul>
            </div>
            <div className="mt-8">
              <button 
                onClick={() => {
                  const contactSec = document.getElementById('contact');
                  contactSec?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-white font-label-md text-label-md border border-glass-border"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-6 py-20 mb-20">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-white mb-2">Frequently Asked Questions</h2>
          <p className="text-on-surface-variant text-sm">Everything you need to help manage active ChurnPlatform operations.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((f, idx) => (
            <div key={idx} className="glass-card rounded transition-all border border-glass-border overflow-hidden bg-white/[0.01]">
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-5 text-left font-label-md text-white flex justify-between items-center bg-transparent focus:outline-none"
              >
                <span>{f.q}</span>
                <span className="text-zinc-505 select-none">{activeFaq === idx ? '−' : '+'}</span>
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-5 pt-1 text-sm text-on-surface-variant leading-relaxed">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contract & Contact Support Form */}
      <section id="contact" className="max-w-xl mx-auto px-6 py-20 mb-20">
        <div className="text-center mb-12">
          <h2 className="font-headline-lg text-headline-lg text-white mb-2">Contact Integration Services</h2>
          <p className="text-on-surface-variant text-sm">Need help configuring security keys or custom domain webhooks?</p>
        </div>

        <div className="glass-card p-8 rounded-xl border border-glass-border bg-black/30">
          <form onSubmit={handleContactSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">Name</label>
              <input 
                type="text" 
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white transition-all"
                placeholder="Alex Rivera"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" 
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white transition-all"
                placeholder="alex@acme.com"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">Message</label>
              <textarea 
                rows={4}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white transition-all resize-none"
                placeholder="Describe your custom CRM setup or CSV export scheme..."
                required
              />
            </div>
            
            {contactSuccess && (
              <p className="text-xs text-green-400 font-mono bg-green-500/10 border border-green-500/20 p-3 rounded">
                ✓ {contactSuccess}
              </p>
            )}

            <button 
              type="submit"
              className="w-full py-4 text-center rounded-lg bg-white text-black font-label-md text-label-md hover:scale-[1.01] active:scale-95 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Churn Reduction CTA */}
      <section className="text-center py-24 px-6 border-t border-glass-border bg-black/40 backdrop-blur-md">
        <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-4">
          Reduce Churn With AI
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto mb-10 leading-relaxed">
          Unlock predictive intelligence, customer recovery logs, and secure checkout protections.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <button 
            onClick={() => onNavigate('signup')}
            className="liquid-button font-label-md text-label-md px-10 py-4 rounded-full text-black"
          >
            Start Free
          </button>
          <button 
            onClick={() => {
              const contactSec = document.getElementById('contact');
              contactSec?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="secondary-glass-button px-10 py-4 rounded-full text-white font-label-md text-label-md border border-glass-border"
          >
            Schedule Demo
          </button>
        </div>
      </section>
    </div>
  );
}
