import { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Users, Heart, Award, Settings, MessageCircle, Send, ArrowLeft, X } from 'lucide-react';
import './App.css';

interface Message {
  id: number;
  role: 'user' | 'bot';
  content: string;
}

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Essentials",
    price: "14",
    period: "mo",
    description: "Build your foundation",
    features: ["Unlimited workout library", "Basic progress tracking", "Community forum access", "Weekly wellness tips"],
  },
  {
    name: "Vitality",
    price: "27",
    period: "mo",
    description: "AI-powered transformation",
    features: ["Personalized workout plans", "Nutrition insights", "AI chat coach", "Monthly progress reports", "Recipe database"],
    popular: true,
  },
  {
    name: "Apex",
    price: "45",
    period: "mo",
    description: "Complete wellness ecosystem",
    features: ["Live virtual coaching", "Advanced body analytics", "Premium community events", "1:1 goal reviews", "All Vitality features"],
  },
];

const quotes = [
  {
    text: "Small daily improvements create the big results we desire.",
    author: "— James Clear",
  },
  {
    text: "Your health is an investment, not an expense.",
    author: "— Unknown",
  },
  {
    text: "Listen to your body. It whispers what it needs.",
    author: "— Unknown",
  },
  {
    text: "Wellness is the greatest form of wealth.",
    author: "— Ancient Wisdom",
  },
  {
    text: "Consistency turns ordinary into extraordinary.",
    author: "— GetFit",
  },
];

function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/quotes', label: 'Inspiration' },
    { path: '/settings', label: 'Settings' },
    { path: '/chat', label: 'AI Coach' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 bg-emerald-500 rounded-xl">
            <Dumbbell className="w-5 h-5 text-black" />
          </div>
          <Link to="/" className="text-2xl font-semibold tracking-tight">GetFit</Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-emerald-400 ${location.pathname === link.path ? 'text-emerald-400' : 'text-zinc-400'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link 
            to="/chat" 
            className="hidden md:flex items-center gap-2 px-5 py-2 bg-white text-black rounded-2xl font-semibold text-sm hover:bg-zinc-200 transition"
          >
            <MessageCircle className="w-4 h-4" /> Talk to Coach
          </Link>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-zinc-400"
          >
            {isMobileMenuOpen ? <X size={22} /> : <MessageCircle size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-950 border-t border-zinc-800"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-lg">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className="text-zinc-300 hover:text-white transition"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link 
                to="/chat" 
                className="mt-2 inline-block px-8 py-4 bg-emerald-500 text-black rounded-2xl font-semibold text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Open AI Coach
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-16">
      {/* Hero */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] bg-[length:4px_4px]"></div>
        
        <img 
          src="/images/hero.jpg" 
          alt="Fitness" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur rounded-full mb-6 text-sm">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            NEW: AI Wellness Coach
          </div>
          
          <h1 className="text-7xl md:text-[92px] font-semibold tracking-tighter leading-none mb-6">
            GET FIT.<br />FEEL ALIVE.
          </h1>
          
          <p className="max-w-lg mx-auto text-2xl text-zinc-400 mb-10">
            Personalized fitness that meets you where you are. 
            Train smarter, recover better, and thrive.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/pricing" 
              className="inline-flex h-14 items-center justify-center px-10 rounded-2xl bg-white text-xl font-semibold text-black hover:bg-zinc-100 transition"
            >
              See Plans
            </Link>
            <Link 
              to="/chat" 
              className="inline-flex h-14 items-center justify-center px-10 rounded-2xl border border-white/30 text-xl font-medium hover:bg-white/5 transition"
            >
              Try AI Coach →
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center text-xs tracking-[3px] text-zinc-500">
          SCROLL TO EXPLORE
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="mt-1">↓</motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <div className="uppercase tracking-[4px] text-emerald-500 text-sm mb-3">HOW IT WORKS</div>
          <h2 className="text-6xl font-semibold tracking-tight">Fitness made simple</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Dumbbell className="w-8 h-8" />, title: "Movement Library", desc: "Hundreds of expertly crafted workouts for every level and goal." },
            { icon: <Heart className="w-8 h-8" />, title: "Smart Recovery", desc: "Track sleep, stress, and energy to optimize your training." },
            { icon: <Users className="w-8 h-8" />, title: "Real Community", desc: "Connect with others on the same journey and celebrate wins together." },
          ].map((feature, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -8 }}
              className="bg-zinc-900 rounded-3xl p-10 group"
            >
              <div className="mb-8 text-emerald-500 group-hover:rotate-12 transition">{feature.icon}</div>
              <h3 className="text-3xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trust Bar */}
      <div className="border-y border-zinc-800 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center items-center gap-x-16 gap-y-8 opacity-60">
          <div className="text-2xl font-light tracking-widest">FORBES</div>
          <div className="text-2xl font-light tracking-widest">SHAPE</div>
          <div className="text-2xl font-light tracking-widest">MENSHEALTH</div>
          <div className="text-2xl font-light tracking-widest">WOMENSHEALTH</div>
        </div>
      </div>
    </div>
  );
}

