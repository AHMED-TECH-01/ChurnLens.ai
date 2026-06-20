import express from 'express';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database State
const STATE = {
  // Demo user data
  currentUser: {
    email: 'muhammadahmedrazartx@gmail.com',
    fullName: 'Alex Rivera',
    company: 'Acme SaaS Corp',
    plan: 'Enterprise' as 'Starter' | 'Pro' | 'Enterprise',
    isAdmin: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
  },
  
  // Connectors
  integrations: [
    { id: 'stripe', name: 'Stripe', description: 'The gold standard for modern SaaS billing and subscription.', connected: true, syncsCount: 1420, lastSynced: '10 minutes ago' },
    { id: 'paddle', name: 'Paddle', description: 'Comprehensive Merchant of Record for global taxes.', connected: false },
    { id: 'lemonsqueezy', name: 'Lemon Squeezy', description: 'Effortless payments for SaaS and digital creators.', connected: false },
    { id: 'chargebee', name: 'Chargebee', description: 'Scalable subscription management for high growth teams.', connected: false },
    { id: 'salesforce', name: 'Salesforce', description: 'Enterprise customer relationship and pipeline sync.', connected: true, syncsCount: 450, lastSynced: 'Today' },
    { id: 'hubspot', name: 'HubSpot', description: 'Inbound marketing and account churn contact workflow.', connected: false },
    { id: 'zendesk', name: 'Zendesk', description: 'Customer support ticket analysis and refund alerts.', connected: false },
    { id: 'intercom', name: 'Intercom', description: 'Live chat feedback and passive exit survey trigger.', connected: false }
  ],

  // Invoices & Billing
  billing: {
    currentPlan: 'Enterprise' as 'Starter' | 'Pro' | 'Enterprise',
    usage: { limit: 10000, current: 4890 },
    invoices: [
      { id: 'INV-4820', date: '2026-06-01', amount: 499.00, status: 'Paid' as const },
      { id: 'INV-4510', date: '2026-05-01', amount: 499.00, status: 'Paid' as const },
      { id: 'INV-4122', date: '2026-04-01', amount: 499.00, status: 'Paid' as const },
    ]
  },

  // Team
  team: [
    { email: 'muhammadahmedrazartx@gmail.com', role: 'Owner' as const, status: 'Active' as const },
    { email: 'sarah.l@acme.com', role: 'Admin' as const, status: 'Active' as const },
    { email: 'jason.m@acme.com', role: 'Member' as const, status: 'Pending' as const },
  ],

  // API Keys
  apiKeys: [
    { id: 'key-1', key: 'cl_live_9f0a...82fc', label: 'Production Webhook Sync', created: '2026-05-12' },
    { id: 'key-2', key: 'cl_live_3b1d...49aa', label: 'Zendesk Integration', created: '2026-06-02' },
  ],

  // Feature Flags
  featureFlags: [
    { id: 'churn-predictions', name: 'Real-time Predictive Scoring', description: 'Runs continuously to spot churn patterns ahead of time.', enabled: true },
    { id: 'fraud-shield', name: 'Refund Abuse Fraud Blocker', description: 'Flags rapid-cycle refunds from single sessions.', enabled: true },
    { id: 'retention-playbooks', name: 'AI retention email playbooks', description: 'Drafts responses using LLMs to win-back user churn.', enabled: false },
  ],

  // SaaS Plans Offered
  plans: [
    { id: 'starter', name: 'Starter', price: '$49/mo', features: ['Analyze up to 500 subscriptions', 'Basic cancellation surveys', 'Stripe standard sync', 'Weekly report summaries'] },
    { id: 'pro', name: 'Pro', price: '$149/mo', features: ['Analyze up to 2,500 subscriptions', 'Advanced sentiment detection', 'Stripe, Paddle, Chargebee sync', 'Real-time churn warning notifications'] },
    { id: 'enterprise', name: 'Enterprise', price: '$499/mo', features: ['Unlimited analyzed subscriptions', 'Enterprise Fraud Shield with instant lock', 'Gemini cancellation deep engine', 'Custom retention playbooks', 'SLA support'] },
  ],

  // Cancellations Data
  cancellations: [
    {
      id: 'c-1',
      name: 'Alpha Systems Inc.',
      email: 'billing@alphasystems.com',
      plan: 'Growth VIP',
      amount: 199.00,
      date: '2026-06-18',
      cancelDate: '2026-06-18',
      reason: 'Budget cuts. We had to offload 4 tools this month. We still love your app but we cannot maintain the high tier anymore.',
      aiCategory: 'Bad Pricing Perception',
      riskScore: 82,
      sentiment: 'neutral' as const,
      resolved: false,
      note: 'Offered 50% discount for next 3 months. Waiting for billing contact to accept.',
      recommendation: 'Target this customer with a lower pricing plan or standard tier discount code to retain them during down-times.'
    },
    {
      id: 'c-2',
      name: 'Clara Oswald',
      email: 'clara@oswaldtech.io',
      plan: 'Professional Developer',
      amount: 79.00,
      date: '2026-06-17',
      cancelDate: '2026-06-17',
      reason: 'The application loaded slowly last week. And we kept getting the websocket disconnect error. Also could not find Paddle documentation.',
      aiCategory: 'Feature Dissatisfaction',
      riskScore: 94,
      sentiment: 'negative' as const,
      resolved: false,
      note: 'Need engineer to double check regional load times for Clara\'s workspace.',
      recommendation: 'Respond with speed optimization logs, fixing Paddle setup. Offer to guide them on Paddle setup with an account executive.'
    },
    {
      id: 'c-3',
      name: 'VentureLabs Co.',
      email: 'finance@venturelabs.co',
      plan: 'Enterprise API Unlimited',
      amount: 899.00,
      date: '2026-06-15',
      cancelDate: '2026-06-16',
      reason: 'Moving to ChurnZero. They have better reports for native Salesforce lists that our executive team enjoys.',
      aiCategory: 'Competitor Switching',
      riskScore: 78,
      sentiment: 'neutral' as const,
      resolved: true,
      note: 'Closed account. Exported historical dashboard data for them.',
      recommendation: 'Acknowledge Salesforce report requests and point out next months Salesforce auto-dashboards release.'
    },
    {
      id: 'c-4',
      name: 'David Tennant',
      email: 'david@tardismedia.co.uk',
      plan: 'TimeTravel Unlimited',
      amount: 49.00,
      date: '2026-06-14',
      cancelDate: '2026-06-15',
      reason: 'Onboarding took too long. Did not understand how to sync automatic Stripe webhook. Had to wait 4 hours for customer service.',
      aiCategory: 'Poor Onboarding',
      riskScore: 88,
      sentiment: 'negative' as const,
      resolved: false,
      note: 'Sent apology, walkthrough video link, and manual connection credit.',
      recommendation: 'Send instant automated quick-start documentation. Guide them to the self-hosted Stripe connect screen.'
    },
    {
      id: 'c-5',
      name: 'Nova Analytics LLC',
      email: 'contact@novaanalytics.com',
      plan: 'Starter Plan',
      amount: 29.00,
      date: '2026-06-12',
      cancelDate: '2026-06-12',
      reason: 'We found the platform price highly affordable, but we do not need the seat analyzer anymore. Maybe we will return in late Autumn.',
      aiCategory: 'Bad Pricing Perception',
      riskScore: 40,
      sentiment: 'positive' as const,
      resolved: true,
      note: 'Happy contact. We placed them on a suspended free-tier queue.',
      recommendation: 'Keep in active win-back cycle for late-Autumn marketing campaigns.'
    }
  ] as any[],

  // Refunds intelligence
  refunds: [
    { id: 'ref-1', customerName: 'Stellar Tech Labs', email: 'billing@stellartech.pro', amount: 499.00, date: '2026-06-19', reason: 'Accidental Purchase', fraudRisk: 'low' as const, status: 'approved' as const, countryMismatch: false, vpnUsed: false, rapidCycleCount: 1 },
    { id: 'ref-2', customerName: 'ZettaMedia Group', email: 'hacker999@protonmail.com', amount: 899.00, date: '2026-06-19', reason: 'fraud_script_abuse', fraudRisk: 'high' as const, status: 'auto-blocked' as const, countryMismatch: true, vpnUsed: true, rapidCycleCount: 5 },
    { id: 'ref-3', customerName: 'Marcus Aurelius', email: 'stoicmarcus@rome.eu', amount: 299.00, date: '2026-06-18', reason: 'Technical Issues', fraudRisk: 'medium' as const, status: 'flagged' as const, countryMismatch: false, vpnUsed: true, rapidCycleCount: 2 },
    { id: 'ref-4', customerName: 'Apex Capital Inc.', email: 'accounts@apexcap.com', amount: 149.00, date: '2026-06-17', reason: 'Product Not as Described', fraudRisk: 'low' as const, status: 'approved' as const, countryMismatch: false, vpnUsed: false, rapidCycleCount: 1 }
  ] as any[],

  // Churn Predictions
  predictions: [
    { id: 'pred-1', customerName: 'BioHealth Solutions', email: 'admin@biohealthsol.com', plan: 'Enterprise Suite ($499)', riskPercent: 88, trend: 'increasing' as const, lastActivity: '8 days ago', recommendation: 'Trigger pre-emptive onboarding help meeting or offer direct support.', notes: 'Customer has not unlocked standard Stripe webhooks for 7 days.' },
    { id: 'pred-2', customerName: 'Skyline Ventures', email: 'cFO@skyline-vent.onmicrosoft.com', plan: 'Growth Pro ($149)', riskPercent: 62, trend: 'stable' as const, lastActivity: '2 days ago', recommendation: 'Promote our automated Team Reports feature.', notes: '' },
    { id: 'pred-3', customerName: 'E-Commerce Kings', email: 'sales@ecomkings.com', plan: 'Unlimited Webhook ($299)', riskPercent: 91, trend: 'increasing' as const, lastActivity: '12 days ago', recommendation: 'Schedule immediate retention campaign email.', notes: 'Refund dispute triggered in Stripe 6 hours ago.' },
    { id: 'pred-4', customerName: 'Lina Inverse', email: 'lina@slayers-guild.org', plan: 'Starter Core ($49)', riskPercent: 24, trend: 'decreasing' as const, lastActivity: '1 hour ago', recommendation: 'Maintain standard newsletter.', notes: '' },
  ] as any[]
};

