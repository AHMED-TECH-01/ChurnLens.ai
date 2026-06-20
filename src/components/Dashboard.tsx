import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingDown, 
  AlertTriangle, 
  ShieldCheck, 
  Settings, 
  Users, 
  Layers, 
  CreditCard, 
  FolderPlus, 
  ChevronRight, 
  RefreshCw, 
  Download, 
  CheckCircle, 
  MessageSquare, 
  Search, 
  AlertCircle, 
  Plus, 
  Filter, 
  ExternalLink,
  Lock,
  Mail,
  Sliders,
  Trash2,
  ChevronLeft,
  FileSpreadsheet,
  Sparkles
} from 'lucide-react';
import { CustomerCancellation, RefundItem, ChurnPrediction, APIKey, TeamMember, FeatureFlag } from '../types';

interface DashboardProps {
  onLogout: () => void;
  user: any;
}

export default function Dashboard({ onLogout, user }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'ai-analysis' | 'cancellations' | 'refunds' | 'churn-prediction' | 'customer-detail' | 'reports' | 'integrations' | 'billing' | 'settings' | 'admin'>('overview');
  
  // Dynamic API metrics state
  const [stats, setStats] = useState({
    totalSubscriptions: 4210,
    churnRate: '2.14%',
    refundRate: '2.40%',
    revenueLost: 16500,
    aiScore: 81
  });
  
  // Lists
  const [cancellations, setCancellations] = useState<CustomerCancellation[]>([]);
  const [refunds, setRefunds] = useState<RefundItem[]>([]);
  const [predictions, setPredictions] = useState<ChurnPrediction[]>([]);
  
  // Selected single entities for detail pages
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerCancellation | null>(null);
  
  // Loading & states
  const [loading, setLoading] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  
  // Dynamic cancellation adding state (simulating Stripe connection / customer inputs)
  const [newSurveyName, setNewSurveyName] = useState('');
  const [newSurveyEmail, setNewSurveyEmail] = useState('');
  const [newSurveyReason, setNewSurveyReason] = useState('');
  const [newSurveyPlan, setNewSurveyPlan] = useState('Enterprise Tier');
  const [newSurveyAmount, setNewSurveyAmount] = useState('149');
  const [addingSurvey, setAddingSurvey] = useState(false);

  // Settings Sub-Tabs
  const [settingsTab, setSettingsTab] = useState<'profile' | 'organization' | 'notifications' | 'api-keys' | 'security'>('profile');
  const [apiKeys, setApiKeys] = useState<APIKey[]>([]);
  const [newApiKeyLabel, setNewApiKeyLabel] = useState('');
  const [profileForm, setProfileForm] = useState({ fullName: user?.fullName || '', company: user?.company || '', email: user?.email || '', plan: user?.plan || 'Enterprise' });

  // Integrations toggling list
  const [integrations, setIntegrations] = useState<any[]>([]);

  // Admin section
  const [featureFlags, setFeatureFlags] = useState<FeatureFlag[]>([]);
  const [suspendStates, setSuspendStates] = useState<Record<string, boolean>>({});

  // Fetch initial API logs
  const fetchData = async () => {
    setLoading(true);
    try {
      const statsRes = await fetch('/api/stats');
      const statsData = await statsRes.json();
      setStats(statsData);

      const cancelRes = await fetch('/api/cancellations');
      const cancelData = await cancelRes.json();
      setCancellations(cancelData.cancellations);
      if (cancelData.cancellations.length > 0 && !selectedCustomer) {
        setSelectedCustomer(cancelData.cancellations[0]);
      }

      const refundRes = await fetch('/api/refunds');
      const refundData = await refundRes.json();
      setRefunds(refundData.refunds);

      const predRes = await fetch('/api/predictions');
      const predData = await predRes.json();
      setPredictions(predData.predictions);

      const keyRes = await fetch('/api/apikeys');
      const keyData = await keyRes.json();
      setApiKeys(keyData.apiKeys);

      const intRes = await fetch('/api/integrations');
      const intData = await intRes.json();
      setIntegrations(intData.integrations);

      const adminRes = await fetch('/api/admin/data');
      const adminData = await adminRes.json();
      setFeatureFlags(adminData.featureFlags);

    } catch (e) {
      console.error('Error fetching dashboard states:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefresh = () => {
    setFeedbackMsg('Refreshing live payment records...');
    fetchData().then(() => {
      setTimeout(() => setFeedbackMsg(''), 1500);
    });
  };

  const handleRunAIAnalysis = async () => {
    setFeedbackMsg('Gemini 3.5 AI is auditing all active records...');
    try {
      const response = await fetch('/api/cancellations/analyze-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        setCancellations(data.cancellations);
        if (selectedCustomer) {
          const updated = data.cancellations.find((c: any) => c.id === selectedCustomer.id);
          if (updated) setSelectedCustomer(updated);
        }
        setFeedbackMsg(`Successfully analyzed ${data.analyzedCount} outstanding logs via Gemini.`);
      }
    } catch (e) {
      setFeedbackMsg('Failed to reach Gemini analysis endpoint.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 3000);
    }
  };

  // Add Dynamic Cancellation note
  const handleAddNote = async (id: string, noteText: string) => {
    try {
      const response = await fetch('/api/cancellations/note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, note: noteText })
      });
      const data = await response.json();
      if (data.success) {
        setCancellations(data.cancellations);
        const updated = data.cancellations.find((c: any) => c.id === id);
        if (updated) setSelectedCustomer(updated);
        setFeedbackMsg('Executive workspace note saved successfully.');
      }
    } catch (e) {
      setFeedbackMsg('Error saving notes.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 2000);
    }
  };

  // Toggle Resolve State
  const handleToggleResolve = async (id: string, currentResolved: boolean) => {
    try {
      const response = await fetch('/api/cancellations/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, resolved: !currentResolved })
      });
      const data = await response.json();
      if (data.success) {
        setCancellations(data.cancellations);
        const updated = data.cancellations.find((c: any) => c.id === id);
        if (updated) setSelectedCustomer(updated);
        setFeedbackMsg(`Record marked as ${!currentResolved ? 'Resolved' : 'Active'}.`);
      }
    } catch (e) {
      setFeedbackMsg('Error updating resolution state.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 2000);
    }
  };

  // Trigger Dynamic Simulation cancellation add (Gemini analyzing instantly)
  const handleAddCancellationSurvey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSurveyName || !newSurveyReason) return;
    setFeedbackMsg('Submitting customer survey and generating Gemini classification...');
    setAddingSurvey(false);

    try {
      const response = await fetch('/api/cancellations/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newSurveyName,
          email: newSurveyEmail,
          plan: newSurveyPlan,
          amount: newSurveyAmount,
          reason: newSurveyReason
        })
      });
      const data = await response.json();
      if (data.success) {
        setCancellations(prev => [data.cancellation, ...prev]);
        setSelectedCustomer(data.cancellation);
        setNewSurveyName('');
        setNewSurveyEmail('');
        setNewSurveyReason('');
        setFeedbackMsg('Customer cancellation recorded! Gemini analyzed sentiment & category.');
        // Update global numbers
        const statsRes = await fetch('/api/stats');
        const statsData = await statsRes.json();
        setStats(statsData);
      }
    } catch (err) {
      setFeedbackMsg('Failed to process cancel feedback.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 3000);
    }
  };

  // Active Fraud scanner
  const handleAnalyzeRefunds = async () => {
    setFeedbackMsg('Auditing payment logs for refund cluster anomalies...');
    try {
      const response = await fetch('/api/refunds/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        setRefunds(data.refunds);
        setFeedbackMsg('Fraud Shield scanning detected 1 rapid-cycle high-risk anomaly!');
      }
    } catch (err) {
      setFeedbackMsg('Refund intelligence scan failed.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 4000);
    }
  };

  // Predict churn outreaches
  const handleContactCustomerPrediction = async (id: string) => {
    try {
      const response = await fetch('/api/predictions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await response.json();
      if (data.success) {
        setPredictions(data.predictions);
        setFeedbackMsg('Outreach playbook sent. Churn risk updated!');
      }
    } catch (e) {
      setFeedbackMsg('Outreach failed.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 2000);
    }
  };

  // Toggle integrations
  const handleToggleIntegration = async (id: string) => {
    try {
      const response = await fetch('/api/integrations/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await response.json();
      if (data.success) {
        setIntegrations(data.integrations);
        setFeedbackMsg(`${id.toUpperCase()} connection updated.`);
      }
    } catch (e) {
      setFeedbackMsg('Failed to disconnect/connect integration.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 1500);
    }
  };

  // Settings profiles updates
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/settings/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileForm)
      });
      const data = await response.json();
      if (data.success) {
        setFeedbackMsg('SaaS organizational workspace parameters saved successfully.');
      }
    } catch (e) {
      setFeedbackMsg('Error saving profile settings.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 2000);
    }
  };

  // Upgrade Plan
  const handleUpgradePlan = async (targetPlan: 'Starter' | 'Pro' | 'Enterprise') => {
    try {
      const response = await fetch('/api/billing/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: targetPlan })
      });
      const data = await response.json();
      if (data.success) {
        setProfileForm(prev => ({ ...prev, plan: targetPlan }));
        setFeedbackMsg(`Upgraded plan successfully to ${targetPlan}! Invoice issued.`);
      }
    } catch (e) {
      setFeedbackMsg('Error changing plan.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 2500);
    }
  };

  // API Key operations
  const handleGenerateApiKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApiKeyLabel) return;
    try {
      const response = await fetch('/api/apikeys/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ label: newApiKeyLabel })
      });
      const data = await response.json();
      if (data.success) {
        setApiKeys(data.apiKeys);
        setNewApiKeyLabel('');
        setFeedbackMsg('Live API key generated successfully!');
      }
    } catch (e) {
      setFeedbackMsg('Error generating key.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 2000);
    }
  };

  const handleRevokeApiKey = async (id: string) => {
    try {
      const response = await fetch('/api/apikeys/revoke', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await response.json();
      if (data.success) {
        setApiKeys(data.apiKeys);
        setFeedbackMsg('API Key revoked.');
      }
    } catch (e) {
      setFeedbackMsg('Error revoking.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 1500);
    }
  };

  // Toggle Admin Flags
  const handleToggleFlag = async (id: string) => {
    try {
      const response = await fetch('/api/admin/flag/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await response.json();
      if (data.success) {
        setFeatureFlags(data.featureFlags);
        setFeedbackMsg('Admin system parameter toggled.');
      }
    } catch (e) {
      setFeedbackMsg('Flag modulation error.');
    } finally {
      setTimeout(() => setFeedbackMsg(''), 1500);
    }
  };

  // Custom visual metrics calculators
  const resolvedCount = cancellations.filter(c => c.resolved).length;
  const activeCount = cancellations.filter(c => !c.resolved).length;

  return (
    <div className="w-full min-h-screen flex flex-col md:flex-row relative">
      {/* Sidebar navigation pill */}
      <nav className="w-full md:w-[260px] border-r border-glass-border bg-glass-fill backdrop-blur-[30px] flex flex-col p-6 text-sm z-30">
        <div className="mb-10 flex justify-between items-center">
          <span className="font-display-lg text-2xl text-white tracking-widest uppercase">ChurnLens</span>
          <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded font-mono text-white/50">SaaS</span>
        </div>

        <div className="space-y-1.5 flex-1 select-none">
          <button 
            id="tab-overview"
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'overview' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4.5 h-4.5" />
            Overview
          </button>

          <button 
            id="tab-ai-analysis"
            onClick={() => setActiveTab('ai-analysis')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'ai-analysis' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <Layers className="w-4.5 h-4.5 animate-pulse" />
            AI Analysis
          </button>

          <button 
            id="tab-cancellations"
            onClick={() => setActiveTab('cancellations')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'cancellations' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <TrendingDown className="w-4.5 h-4.5" />
            Cancellations
          </button>

          <button 
            id="tab-refunds"
            onClick={() => setActiveTab('refunds')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'refunds' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4.5 h-4.5" />
            Refunds
          </button>

          <button 
            id="tab-churn-prediction"
            onClick={() => setActiveTab('churn-prediction')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'churn-prediction' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <AlertTriangle className="w-4.5 h-4.5" />
            Predictions
          </button>

          <button 
            id="tab-customer-detail"
            onClick={() => setActiveTab('customer-detail')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'customer-detail' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <FolderPlus className="w-4.5 h-4.5" />
            Profiles
          </button>

          <button 
            id="tab-reports"
            onClick={() => setActiveTab('reports')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'reports' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-4.5 h-4.5" />
            Reports
          </button>

          <button 
            id="tab-integrations"
            onClick={() => setActiveTab('integrations')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'integrations' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <ExternalLink className="w-4.5 h-4.5" />
            Integrations
          </button>

          <button 
            id="tab-billing"
            onClick={() => setActiveTab('billing')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'billing' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <CreditCard className="w-4.5 h-4.5" />
            Billing Plan
          </button>

          <button 
            id="tab-settings"
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors ${
              activeTab === 'settings' ? 'bg-white text-black font-semibold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
            }`}
          >
            <Settings className="w-4.5 h-4.5" />
            Settings
          </button>

          {profileForm.plan === 'Enterprise' && (
            <button 
              id="tab-admin"
              onClick={() => setActiveTab('admin')}
              className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-colors border border-dashed border-white/20 mt-6 ${
                activeTab === 'admin' ? 'bg-white text-black font-semibold' : 'text-zinc-500 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Sliders className="w-4.5 h-4.5" />
              Admin Panel
            </button>
          )}
        </div>

        {/* Workspace Owner badge */}
        <div className="mt-8 pt-8 border-t border-glass-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-mono text-white text-xs">
              AR
            </div>
            <div>
              <p className="text-sm font-semibold text-white leading-none">{profileForm.fullName || 'Alex Rivera'}</p>
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono mt-1">{profileForm.plan} Workspace</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full py-1.5 rounded bg-zinc-900 border border-glass-border hover:bg-white/5 text-[11px] font-mono text-on-surface-variant transition-all hover:text-white uppercase tracking-wider"
          >
            Logout session
          </button>
        </div>
      </nav>

      {/* Main workspace container */}
      <main className="flex-1 p-6 md:p-10 max-w-container-max mx-auto w-full z-10 overflow-y-auto">
        {/* Floating feedback alert */}
        {feedbackMsg && (
          <div className="fixed top-24 right-10 bg-[#161616] border border-white/20 text-xs font-mono text-white p-4 rounded-lg shadow-2xl z-50 flex items-center gap-3 animate-bounce">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            {feedbackMsg}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="font-display-lg text-4xl text-white">Overview Workspace</h1>
                <p className="text-on-surface-variant text-xs mt-1">Live synchronized customer metadata, churn rates, and survival coordinates.</p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={handleRefresh}
                  className="px-4 py-2 font-mono text-xs border border-glass-border rounded hover:bg-white/5 text-white flex items-center gap-2 transition-all active:scale-95"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh logs
                </button>
                <button 
                  onClick={() => alert('Exporting complete Stripe event telemetry logs...')}
                  className="px-4 py-2 font-mono text-xs border border-glass-border rounded hover:bg-white/5 text-white flex items-center gap-2 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              </div>
            </div>

            {/* Metric Widgets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="glass-card p-6 rounded border border-glass-border bg-white/[0.01]">
                <p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">Total Subscriptions</p>
                <p className="text-3xl font-light text-white mt-3">{stats.totalSubscriptions}</p>
                <p className="text-[10px] text-green-400 font-mono mt-1">+1.2% this month</p>
              </div>

              <div className="glass-card p-6 rounded border border-glass-border bg-white/[0.01]">
                <p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">Active Churn Rate</p>
                <p className="text-3xl font-light text-white mt-3">{stats.churnRate}</p>
                <p className="text-[10px] text-red-400 font-mono mt-1">-0.4% from last quarter</p>
              </div>

              <div className="glass-card p-6 rounded border border-glass-border bg-white/[0.01]">
                <p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">Global Refund Rate</p>
                <p className="text-3xl font-light text-white mt-3">{stats.refundRate}</p>
                <p className="text-[10px] text-green-400 font-mono mt-1">-0.8% vs last month</p>
              </div>

              <div className="glass-card p-6 rounded border border-glass-border bg-white/[0.01]">
                <p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">Lost Revenue</p>
                <p className="text-3xl font-light text-white mt-3">${stats.revenueLost.toLocaleString()}</p>
                <p className="text-[10px] text-zinc-500 font-mono mt-1">Stripe, Paddle combined</p>
              </div>

              <div className="glass-card p-6 rounded border border-glass-border bg-white/[0.02]">
                <p className="text-xs text-zinc-300 font-mono uppercase tracking-wider">Average Risk Score</p>
                <p className="text-3xl font-light text-white mt-3">{stats.aiScore}/100</p>
                <p className="text-[10px] text-red-400 font-mono mt-1">Calculated via Gemini AI</p>
              </div>
            </div>

            {/* Quick Actions & Recent list */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Highlight recent cancels */}
              <div className="lg:col-span-8 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-headline-md text-white text-lg">Active Cancellation Surveys</h3>
                  <button onClick={() => setActiveTab('cancellations')} className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1 bg-transparent">
                    View active explorer
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {cancellations.slice(0, 3).map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => { setSelectedCustomer(item); setActiveTab('customer-detail'); }}
                      className="p-5 bg-white/5 hover:bg-white/10 rounded transition-all cursor-pointer border border-glass-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-white text-sm">{item.name}</span>
                          <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-zinc-400 font-mono">{item.plan}</span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-2 line-clamp-1 italic">"{item.reason}"</p>
                      </div>
                      <div className="text-right flex items-center gap-5">
                        <div>
                          <span className="text-xs text-zinc-500 block font-mono">RETENTION RISK</span>
                          <span className={`text-xs font-mono font-bold ${
                            item.riskScore > 80 ? 'text-red-400' : 'text-yellow-400'
                          }`}>{item.riskScore}%</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Churn predictions widget */}
              <div className="lg:col-span-4 glass-card p-8 rounded border border-glass-border bg-white/[0.01] flex flex-col justify-between">
                <div>
                  <h3 className="font-headline-md text-white text-lg mb-6">Pre-Emptive Warnings</h3>
                  <div className="space-y-5">
                    {predictions.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex justify-between items-center pb-4 border-b border-white/5">
                        <div>
                          <p className="text-xs font-semibold text-white leading-none">{item.customerName}</p>
                          <p className="text-[10px] text-zinc-500 font-mono mt-1">Plan: {item.plan}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono block text-red-400">{item.riskPercent}% Risk</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab('churn-prediction')}
                  className="mt-6 w-full py-3 rounded text-center border border-glass-border hover:bg-white/5 text-white font-label-md text-xs"
                >
                  Open Churn Predictions
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI ANALYSIS */}
        {activeTab === 'ai-analysis' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="font-display-lg text-4xl text-white">AI Cancellation Analysis</h1>
                <p className="text-on-surface-variant text-xs mt-1">Automated classification, volume buckets, and customer sentiment ratios computed via Gemini.</p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={handleRunAIAnalysis}
                  className="px-5 py-2.5 rounded-full bg-white text-black font-label-md text-xs hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Run Gemini Audit
                </button>
              </div>
            </div>

            {/* AI Insights banner */}
            <div className="glass-card p-8 rounded border border-glass-border bg-white/[0.02] flex items-center gap-6">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-white text-sm">Gemini AI Executive Summary</p>
                <p className="text-xs text-on-surface-variant leading-relaxed mt-1">
                  Budget Cuts and "Competitor Switching" represent 54% of this week's active cancellation volume. Customers expressing "Poor Onboarding" have the highest recovery rate if outreach playbooks are executed within 24 hours.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Category charts list */}
              <div className="lg:col-span-8 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <h3 className="font-headline-md text-white text-lg mb-8">Cancellation Reasons Breakdown</h3>
                <div className="space-y-6">
                  {[
                    { label: 'Bad Pricing Perception / Budget', percent: 45, color: 'bg-white' },
                    { label: 'Feature Dissatisfaction', percent: 25, color: 'bg-zinc-400' },
                    { label: 'Competitor Switching', percent: 18, color: 'bg-zinc-500' },
                    { label: 'Poor Onboarding / Documentation', percent: 12, color: 'bg-zinc-600' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-white font-medium">{item.label}</span>
                        <span className="text-zinc-500">{item.percent}% Volume</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sentiment trend meter */}
              <div className="lg:col-span-4 glass-card p-8 rounded border border-glass-border bg-white/[0.01] flex flex-col justify-between">
                <div>
                  <h3 className="font-headline-md text-white text-lg mb-8">Sentiment Dispersion</h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-zinc-500">FRUSTRATED (Negative)</span>
                      <span className="text-xs font-mono text-red-400">64%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-zinc-500">CONSTRUCTIVE (Neutral)</span>
                      <span className="text-xs font-mono text-white">28%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-zinc-500">APPRECIATIVE (Positive)</span>
                      <span className="text-xs font-mono text-green-400">8%</span>
                    </div>
                  </div>
                </div>
                <div className="pt-8 border-t border-white/5 text-center">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Dynamic Industry Average Benchmark</p>
                  <p className="text-xl font-light text-white mt-1">A+ Churn Security rating</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CANCELLATIONS */}
        {activeTab === 'cancellations' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="font-display-lg text-4xl text-white">Cancellation Explorer</h1>
                <p className="text-on-surface-variant text-xs mt-1">Perform deep audits, execute Win-Back outreach programs, and configure dynamic cancel Surveys.</p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setAddingSurvey(true)}
                  className="px-5 py-2.5 bg-white text-black rounded-full text-xs font-label-md flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
                >
                  <Plus className="w-4.5 h-4.5 text-black" />
                  Log Cancellation Manual
                </button>
              </div>
            </div>

            {/* Simulated stripes connect adding zone modal */}
            {addingSurvey && (
              <div className="p-8 border-2 border-white rounded-lg bg-black/80 backdrop-blur-3xl space-y-6 max-w-xl mx-auto">
                <h3 className="font-display-lg text-2xl text-white">Record Passive Survey Feedback</h3>
                <form onSubmit={handleAddCancellationSurvey} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2">Company / Customer</label>
                      <input 
                        type="text" 
                        required
                        value={newSurveyName}
                        onChange={(e) => setNewSurveyName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-glass-border rounded text-white text-sm focus:outline-none"
                        placeholder="LexCorp Industries"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2">Email Address</label>
                      <input 
                        type="email" 
                        value={newSurveyEmail}
                        onChange={(e) => setNewSurveyEmail(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-glass-border rounded text-white text-sm focus:outline-none"
                        placeholder="finance@lexcorp.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2">Subscribed Plan</label>
                      <input 
                        type="text" 
                        value={newSurveyPlan}
                        onChange={(e) => setNewSurveyPlan(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-glass-border rounded text-white text-sm focus:outline-none"
                        placeholder="SaaS Pro Monthly"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2">Monthly Deal Amount ($)</label>
                      <input 
                        type="number" 
                        value={newSurveyAmount}
                        onChange={(e) => setNewSurveyAmount(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-glass-border rounded text-white text-sm focus:outline-none"
                        placeholder="149"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2">Reason (Feedback Quote)</label>
                    <textarea 
                      rows={3}
                      required
                      value={newSurveyReason}
                      onChange={(e) => setNewSurveyReason(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white/5 border border-glass-border rounded text-white text-sm focus:outline-none resize-none"
                      placeholder="We had to offload because of expensive licensing, alternative packages represent higher ROI value..."
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button type="submit" className="liquid-button w-full py-3 rounded text-black font-label-md">
                      Analyze With Gemini API
                    </button>
                    <button type="button" onClick={() => setAddingSurvey(false)} className="secondary-glass-button w-full py-3 rounded text-white font-label-md border border-glass-border">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Cancellations Table layout */}
            <div className="glass-card rounded border border-glass-border bg-white/[0.01] overflow-hidden">
              <div className="p-6 border-b border-white/5 flex flex-wrap justify-between items-center gap-4">
                <p className="text-sm font-semibold text-white">Sync queue: {cancellations.length} total events</p>
                <div className="flex gap-4">
                  <span className="text-xs font-mono text-zinc-400 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-400 animate-ping"></span>
                    {activeCount} active
                  </span>
                  <span className="text-xs font-mono text-zinc-500 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    {resolvedCount} resolved
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/[0.02] text-zinc-500 font-mono uppercase tracking-widest text-[10px]">
                      <th className="p-5">Customer</th>
                      <th className="p-5">SaaS Plan</th>
                      <th className="p-5">Complaints Classification</th>
                      <th className="p-5">Gemini Category</th>
                      <th className="p-5">Risk Factor</th>
                      <th className="p-5 text-right font-mono">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cancellations.map((item) => (
                      <tr 
                        key={item.id} 
                        className={`border-b border-white/5 hover:bg-white/[0.03] transition-colors cursor-pointer ${
                          item.resolved ? 'opacity-55' : ''
                        }`}
                        onClick={() => { setSelectedCustomer(item); setActiveTab('customer-detail'); }}
                      >
                        <td className="p-5">
                          <p className="font-semibold text-white leading-none">{item.name}</p>
                          <p className="text-[10px] text-zinc-500 mt-1">{item.email}</p>
                        </td>
                        <td className="p-5">
                          <p className="text-white font-medium">{item.plan}</p>
                          <p className="text-[10px] text-zinc-500 mt-1">${item.amount}/mo</p>
                        </td>
                        <td className="p-5 max-w-sm truncate text-on-surface-variant font-light italic">
                          "{item.reason}"
                        </td>
                        <td className="p-5">
                          <span className={`px-2.5 py-1 rounded text-[10px] font-mono border ${
                            item.aiCategory === 'Bad Pricing Perception' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                            item.aiCategory === 'Poor Onboarding' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                            item.aiCategory === 'Competitor Switching' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                            'bg-zinc-500/10 border-zinc-500/20 text-zinc-400'
                          }`}>
                            {item.aiCategory}
                          </span>
                        </td>
                        <td className="p-5">
                          <span className={`font-mono font-bold ${
                            item.riskScore > 80 ? 'text-red-400' : 'text-yellow-400'
                          }`}>{item.riskScore}%</span>
                        </td>
                        <td className="p-5 text-right" onClick={(e) => e.stopPropagation()}>
                          <button 
                            onClick={() => { setSelectedCustomer(item); setActiveTab('customer-detail'); }}
                            className="px-3.5 py-1.5 rounded bg-zinc-900 border border-white/10 hover:bg-white/10 text-white font-mono text-[10px] uppercase font-bold"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: REFUNDS */}
        {activeTab === 'refunds' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="font-display-lg text-4xl text-white">Refund Intelligence</h1>
                <p className="text-on-surface-variant text-xs mt-1">Country IP mismatches, billing patterns, rapid cycle protection systems, and live automated fraud blockers.</p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => alert('Downloading refund analytics report PDF...')}
                  className="px-4 py-2 font-mono text-xs border border-glass-border rounded hover:bg-white/5 text-white flex items-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download Report
                </button>
                <button 
                  onClick={handleAnalyzeRefunds}
                  className="px-5 py-2.5 rounded-full bg-white text-black font-label-md text-xs hover:scale-105 active:scale-95 transition-all outline-none"
                >
                  Analyze Refunds
                </button>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-4 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">Global Refund Rate</p>
                <p className="text-3xl font-light text-white mt-4">{stats.refundRate}</p>
                <p className="text-[10px] text-green-400 mt-1 font-mono">✓ -0.8% vs last month</p>
              </div>

              <div className="md:col-span-8 glass-card p-8 rounded border border-glass-border bg-white/[0.01] flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-on-surface-variant font-mono">Active Fraud Protection Status</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                      <p className="text-lg font-semibold text-white">Shield Guard Online</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-on-surface-variant font-mono">Prevented Loss Today</p>
                    <p className="text-lg font-semibold text-white">$12,450.00</p>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <div className="p-3 bg-white/5 border border-glass-border rounded">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Bypassed</p>
                    <p className="text-sm font-semibold text-white">0.02%</p>
                  </div>
                  <div className="p-3 bg-white/5 border border-glass-border rounded">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Suspicious Flags</p>
                    <p className="text-sm font-semibold text-white">14</p>
                  </div>
                  <div className="p-3 bg-white/5 border border-glass-border rounded">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Auto-Blocked</p>
                    <p className="text-sm font-semibold text-white">128 accounts</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Layout split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Reason list */}
              <div className="lg:col-span-7 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <h3 className="font-headline-md text-white text-lg mb-6">Refund Reasons Aggregate</h3>
                <div className="space-y-6">
                  {[
                    { label: 'Product Not as Described', percent: 42 },
                    { label: 'Accidental Purchase', percent: 28 },
                    { label: 'Technical Issues', percent: 15 },
                    { label: 'Other', percent: 15 }
                  ].map((r, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-white font-medium">{r.label}</span>
                        <span className="text-zinc-500">{r.percent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: `${r.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Anomalies and flags */}
              <div className="lg:col-span-5 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <h3 className="font-headline-md text-white text-lg mb-6">Recent Anomalies</h3>
                <div className="space-y-4">
                  {refunds.slice(0, 3).map((item) => (
                    <div key={item.id} className="p-4 bg-white/5 border border-glass-border rounded hover:border-red-400/20 transition-all">
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-xs font-semibold text-white leading-none">{item.customerName}</p>
                        {item.fraudRisk === 'high' ? (
                          <span className="text-[10px] text-red-400 font-mono uppercase bg-red-400/10 border border-red-400/20 px-1.5 py-0.5 rounded">High Risk</span>
                        ) : (
                          <span className="text-[10px] text-zinc-500 font-mono uppercase bg-white/5 border border-glass-border px-1.5 py-0.5 rounded">Low Risk</span>
                        )}
                      </div>
                      <p className="text-[10px] text-on-surface-variant mt-2">
                        {item.reason === 'fraud_script_abuse' ? 'Multiple rapid credit trials in under 12 minutes.' : 'Standard checkout complaint logs.'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Scan box */}
            <div className="p-12 border border-glass-border bg-white/[0.02] text-center rounded-lg min-h-[300px] flex flex-col justify-center items-center relative overflow-hidden">
              <span className="text-white/60 text-4xl block mb-4">✨</span>
              <h3 className="font-headline-md text-white text-xl mb-2">AI Deep Scan Pending</h3>
              <p className="text-on-surface-variant text-sm max-w-lg mb-6 text-center">Run an advanced algorithmic analysis across all transactional layers to uncover hidden churn vectors and fraudulent refund clusters.</p>
              <button 
                onClick={handleAnalyzeRefunds}
                className="liquid-button font-label-md text-xs px-8 py-3 rounded-full text-black flex items-center gap-2"
              >
                Initiate Global Scan
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: CHURN PREDICTIONS */}
        {activeTab === 'churn-prediction' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Header */}
            <div>
              <h1 className="font-display-lg text-4xl text-white">Churn Predictions</h1>
              <p className="text-on-surface-variant text-xs mt-1">Pre-emptive warning index calculated by matching live client Stripe event frequencies against complaints databases.</p>
            </div>

            <div className="glass-card rounded border border-glass-border bg-white/[0.01]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/[0.02] text-zinc-500 font-mono uppercase tracking-widest text-[10px]">
                      <th className="p-5">Customer Profile</th>
                      <th className="p-5">Current tier</th>
                      <th className="p-5">Predictive Churn Risk %</th>
                      <th className="p-5">Stripe Active Trend</th>
                      <th className="p-5">Tactical Playbook Recommendation</th>
                      <th className="p-5 text-right font-mono">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {predictions.map((p) => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="p-5">
                          <p className="font-semibold text-white leading-none">{p.customerName}</p>
                          <p className="text-[10px] text-zinc-500 mt-1">{p.email}</p>
                        </td>
                        <td className="p-5 text-white">{p.plan}</td>
                        <td className="p-5">
                          <span className={`font-mono text-xs font-bold ${
                            p.riskPercent > 80 ? 'text-red-400' : p.riskPercent > 50 ? 'text-yellow-400' : 'text-green-400'
                          }`}>{p.riskPercent}% Churn Risk</span>
                        </td>
                        <td className="p-5 font-mono text-zinc-500 font-medium">
                          {p.trend === 'increasing' ? '↗ Increasing' : '→ Stable'}
                        </td>
                        <td className="p-5 text-on-surface-variant max-w-sm italic">
                          {p.recommendation}
                        </td>
                        <td className="p-5 text-right">
                          <button 
                            onClick={() => handleContactCustomerPrediction(p.id)}
                            className="px-4 py-2 rounded bg-white text-black font-label-md font-semibold text-[10px] uppercase outline-none"
                          >
                            Execute play book
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: CUSTOMER DETAIL */}
        {activeTab === 'customer-detail' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Header / Navigate back */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setActiveTab('cancellations')}
                className="px-3.5 py-2 border border-glass-border hover:bg-white/5 rounded text-white flex items-center gap-2 text-xs font-mono"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
                Back to Explorer
              </button>
              <h1 className="font-display-lg text-4xl text-white">Customer Workspace</h1>
            </div>

            {selectedCustomer ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Column left: timeline & state details */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h2>{selectedCustomer.name}</h2>
                        <span className="text-xs text-zinc-500 block font-mono">{selectedCustomer.email}</span>
                      </div>
                      <span className={`px-3 py-1 text-xs font-semibold rounded font-mono border ${
                        selectedCustomer.resolved ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                      }`}>
                        {selectedCustomer.resolved ? 'Resolved ✓' : 'Active Churn alert'}
                      </span>
                    </div>

                    <div className="border-t border-white/5 pt-6 space-y-4">
                      <div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Customer surveys complaint statement</span>
                        <p className="text-sm text-white italic mt-2">"{selectedCustomer.reason}"</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 border border-glass-border rounded">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Gemini AI Category</span>
                          <span className="text-sm font-semibold text-white block mt-1">{selectedCustomer.aiCategory}</span>
                        </div>
                        <div className="p-4 bg-white/5 border border-glass-border rounded">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Calculated Risk Index</span>
                          <span className="text-sm font-semibold text-red-400 block mt-1">{selectedCustomer.riskScore}/100</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Operational Timeline */}
                  <div className="glass-card p-8 rounded border border-glass-border bg-[#0e0e0e]/40">
                    <h3 className="font-headline-md text-white text-base mb-6">Operational Event Timeline</h3>
                    <div className="space-y-6 text-xs text-on-surface-variant font-light leading-relaxed">
                      <div className="flex gap-4">
                        <div className="font-mono text-zinc-500 shrink-0">Today</div>
                        <div>
                          <p className="text-white font-semibold">Gemini AI model processed survey classification</p>
                          <p className="font-light">Sentiment resolved: {selectedCustomer.sentiment}. Suggested Playbook code mapped.</p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="font-mono text-zinc-500 shrink-0">Yest.</div>
                        <div>
                          <p className="text-white font-semibold">Stripe event issued: subscription_deleted</p>
                          <p className="font-light">Contracted tier {selectedCustomer.plan} terminated. AutoSurvey dispatched.</p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="font-mono text-zinc-500 shrink-0">12 Days ago</div>
                        <div>
                          <p className="text-white font-semibold">Stripe invoice issued: INV-9812</p>
                          <p className="font-light">Monthly amount ${selectedCustomer.amount} collected successfully.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column Right: Notes & playbooks executive actions */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="glass-card p-8 rounded border border-glass-border bg-[#0e0e0e]/20 text-center space-y-4">
                    <p className="text-xs font-mono text-blue-400 uppercase tracking-widest">TACTICAL WIN-BACK PLAYBOOK</p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {selectedCustomer.recommendation || 'Send standard win-back discount voucher code or guidance documentation.'}
                    </p>
                    <button 
                      onClick={() => alert(`Sending executive retention outreach playbook to ${selectedCustomer.email}`)}
                      className="liquid-button w-full py-2.5 rounded font-label-md text-xs text-black uppercase"
                    >
                      Execute Tactical Outreach
                    </button>
                  </div>

                  {/* Internal workspace note editor */}
                  <div className="glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                    <h4 className="font-headline-md text-white text-sm mb-4">Internal Workspace Notes</h4>
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        const txt = (e.currentTarget.elements.namedItem('note-area') as HTMLTextAreaElement).value;
                        handleAddNote(selectedCustomer.id, txt);
                      }}
                      className="space-y-4"
                    >
                      <textarea
                        name="note-area"
                        defaultValue={selectedCustomer.note || ''}
                        rows={3}
                        className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded text-white text-xs focus:outline-none focus:border-white resize-none"
                        placeholder="Add executive updates..."
                      />
                      <button 
                        type="submit"
                        className="w-full py-2.5 rounded border border-glass-border bg-zinc-950 hover:bg-zinc-900 text-white font-mono text-xs uppercase"
                      >
                        Save Workspace Note
                      </button>
                    </form>
                  </div>

                  {/* Quick toggle resolution status */}
                  <button 
                    onClick={() => handleToggleResolve(selectedCustomer.id, selectedCustomer.resolved)}
                    className="w-full py-3 bg-white text-black font-label-md rounded text-xs text-center hover:scale-[1.01] transition-all"
                  >
                    {selectedCustomer.resolved ? 'Re-open Active Alert' : 'Mark Customer Resolved'}
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-on-surface-variant text-sm">Select a cancellation record to view details.</p>
            )}
          </div>
        )}

        {/* TAB 7: REPORTS */}
        {activeTab === 'reports' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h1 className="font-display-lg text-4xl text-white">Reports</h1>
              <p className="text-on-surface-variant text-xs mt-1">Download monthly and weekly analytics charts, export full CSV logs, or dispatch executive update emails.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-white/5 border border-glass-border rounded flex flex-col justify-between h-[180px]">
                <div>
                  <h4 className="font-semibold text-white text-base">Weekly Summary PDF</h4>
                  <p className="text-zinc-500 text-xs mt-2">Perfect for executive briefings.</p>
                </div>
                <button onClick={() => alert('Weekly PDF issued')} className="text-left font-mono text-[10px] text-white hover:underline flex items-center gap-1 bg-transparent">
                  <Download className="w-3 h-3" />
                  Download
                </button>
              </div>

              <div className="p-6 bg-white/5 border border-glass-border rounded flex flex-col justify-between h-[180px]">
                <div>
                  <h4 className="font-semibold text-white text-base">Monthly Raw Data CSV</h4>
                  <p className="text-zinc-500 text-xs mt-2">All Stripe events with Gemini tags.</p>
                </div>
                <button onClick={() => alert('Monthly CSV issued')} className="text-left font-mono text-[10px] text-white hover:underline flex items-center gap-1 bg-transparent">
                  <Download className="w-3 h-3" />
                  Download
                </button>
              </div>

              <div className="p-6 bg-white/5 border border-glass-border rounded flex flex-col justify-between h-[180px]">
                <div>
                  <h4 className="font-semibold text-white text-base">Annual Review</h4>
                  <p className="text-zinc-500 text-xs mt-2">Yearly overview churn analysis.</p>
                </div>
                <button onClick={() => alert('Annual PDF issued')} className="text-left font-mono text-[10px] text-white hover:underline flex items-center gap-1 bg-transparent">
                  <Download className="w-3 h-3" />
                  Download
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: INTEGRATIONS */}
        {activeTab === 'integrations' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h1 className="font-display-lg text-4xl text-white">Integrations</h1>
              <p className="text-on-surface-variant text-xs mt-1">Connect or mock secondary payment platforms and checkout systems.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {integrations.map((item) => (
                <div key={item.id} className="glass-card p-6 rounded border border-glass-border flex flex-col justify-between h-[280px]">
                  <div>
                    <h3 className="font-headline-md text-white text-base mb-2">{item.name}</h3>
                    <p className="text-zinc-500 text-xs leading-relaxed">{item.description}</p>
                    {item.connected && (
                      <div className="mt-4 p-2.5 bg-green-500/10 border border-green-500/20 rounded font-mono text-[10px] text-green-400">
                        Syncs: {item.syncsCount} | {item.lastSynced}
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => handleToggleIntegration(item.id)}
                    className={`w-full py-2.5 rounded font-label-md text-xs border transition-colors ${
                      item.connected ? 'bg-white text-black font-semibold' : 'bg-[#0a0a0a] text-white border-glass-border'
                    }`}
                  >
                    {item.connected ? 'Disconnect' : 'Connect Platform'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: BILLING */}
        {activeTab === 'billing' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h1 className="font-display-lg text-4xl text-white">Billing Plan</h1>
              <p className="text-on-surface-variant text-xs mt-1">Configure active tiers, upgrade billing parameters, and retrieve issued invoices.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Current Billing limit */}
              <div className="lg:col-span-4 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">CURRENT ACTIVE TIER</p>
                <p className="text-3xl font-light text-white my-3">{profileForm.plan}</p>
                <div className="border-t border-white/5 pt-4 text-xs space-y-3 font-light">
                  <p>Analyzed Limit: <span className="text-white font-mono font-bold">4,890 / 10,000</span></p>
                  <p>Invoices renewal: <span className="text-white font-mono font-bold">Monthly, 1st</span></p>
                </div>
              </div>

              {/* Invoices list */}
              <div className="lg:col-span-8 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <h3 className="font-headline-md text-white text-base mb-6">Recent Issued Invoices</h3>
                <div className="space-y-4 text-xs font-mono">
                  {[
                    { id: 'INV-4820', date: '2026-06-01', amount: 499.00, status: 'Paid' },
                    { id: 'INV-4510', date: '2026-05-01', amount: 499.00, status: 'Paid' },
                    { id: 'INV-4122', date: '2026-04-01', amount: 499.00, status: 'Paid' }
                  ].map((invoice, i) => (
                    <div key={i} className="flex justify-between items-center py-3 border-b border-white/5">
                      <div className="flex gap-6">
                        <span className="text-white font-semibold">{invoice.id}</span>
                        <span className="text-zinc-500 font-light">{invoice.date}</span>
                      </div>
                      <div className="flex gap-6 items-center">
                        <span className="text-white font-bold">${invoice.amount.toFixed(2)}</span>
                        <span className="text-green-400">Paid ✓</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Upgrade Option */}
            <div className="glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
              <h3 className="font-headline-md text-white text-lg mb-6">Modulate Workspace Limit Tiers</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { id: 'Starter', price: '$49/mo', desc: 'Up to 500 analyzed events' },
                  { id: 'Pro', price: '$149/mo', desc: 'Up to 2,500 analyzed events' },
                  { id: 'Enterprise', price: '$499/mo', desc: 'Unlimited tracked cancellations & Gemini access' }
                ].map((item) => (
                  <div key={item.id} className="p-6 bg-white/5 border border-glass-border rounded flex flex-col justify-between min-h-[160px]">
                    <div>
                      <p className="font-semibold text-white text-sm">{item.id} Plan</p>
                      <p className="text-zinc-500 text-xs mt-1">{item.desc}</p>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <p className="text-xs font-mono font-bold text-white">{item.price}</p>
                      <button 
                        onClick={() => handleUpgradePlan(item.id as any)}
                        disabled={profileForm.plan === item.id}
                        className={`px-3 py-1.5 rounded font-mono text-[10px] uppercase font-bold outline-none ${
                          profileForm.plan === item.id ? 'bg-white/5 text-zinc-500 cursor-not-allowed' : 'bg-white text-black'
                        }`}
                      >
                        {profileForm.plan === item.id ? 'Active' : 'Upgrade'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Settings Sub Header Menu block */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <h1 className="font-display-lg text-4xl text-white">System Settings</h1>
                <p className="text-zinc-500 text-xs mt-1">Configure profile coordinates, generate live API client keys, and manage organizational metrics.</p>
              </div>
              <div className="flex bg-white/5 p-1 rounded border border-glass-border select-none">
                {[
                  { id: 'profile', label: 'Profile' },
                  { id: 'api-keys', label: 'API Keys' },
                ].map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => setSettingsTab(sub.id as any)}
                    className={`px-4 py-1.5 rounded text-xs font-mono font-medium transition-colors ${
                      settingsTab === sub.id ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub View Profile */}
            {settingsTab === 'profile' && (
              <div className="glass-card p-10 rounded border border-glass-border max-w-xl bg-white/[0.01]">
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2">Full Workspace Owner Name</label>
                    <input 
                      type="text" 
                      value={profileForm.fullName}
                      onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2">Corporate Entity Domain</label>
                    <input 
                      type="text" 
                      value={profileForm.company}
                      onChange={(e) => setProfileForm({ ...profileForm, company: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2">Primary Session Contact Email</label>
                    <input 
                      type="email" 
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white transition-all"
                    />
                  </div>

                  <button type="submit" className="liquid-button font-label-md text-xs px-8 py-3 rounded-full text-black">
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {/* Sub View API Keys */}
            {settingsTab === 'api-keys' && (
              <div className="space-y-8 max-w-3xl">
                {/* Generate New Key */}
                <div className="glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                  <h3 className="font-headline-md text-white text-base mb-4">Generate Integration API Client Token</h3>
                  <form onSubmit={handleGenerateApiKey} className="flex gap-4">
                    <input 
                      type="text" 
                      required
                      value={newApiKeyLabel}
                      onChange={(e) => setNewApiKeyLabel(e.target.value)}
                      className="flex-1 px-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-xs focus:outline-none placeholder-zinc-600"
                      placeholder="e.g. Acme Webhook Collector"
                    />
                    <button type="submit" className="liquid-button px-8 rounded-lg text-black font-label-md text-xs">
                      Generate Key
                    </button>
                  </form>
                </div>

                {/* API Key list table */}
                <div className="glass-card rounded border border-glass-border bg-[#0e0e0e]/40 overflow-hidden">
                  <table className="w-full text-left text-xs text-on-surface-variant font-light">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/[0.01] text-zinc-500 font-mono uppercase tracking-widest text-[10px]">
                        <th className="p-4">Label</th>
                        <th className="p-4">Secret Endpoint Token</th>
                        <th className="p-4 font-mono">Issued Date</th>
                        <th className="p-4 text-right font-mono">Operations</th>
                      </tr>
                    </thead>
                    <tbody>
                      {apiKeys.map((k) => (
                        <tr key={k.id} className="border-b border-white/5 font-mono">
                          <td className="p-4 font-sans font-semibold text-white">{k.label}</td>
                          <td className="p-4">{k.key}</td>
                          <td className="p-4 text-xs">{k.created}</td>
                          <td className="p-4 text-right">
                            <button 
                              onClick={() => handleRevokeApiKey(k.id)}
                              className="px-2.5 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-mono"
                            >
                              Revoke Key
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 11: ADMIN PANEL */}
        {activeTab === 'admin' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h1 className="font-display-lg text-4xl text-white">Admin Operations Panel</h1>
              <p className="text-on-surface-variant text-xs mt-1">Configure global SaaS limits, modulate Active feature flag coordinates, and manage sandbox simulation profiles.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Feature flags management */}
              <div className="lg:col-span-6 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <h3 className="font-headline-md text-white text-base mb-6">Active Feature Flag Coordinates</h3>
                <div className="space-y-6">
                  {featureFlags.map((flag) => (
                    <div key={flag.id} className="flex justify-between items-center pb-4 border-b border-white/5">
                      <div>
                        <p className="text-xs font-semibold text-white leading-none">{flag.name}</p>
                        <p className="text-[10px] text-zinc-500 mt-1">{flag.description}</p>
                      </div>
                      <button 
                        onClick={() => handleToggleFlag(flag.id)}
                        className={`px-3 py-1.5 rounded font-mono text-[9px] uppercase font-bold outline-none border transition-colors ${
                          flag.enabled ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-white/5 border-white/10 text-zinc-500'
                        }`}
                      >
                        {flag.enabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* User list management sandbox */}
              <div className="lg:col-span-6 glass-card p-8 rounded border border-glass-border bg-white/[0.01]">
                <h3 className="font-headline-md text-white text-base mb-6">Live User Coordinates Management</h3>
                <div className="space-y-4">
                  {[
                    { email: user?.email || 'muhammadahmedrazartx@gmail.com', fullName: user?.fullName || 'Alex Rivera', role: 'Owner' },
                    { email: 'sarah.l@acme.com', fullName: 'Sarah Larson', role: 'Executive Manager' },
                    { email: 'hacker999@protonmail.com', fullName: 'John Script', role: 'Suspended Abuser' }
                  ].map((usr, idx) => (
                    <div key={idx} className="p-4 bg-white/5 rounded border border-glass-border flex justify-between items-center">
                      <div>
                        <p className="text-xs font-semibold text-white leading-none">{usr.fullName}</p>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1">{usr.email} | {usr.role}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            setSuspendStates(prev => ({ ...prev, [usr.email]: !prev[usr.email] }));
                            setFeedbackMsg(`User status updated for ${usr.fullName}`);
                            setTimeout(() => setFeedbackMsg(''), 1500);
                          }}
                          className={`px-2.5 py-1 rounded text-[10px] font-mono border ${
                            suspendStates[usr.email] ? 'bg-red-500/15 border-red-500/35 text-red-400' : 'bg-white/5 border-white/10 text-zinc-400'
                          }`}
                        >
                          {suspendStates[usr.email] ? 'Suspended' : 'Active'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