function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'mo' | 'yr'>('mo');

  return (
    <div className="min-h-screen bg-zinc-950 pt-20 pb-24 text-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="text-emerald-500 text-sm font-medium tracking-[2px] mb-3">PRICING</div>
          <h1 className="text-6xl font-semibold tracking-tighter">Simple pricing.<br />Real results.</h1>
          <p className="mt-4 text-xl text-zinc-400 max-w-md mx-auto">No contracts. Cancel anytime. 30-day money back guarantee.</p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-full bg-zinc-900 p-1">
            <button 
              onClick={() => setBillingPeriod('mo')}
              className={`px-8 py-2 rounded-full text-sm transition-all ${billingPeriod === 'mo' ? 'bg-white text-black' : 'text-zinc-400'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingPeriod('yr')}
              className={`px-8 py-2 rounded-full text-sm transition-all ${billingPeriod === 'yr' ? 'bg-white text-black' : 'text-zinc-400'}`}
            >
              Annual <span className="text-xs text-emerald-400">(save 20%)</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.015 }}
              className={`relative bg-zinc-900 rounded-3xl p-9 flex flex-col h-full ${tier.popular ? 'border-2 border-emerald-500' : ''}`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1 bg-emerald-500 text-black text-xs font-semibold rounded-full">MOST POPULAR</div>
              )}
              
              <div>
                <div className="font-semibold text-xl mb-1">{tier.name}</div>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-6xl font-semibold tracking-tighter">${tier.price}</span>
                  <span className="text-zinc-400">/{billingPeriod}</span>
                </div>
                <div className="text-lg mb-10 text-zinc-400">{tier.description}</div>
              </div>
              
              <ul className="space-y-4 mb-10 flex-1">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-zinc-300">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link 
                to="/chat" 
                className="block text-center py-4 bg-white hover:bg-zinc-200 text-black rounded-2xl font-semibold transition"
              >
                Get started with {tier.name}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16 text-sm text-zinc-500">
          All plans include the GetFit mobile app and web dashboard
        </div>
      </div>
    </div>
  );
}

function QuotesPage() {
  return (
    <div className="min-h-screen bg-zinc-950 pt-20 text-white">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="text-emerald-400">INSPIRATION</div>
          <h1 className="text-[72px] font-semibold tracking-[-3px] mt-2">Words to move by</h1>
          <p className="text-xl text-zinc-400 mt-3">Daily reminders that health is a lifestyle</p>
        </div>

        <div className="space-y-8">
          {quotes.map((quote, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-16 text-center"
            >
              <div className="text-4xl leading-tight font-light tracking-tight">“{quote.text}”</div>
              <div className="mt-8 text-emerald-500 text-sm tracking-widest">{quote.author}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsPage() {
  const [webhookUrl, setWebhookUrl] = useState('');
  const [savedUrl, setSavedUrl] = useState('');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('getfit_webhook_url');
    const defaultUrl = 'https://uday854991.app.n8n.cloud/webhook/d3c1b561-24a4-44e9-9e62-edab0d958ef3/chat';
    
    if (saved) {
      setWebhookUrl(saved);
      setSavedUrl(saved);
    } else {
      setWebhookUrl(defaultUrl);
      setSavedUrl(defaultUrl);
      localStorage.setItem('getfit_webhook_url', defaultUrl);
    }
  }, []);

  const handleSave = () => {
    if (webhookUrl.trim()) {
      localStorage.setItem('getfit_webhook_url', webhookUrl.trim());
      setSavedUrl(webhookUrl.trim());
      setShowToast(true);
      
      setTimeout(() => setShowToast(false), 2200);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 pt-20 text-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-5xl font-semibold tracking-tight">Settings</h1>
              <p className="text-zinc-400">Customize your GetFit experience</p>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-12">
          <div className="uppercase text-xs tracking-[3px] text-emerald-400 mb-3">AI CHAT INTEGRATION</div>
          <h3 className="text-4xl font-semibold tracking-tight mb-4">Webhook for AI Coach</h3>
          <p className="text-lg text-zinc-400 mb-9 leading-relaxed">
            Connect your AI Coach to a custom service. Provide the webhook URL below and the chat will send messages to it instantly.
          </p>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm text-zinc-400 mb-2">WEBHOOK URL</label>
              <input 
                type="text" 
                value={webhookUrl} 
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="w-full bg-black border border-zinc-700 focus:border-emerald-500 rounded-2xl px-6 py-4 text-sm font-mono placeholder:text-zinc-600"
                placeholder="https://your-n8n-webhook.com/..."
              />
              <div className="mt-2 text-xs text-zinc-500">This is used to power the smart responses in the AI Coach.</div>
            </div>

            <button 
              onClick={handleSave}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black rounded-2xl font-semibold text-lg transition flex items-center justify-center gap-3"
            >
              SAVE WEBHOOK CONNECTION
            </button>

            {savedUrl && (
              <div className="pt-8 border-t border-zinc-800">
                <div className="text-xs text-zinc-400 mb-1">CURRENTLY CONNECTED</div>
                <div className="font-mono text-emerald-400 text-sm break-all bg-black/60 p-4 rounded-2xl">{savedUrl}</div>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-8 text-center text-xs text-zinc-500">
          Changes take effect immediately in the AI Coach chat.
        </div>
      </div>

      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-8 right-8 bg-emerald-600 text-white px-8 py-4 rounded-2xl flex items-center shadow-2xl"
          >
            ✓ Webhook URL updated successfully
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: 'bot', content: "Hi! I'm your AI Coach. How can I help you on your wellness journey today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('getfit_webhook_url');
    if (saved) {
      setWebhookUrl(saved);
    } else {
      const defaultUrl = 'https://uday854991.app.n8n.cloud/webhook/d3c1b561-24a4-44e9-9e62-edab0d958ef3/chat';
      setWebhookUrl(defaultUrl);
      localStorage.setItem('getfit_webhook_url', defaultUrl);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input.trim();
    setInput('');
    setIsLoading(true);

    // Add temporary typing indicator
    const typingId = Date.now() + 1;
    setMessages(prev => [...prev, { id: typingId, role: 'bot', content: '...' }]);

    try {
      if (!webhookUrl) {
        throw new Error("No webhook configured");
      }

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ 
          message: currentInput,
          chatHistory: messages.slice(-6).map(m => ({ role: m.role, content: m.content }))
        }),
      });

      let botReply = "I'm here to support your fitness goals. What would you like to focus on today?";

      if (response.ok) {
        const data = await response.json().catch(() => ({}));
        
        // Handle various possible response structures
        if (data.response) botReply = data.response;
        else if (data.message) botReply = data.message;
        else if (data.text) botReply = data.text;
        else if (typeof data === 'string') botReply = data;
      } else {
        botReply = "The AI service is having trouble responding right now. Try again in a moment.";
      }

      // Replace the typing indicator
      setMessages(prev => prev.filter(m => m.id !== typingId));
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        role: 'bot', 
        content: botReply 
      }]);
    } catch (error) {
      console.error("Chat error:", error);
      
      // Remove typing
      setMessages(prev => prev.filter(m => m.id !== typingId));
      
      const fallbackReplies = [
        "Great question! What's one small change you'd like to make this week?",
        "You're doing amazing by showing up. How are you feeling today?",
        "Remember: progress over perfection. What's on your mind?",
        "Let's break this down. Can you tell me more about your current routine?",
      ];
      
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        role: 'bot', 
        content: fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)] 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col pt-16">
      <div className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-lg px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 text-black w-9 h-9 rounded-2xl flex items-center justify-center">
              <Dumbbell className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold">AI Coach</div>
              <div className="text-xs text-emerald-400">Powered by your webhook</div>
            </div>
          </div>
        </div>
        
        <Link to="/settings" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white">
          <Settings className="w-4 h-4" /> Manage Webhook
        </Link>
      </div>

      <div className="flex-1 overflow-auto p-6 max-w-3xl mx-auto w-full" style={{ scrollbarWidth: 'none' }}>
        <div className="space-y-9 py-8">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                {msg.role === 'bot' && (
                  <div className="w-9 h-9 mt-1 rounded-full bg-zinc-800 flex-shrink-0 flex items-center justify-center">
                    <Dumbbell className="w-4 h-4 text-emerald-400" />
                  </div>
                )}
                
                <div className={`px-6 py-4 rounded-3xl text-[15px] leading-snug
                  ${msg.role === 'user' 
                    ? 'bg-emerald-500 text-black rounded-br-none' 
                    : 'bg-zinc-900 border border-zinc-800 rounded-bl-none'}`}
                >
                  {msg.content === '...' ? (
                    <div className="flex gap-1.5">
                      <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                      <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                      <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                    </div>
                  ) : msg.content}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-zinc-800 bg-zinc-900 p-6">
        <div className="max-w-3xl mx-auto flex gap-3">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about workouts, nutrition, or motivation..."
            className="flex-1 bg-black border border-zinc-800 focus:border-emerald-500 rounded-3xl px-7 py-4 text-base placeholder:text-zinc-500"
            disabled={isLoading}
          />
          
          <button 
            onClick={sendMessage} 
            disabled={!input.trim() || isLoading}
            className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center disabled:opacity-40 hover:bg-zinc-200 transition"
          >
            <Send className="w-5 h-5 text-black" />
          </button>
        </div>
        
        <div className="text-center text-[10px] text-zinc-500 mt-4">
          Your AI Coach uses the webhook you configured in Settings
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="font-sans">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/quotes" element={<QuotesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