// Lazy Initialized server-side Google GenAI SDK (from @google/genai)
let aiClient: GoogleGenAI | null = null;
function getGeminiSDK(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== 'MY_GEMINI_API_KEY') {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
  }
  return aiClient;
}

// Churn Intelligence AI parsing helper
async function runGeminiCancellationAnalysis(feedback: string, customerName: string): Promise<{
  aiCategory: string;
  riskScore: number;
  sentiment: 'positive' | 'neutral' | 'negative' | 'mixed';
  recommendation: string;
}> {
  const sdk = getGeminiSDK();
  if (sdk) {
    try {
      const response = await sdk.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Analyze this customer subscription cancellation text feedback. Categorize it, calculate a potential risk score (1-100 indicating how critical/bad the issue is and likelihood of permanent loss), decide the general tone/sentiment, and craft a single-sentence smart tactical recommendation to retain or win-back this customer.
        
        Customer Name: ${customerName}
        Customer Feedback: "${feedback}"
        
        You must output strictly in JSON format matching this schema:
        {
          "category": "One of these specific phrases: Poor Onboarding, Bad Pricing Perception, Feature Dissatisfaction, Competitor Switching, Feature Bug, Other",
          "riskScore": number between 1 and 100,
          "sentiment": "One of these string values: positive, neutral, negative, mixed",
          "recommendation": "A bulletproof customized text recommendation to win back the company or customer."
        }`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              riskScore: { type: Type.INTEGER },
              sentiment: { type: Type.STRING },
              recommendation: { type: Type.STRING }
            },
            required: ['category', 'riskScore', 'sentiment', 'recommendation']
          }
        }
      });

      const text = response.text?.trim() || '';
      const parsed = JSON.parse(text);
      return {
        aiCategory: parsed.category || 'Other',
        riskScore: Number(parsed.riskScore) || 50,
        sentiment: (parsed.sentiment || 'neutral') as any,
        recommendation: parsed.recommendation || 'Provide standard win-back email coupon or custom dashboard guidance.'
      };
    } catch (err) {
      console.error('Gemini API request failed, falling back to local analysis:', err);
    }
  }

  // Fallback Rule-Based Parser (Works 100% stable without API Key)
  const lower = feedback.toLowerCase();
  let aiCategory = 'Other';
  let riskScore = 45;
  let sentiment: 'positive' | 'neutral' | 'negative' | 'mixed' = 'neutral';
  let recommendation = 'Send standard coupon incentive code and schedule a support check-in.';

  if (lower.includes('budget') || lower.includes('expensive') || lower.includes('pricing') || lower.includes('cost') || lower.includes('price')) {
    aiCategory = 'Bad Pricing Perception';
    riskScore = 75;
    sentiment = 'negative';
    recommendation = `Offer a custom 30% discount off the Pro pricing tier or switch them to our $49/mo Starter plan.`;
  } else if (lower.includes('slow') || lower.includes('bug') || lower.includes('error') || lower.includes('disconnect') || lower.includes('broken')) {
    aiCategory = 'Feature Dissatisfaction';
    riskScore = 92;
    sentiment = 'negative';
    recommendation = `Directly flag this customer for immediate priority support to debug regional backend websocket latency.`;
  } else if (lower.includes('onboarding') || lower.includes('understand') || lower.includes('setup') || lower.includes('start') || lower.includes('documentation') || lower.includes('how to')) {
    aiCategory = 'Poor Onboarding';
    riskScore = 80;
    sentiment = 'negative';
    recommendation = `E-mail standard automated custom-start quick sheets and assign a specialist for a 1-on-1 walkthrough.`;
  } else if (lower.includes('competitor') || lower.includes('churnzero') || lower.includes('alternative') || lower.includes('moving to') || lower.includes('switch')) {
    aiCategory = 'Competitor Switching';
    riskScore = 85;
    sentiment = 'neutral';
    recommendation = `Deliver detailed compare-sheet highlights for upcoming features to prove ChurnLens outperforms alternatives.`;
  }

  return { aiCategory, riskScore, sentiment, recommendation };
}

// --- API Endpoints ---

// Get current session state
app.get('/api/session', (req, res) => {
  res.json({ user: STATE.currentUser });
});

// Update profile / organization settings
app.post('/api/settings/update', (req, res) => {
  const { fullName, company, email, plan } = req.body;
  if (fullName) STATE.currentUser.fullName = fullName;
  if (company) STATE.currentUser.company = company;
  if (email) STATE.currentUser.email = email;
  if (plan) {
    STATE.currentUser.plan = plan;
    STATE.billing.currentPlan = plan;
  }
  res.json({ success: true, user: STATE.currentUser });
});

// Admin Panel Data
app.get('/api/admin/data', (req, res) => {
  res.json({
    users: [
      { email: STATE.currentUser.email, fullName: STATE.currentUser.fullName, company: STATE.currentUser.company, plan: STATE.currentUser.plan, status: 'Active' },
      { email: 'sarah.l@acme.com', fullName: 'Sarah Larson', company: 'Acme SaaS Corp', plan: 'Pro', status: 'Active' },
      { email: 'temp_user_99@gmail.com', fullName: 'John Doe', company: 'JD Tech', plan: 'Starter', status: 'Suspended' }
    ],
    featureFlags: STATE.featureFlags,
    plans: STATE.plans
  });
});

// Admin Actions
app.post('/api/admin/flag/toggle', (req, res) => {
  const { id } = req.body;
  const flag = STATE.featureFlags.find(f => f.id === id);
  if (flag) {
    flag.enabled = !flag.enabled;
  }
  res.json({ success: true, featureFlags: STATE.featureFlags });
});

app.post('/api/admin/user/toggle', (req, res) => {
  // Toggle demo mock suspension
  res.json({ success: true });
});

// API keys list and operations
app.get('/api/apikeys', (req, res) => {
  res.json({ apiKeys: STATE.apiKeys });
});

app.post('/api/apikeys/generate', (req, res) => {
  const { label } = req.body;
  const newKey = {
    id: 'key-' + (STATE.apiKeys.length + 1),
    key: 'cl_live_' + Math.random().toString(36).substring(2, 6) + '...' + Math.random().toString(36).substring(2, 6),
    label: label || 'Custom Key Client SDK',
    created: new Date().toISOString().split('T')[0]
  };
  STATE.apiKeys.push(newKey);
  res.json({ success: true, apiKeys: STATE.apiKeys });
});

app.post('/api/apikeys/revoke', (req, res) => {
  const { id } = req.body;
  STATE.apiKeys = STATE.apiKeys.filter(k => k.id !== id);
  res.json({ success: true, apiKeys: STATE.apiKeys });
});

// Integrations toggle status
app.get('/api/integrations', (req, res) => {
  res.json({ integrations: STATE.integrations });
});

app.post('/api/integrations/toggle', (req, res) => {
  const { id } = req.body;
  const item = STATE.integrations.find(i => i.id === id);
  if (item) {
    item.connected = !item.connected;
    if (item.connected) {
      item.syncsCount = Math.floor(Math.random() * 500) + 120;
      item.lastSynced = 'Just now';
    } else {
      delete item.syncsCount;
      delete item.lastSynced;
    }
  }
  res.json({ success: true, integrations: STATE.integrations });
});

// Global Churn & Refund Metric Stats
app.get('/api/stats', (req, res) => {
  // Calculate active totals based on list data to make it live
  const activeCount = STATE.cancellations.length;
  // Live loss
  const totalLost = STATE.cancellations.reduce((sum, item) => sum + item.amount, 0);
  // Average AI Severity Score
  const avgAiScore = Math.floor(STATE.cancellations.reduce((sum, item) => sum + item.riskScore, 0) / (STATE.cancellations.length || 1));
  
  res.json({
    totalSubscriptions: 4210,
    churnRate: '2.14%',
    refundRate: '2.40%',
    revenueLost: totalLost + 14500, // Pre-loaded + current elements
    aiScore: avgAiScore
  });
});

// Cancellations Data API
app.get('/api/cancellations', (req, res) => {
  res.json({ cancellations: STATE.cancellations });
});

// Add dynamic cancellation feedback (Manual/Survey simulate import)
app.post('/api/cancellations/add', async (req, res) => {
  const { name, email, plan, amount, reason } = req.body;
  if (!name || !reason) {
    res.status(400).json({ error: 'Name and reason are required' });
    return;
  }

  // Run Gemini analysis directly!
  const aiResults = await runGeminiCancellationAnalysis(reason, name);

  const newItem = {
    id: 'c-' + (STATE.cancellations.length + 100),
    name,
    email: email || `${name.toLowerCase().replace(/\s+/g, '')}@example-domain.com`,
    plan: plan || 'Pro Unlimited',
    amount: Number(amount) || 149.00,
    date: new Date().toISOString().split('T')[0],
    cancelDate: new Date().toISOString().split('T')[0],
    reason,
    aiCategory: aiResults.aiCategory,
    riskScore: aiResults.riskScore,
    sentiment: aiResults.sentiment,
    resolved: false,
    note: '',
    recommendation: aiResults.recommendation
  };

  STATE.cancellations.unshift(newItem);
  res.json({ success: true, cancellation: newItem });
});

// Resolve a cancellation
app.post('/api/cancellations/resolve', (req, res) => {
  const { id, resolved } = req.body;
  const item = STATE.cancellations.find(c => c.id === id);
  if (item) {
    item.resolved = resolved;
  }
  res.json({ success: true, cancellations: STATE.cancellations });
});

// Edit internal workspace executive note on cancellation
app.post('/api/cancellations/note', (req, res) => {
  const { id, note } = req.body;
  const item = STATE.cancellations.find(c => c.id === id);
  if (item) {
    item.note = note;
  }
  res.json({ success: true, cancellations: STATE.cancellations });
});

// Re-Trigger live AI Scan engine across outstanding logs
app.post('/api/cancellations/analyze-all', async (req, res) => {
  const unanalyzed = STATE.cancellations.filter(c => c.aiCategory === 'Other' || !c.recommendation);
  let analyzedCount = 0;
  for (const item of STATE.cancellations) {
    if (!item.recommendation || item.aiCategory === 'Other') {
      const results = await runGeminiCancellationAnalysis(item.reason, item.name);
      item.aiCategory = results.aiCategory;
      item.riskScore = results.riskScore;
      item.sentiment = results.sentiment;
      item.recommendation = results.recommendation;
      analyzedCount++;
    }
  }
  res.json({ success: true, analyzedCount, cancellations: STATE.cancellations });
});

// Refunds API
app.get('/api/refunds', (req, res) => {
  res.json({ refunds: STATE.refunds });
});

app.post('/api/refunds/analyze', (req, res) => {
  // Let's add a dynamic scan event to simulate detecting an anomaly
  const hasAbuser = STATE.refunds.some(r => r.id === 'ref-new-scan');
  if (!hasAbuser) {
    STATE.refunds.unshift({
      id: 'ref-new-scan',
      customerName: 'SlyFox Resellers',
      email: 'slyfox-resale@protonmail.ch',
      amount: 1200.00,
      date: new Date().toISOString().split('T')[0],
      reason: 'chargeback_reversal_flood',
      fraudRisk: 'high',
      status: 'auto-blocked',
      countryMismatch: true,
      vpnUsed: true,
      rapidCycleCount: 8
    });
  }
  res.json({ success: true, refunds: STATE.refunds });
});

// Predictions API
app.get('/api/predictions', (req, res) => {
  res.json({ predictions: STATE.predictions });
});

app.post('/api/predictions/contact', (req, res) => {
  const { id } = req.body;
  const item = STATE.predictions.find(p => p.id === id);
  if (item) {
    item.notes = 'Sent automated retention outreach playbook and scheduled custom integration zoom meeting.';
    item.trend = 'decreasing';
    item.riskPercent = Math.max(15, Math.floor(item.riskPercent / 3));
  }
  res.json({ success: true, predictions: STATE.predictions });
});

// Contact message endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  // Successful storage message simulation
  res.json({ success: true, message: `Thank you, ${name}! Your request has been dispatched to our support engineering team.` });
});

// Billing info endpoints
app.get('/api/billing', (req, res) => {
  res.json({
    currentPlan: STATE.currentUser.plan,
    invoices: STATE.billing.invoices,
    usage: STATE.billing.usage
  });
});

app.post('/api/billing/upgrade', (req, res) => {
  const { plan } = req.body;
  STATE.currentUser.plan = plan;
  STATE.billing.currentPlan = plan;
  STATE.billing.invoices.unshift({
    id: `INV-${Math.floor(Math.random() * 9000) + 1000}`,
    date: new Date().toISOString().split('T')[0],
    amount: plan === 'Enterprise' ? 499.00 : plan === 'Pro' ? 149.00 : 49.00,
    status: 'Paid'
  });
  res.json({ success: true, plan: STATE.currentUser.plan, invoices: STATE.billing.invoices });
});

// Setup Vite & static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ChurnLens Backend] running dynamically on http://localhost:${PORT}`);
  });
}

startServer();
