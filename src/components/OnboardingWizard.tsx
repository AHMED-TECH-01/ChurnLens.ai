import React, { useState, useRef } from 'react';
import { 
  Building, 
  CreditCard, 
  Upload, 
  Users, 
  CheckCircle, 
  ShieldAlert,
  ArrowRight,
  Wifi,
  Sparkles,
  CloudLightning,
  AlertCircle
} from 'lucide-react';

interface OnboardingWizardProps {
  onComplete: () => void;
  user: any;
}

export default function OnboardingWizard({ onComplete, user }: OnboardingWizardProps) {
  const [step, setStep] = useState(1);
  
  // Billing Platforms state
  const [billingConnected, setBillingConnected] = useState<string | null>(null);
  
  // CSV Import State
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvUploaded, setCsvUploaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'completed'>('idle');
  
  // Team Invites State
  const [invites, setInvites] = useState<string[]>(['']);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleConnectBilling = (id: string) => {
    setBillingConnected(id);
    // Call server to trigger connection
    fetch('/api/integrations/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    })
    .then(() => {
      // Advance automatically or let user click next
      setTimeout(() => setStep(3), 600);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCsvFile(file);
      setSyncStatus('syncing');
      
      // Simulate real cloud sync mapping of cancellation records
      setTimeout(() => {
        setSyncStatus('completed');
        setCsvUploaded(true);
      }, 1500);
    }
  };

  const handleSyncAutomatically = () => {
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('completed');
    }, 1800);
  };

  const handleAddInviteField = () => {
    setInvites([...invites, '']);
  };

  const handleInviteChange = (index: number, val: string) => {
    const updated = [...invites];
    updated[index] = val;
    setInvites(updated);
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API registration calls for emails
    setStep(5);
  };

  const runAllDemos = () => {
    onComplete();
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-6">
      {/* Step Header */}
      <div className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          {[1,2,3,4,5].map((i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all ${
                i === step ? 'w-8 bg-white' : i < step ? 'w-4 bg-white/40' : 'w-4 bg-white/10'
              }`}
            />
          ))}
        </div>
        <span className="font-mono text-zinc-500 text-xs tracking-wider uppercase">Step {step} of 5</span>
      </div>

      {step === 1 && (
        <div className="text-center max-w-2xl mx-auto py-12 transition-all duration-300">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-8">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-display-lg text-display-lg-mobile md:text-5xl text-white mb-6">
            Welcome to ChurnLens, {user?.fullName || 'Alex'}
          </h1>
          <p className="font-body-lg text-on-surface-variant mb-12 max-w-xl mx-auto">
            Let's customize your subscription cancellation workspace. We'll link your payment databases, import historical reports, and activate automatic retention alerts.
          </p>

          <div className="flex justify-center gap-6">
            <button 
              id="wizard-welcome-continue"
              onClick={() => setStep(2)} 
              className="liquid-button font-label-md text-label-md px-10 py-4 rounded-full text-black"
            >
              Continue
            </button>
            <button 
              onClick={() => setStep(2)} 
              className="secondary-glass-button px-10 py-4 rounded-full text-white font-label-md text-label-md border border-glass-border"
            >
              Skip
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="transition-all duration-300">
          {/* Billing Platform Header */}
          <header className="text-center mb-16">
            <h1 className="font-display-lg text-display-lg-mobile md:text-5xl text-white mb-4 drop-shadow-2xl">
              Connect Your Billing Platform
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto text-base">
              Link your payment provider to start analyzing churn signals and unlock real-time revenue intelligence.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {/* Stripe */}
            <div className={`glass-card rounded-xl p-8 flex flex-col justify-between h-[340px] border transition-all ${
              billingConnected === 'stripe' ? 'border-green-400 bg-white/[0.05]' : 'border-glass-border bg-white/[0.01]'
            }`}>
              <div>
                <div className="w-12 h-12 mb-6 flex items-center justify-center bg-white/5 rounded-lg border border-white/10">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-headline-md text-xl text-white mb-2">Stripe</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  The gold standard for modern SaaS billing and subscription management.
                </p>
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <button 
                  onClick={() => handleConnectBilling('stripe')}
                  className="liquid-button w-full py-2.5 rounded-lg font-label-md text-label-md"
                >
                  {billingConnected === 'stripe' ? 'Connected ✓' : 'Connect'}
                </button>
                <button 
                  onClick={() => setStep(3)} 
                  className="secondary-glass-button w-full py-2.5 rounded-lg font-label-md text-label-md"
                >
                  Skip
                </button>
              </div>
            </div>

            {/* Paddle */}
            <div className={`glass-card rounded-xl p-8 flex flex-col justify-between h-[340px] border transition-all ${
              billingConnected === 'paddle' ? 'border-green-400 bg-white/[0.05]' : 'border-glass-border bg-white/[0.01]'
            }`}>
              <div>
                <div className="w-12 h-12 mb-6 flex items-center justify-center bg-white/5 rounded-lg border border-white/10">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-headline-md text-xl text-white mb-2">Paddle</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Comprehensive Merchant of Record for global tax and billing compliance.
                </p>
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <button 
                  onClick={() => handleConnectBilling('paddle')}
                  className="liquid-button w-full py-2.5 rounded-lg font-label-md text-label-md"
                >
                  Connect
                </button>
                <button 
                  onClick={() => setStep(3)} 
                  className="secondary-glass-button w-full py-2.5 rounded-lg font-label-md text-label-md"
                >
                  Skip
                </button>
              </div>
            </div>

            {/* Lemon Squeezy */}
            <div className={`glass-card rounded-xl p-8 flex flex-col justify-between h-[340px] border transition-all ${
              billingConnected === 'lemonsqueezy' ? 'border-green-400 bg-white/[0.05]' : 'border-glass-border bg-white/[0.01]'
            }`}>
              <div>
                <div className="w-12 h-12 mb-6 flex items-center justify-center bg-white/5 rounded-lg border border-white/10">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-headline-md text-xl text-white mb-2">Lemon Squeezy</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Effortless payments for digital products and software platforms.
                </p>
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <button 
                  onClick={() => handleConnectBilling('lemonsqueezy')}
                  className="liquid-button w-full py-2.5 rounded-lg font-label-md text-label-md"
                >
                  Connect
                </button>
                <button 
                  onClick={() => setStep(3)} 
                  className="secondary-glass-button w-full py-2.5 rounded-lg font-label-md text-label-md"
                >
                  Skip
                </button>
              </div>
            </div>

            {/* Chargebee */}
            <div className={`glass-card rounded-xl p-8 flex flex-col justify-between h-[340px] border transition-all ${
              billingConnected === 'chargebee' ? 'border-green-400 bg-white/[0.05]' : 'border-glass-border bg-white/[0.01]'
            }`}>
              <div>
                <div className="w-12 h-12 mb-6 flex items-center justify-center bg-white/5 rounded-lg border border-white/10">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-headline-md text-xl text-white mb-2">Chargebee</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Scalable subscription management for high-growth enterprise teams.
                </p>
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <button 
                  onClick={() => handleConnectBilling('chargebee')}
                  className="liquid-button w-full py-2.5 rounded-lg font-label-md text-label-md"
                >
                  Connect
                </button>
                <button 
                  onClick={() => setStep(3)} 
                  className="secondary-glass-button w-full py-2.5 rounded-lg font-label-md text-label-md"
                >
                  Skip
                </button>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="font-label-sm text-xs text-on-surface-variant">256-bit AES encryption enabled</span>
            </div>
            <p className="font-body-md text-sm text-on-surface-variant">
              Don't see your provider? <span className="text-white underline cursor-pointer">Contact our engineering team</span>
            </p>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="transition-all duration-300">
          {/* Import Data Header */}
          <header className="text-center mb-16">
            <h1 className="font-display-lg text-display-lg-mobile md:text-5xl text-white mb-4 drop-shadow-lg">Import Your Data</h1>
            <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto text-base">
              Bring your cancellation history into ChurnLens. Choose a method to securely ingest your customer churn data for instant analysis.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mx-auto mb-16">
            {/* Upload CSV */}
            <div className="glass-card p-10 rounded-xl flex flex-col items-start gap-6 border border-glass-border bg-white/[0.01]">
              <div className="w-14 h-14 rounded-lg bg-white/5 flex items-center justify-center border border-glass-border">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-headline-md text-white mb-2">Upload CSV</h3>
                <p className="text-on-surface-variant text-sm">Manual, one-time migration for historical datasets. Best for static exports from legacy tools.</p>
              </div>
              <div className="w-full space-y-4 py-4 border-y border-glass-border text-sm text-on-surface-variant">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-white" />
                  <p>Supports .csv, .xlsx, and .json</p>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-white" />
                  <p>Max file size up to 500MB</p>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-white" />
                  <p>Automatic column mapping</p>
                </div>
              </div>

              <input 
                type="file" 
                ref={fileInputRef}
                accept=".csv,.xlsx,.json"
                onChange={handleFileUpload}
                className="hidden" 
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-6 border-dashed border-2 border-white/20 hover:border-white/55 hover:bg-white/5 group transition-all rounded-lg flex flex-col items-center justify-center gap-2"
              >
                <Upload className="w-6 h-6 group-hover:scale-110 transition-all text-zinc-500" />
                <span className="font-label-md text-sm text-white">
                  {csvFile ? `Mapped: ${csvFile.name} ✓` : 'Drop file or click to browse'}
                </span>
              </button>
            </div>

            {/* Sync Automatically */}
            <div className="glass-card p-10 rounded-xl flex flex-col justify-between items-start gap-6 border border-glass-border bg-white/[0.01]">
              <div className="flex flex-col items-start gap-6">
                <div className="w-14 h-14 rounded-lg bg-white/5 flex items-center justify-center border border-glass-border">
                  <Wifi className="w-6 h-6 text-white animate-pulse" />
                </div>
                <div>
                  <h3 className="font-headline-md text-white mb-2">Sync Automatically</h3>
                  <p className="text-on-surface-variant text-sm font-light">Connect directly to your CRM or Billing provider for real-time churn monitoring and alerts.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full">
                  {['Stripe', 'Salesforce', 'HubSpot', 'Zendesk'].map((logo, i) => (
                    <div key={i} className="p-4 bg-white/5 border border-glass-border rounded-lg flex items-center justify-center font-mono text-xs text-zinc-500 font-medium">
                      {logo}
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full mt-6">
                <button 
                  onClick={handleSyncAutomatically}
                  className="w-full liquid-button py-4 rounded-lg text-black font-label-md flex items-center justify-center gap-2 group"
                >
                  {syncStatus === 'syncing' ? 'Syncing active data...' : syncStatus === 'completed' ? 'Synchronization Successful ✓' : 'Connect Integration'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-all text-black" />
                </button>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-on-surface-variant text-xs mb-8">
              Data is encrypted in transit and at rest using AES-256 standards. We never share your customer lists with third parties.
            </p>
            <div className="flex items-center justify-center gap-8">
              <div className="flex items-center gap-2 text-zinc-500">
                <ShieldAlert className="w-4 h-4 text-white" />
                <span className="text-xs font-mono uppercase tracking-wider">SOC2 COMPLIANT</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-500">
                <CheckCircle className="w-4 h-4 text-white" />
                <span className="text-xs font-mono uppercase tracking-wider">GDPR READY</span>
              </div>
            </div>

            <div className="mt-12 flex justify-center gap-4">
              <button onClick={() => setStep(4)} className="liquid-button font-label-md text-label-md px-10 py-3 rounded-full text-black">
                Continue Setup
              </button>
              <button onClick={() => setStep(4)} className="secondary-glass-button px-10 py-3 rounded-full text-white font-label-md text-label-md border border-glass-border">
                Skip
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="text-center max-w-md mx-auto py-12 transition-all duration-300">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-8 animate-[spin_8s_linear_infinite]">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-display-lg text-headline-lg text-white mb-2">Invite Members</h1>
          <p className="text-on-surface-variant text-sm mb-8">Invite integration executors or financial analysts to monitor active reports.</p>

          <form onSubmit={handleInviteSubmit} className="space-y-4 text-left">
            {invites.map((inv, idx) => (
              <div key={idx}>
                <input
                  type="email"
                  value={inv}
                  onChange={(e) => handleInviteChange(idx, e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white placeholder-zinc-650"
                  placeholder="name@team-domain.com"
                />
              </div>
            ))}

            <button 
              type="button" 
              onClick={handleAddInviteField}
              className="text-xs text-white/50 hover:text-white underline font-mono"
            >
              + Add another email
            </button>

            <div className="flex gap-4 pt-6">
              <button type="submit" className="liquid-button w-full py-3.5 rounded-lg text-black font-label-md">
                Invite Members
              </button>
              <button type="button" onClick={() => setStep(5)} className="secondary-glass-button w-full py-3.5 rounded-lg text-white font-label-md border border-glass-border">
                Skip
              </button>
            </div>
          </form>
        </div>
      )}

      {step === 5 && (
        <div className="text-center max-w-md mx-auto py-12 transition-all">
          <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h1 className="font-display-lg text-4xl text-white mb-4">You're All Set!</h1>
          <p className="font-body-lg text-on-surface-variant mb-12 text-sm leading-relaxed">
            Your billing models, team sync systems, and Gemini metrics are coordinated. Let's analyze customer health.
          </p>

          <button 
            id="wizard-finish-setup"
            onClick={runAllDemos}
            className="liquid-button font-label-md text-label-md px-10 py-4 rounded-full text-black w-full"
          >
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
