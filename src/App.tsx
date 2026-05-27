import { useState, useEffect } from 'react';
import {
  Sparkles,
  FileText,
  RefreshCw,
  BookOpen,
  StickyNote,
  LayoutDashboard,
  Play,
  Check,
  ChevronDown,
  Menu,
  X,
  Star,
  Zap,
  Shield,
  Users,
  ArrowRight
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState<'summarize' | 'rewrite' | 'simplify'>('summarize');
  const [demoText, setDemoText] = useState('');
  const [demoOutput, setDemoOutput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
 const [modalType, setModalType] = useState<null | 'signin' | 'starter' | 'pro'>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

const handleDemoProcess = async () => {
  if (!demoText.trim()) return;

  setIsProcessing(true);

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: demoText,
        mode: activeDemo,
      }),
    });

    const data = await res.json();

    setDemoOutput(data.result);
  } catch (err) {
    setDemoOutput("Error connecting to AI");
  }

  setIsProcessing(false);
};

  const features = [
    { icon: Sparkles, title: 'Smart Summaries', desc: 'Extract key insights from any text instantly with AI-powered summarization that captures what matters most.' },
    { icon: RefreshCw, title: 'Rewrite & Improve', desc: 'Transform your writing with intelligent rewriting that enhances clarity, tone, and engagement.' },
    { icon: FileText, title: 'Simplify Complex Text', desc: 'Make complicated information accessible with one-click simplification that anyone can understand.' },
    { icon: BookOpen, title: 'Study Assistant', desc: 'Accelerate learning with tools designed to break down concepts and create memorable study materials.' },
    { icon: StickyNote, title: 'Quick Notes', desc: 'Capture ideas efficiently with smart formatting and auto-organization features.' },
    { icon: LayoutDashboard, title: 'AI Productivity Workspace', desc: 'All-in-one workspace that adapts to your workflow and maximizes your productive hours.' }
  ];

  const pricingPlans = [
    { name: 'Starter', price: '0', period: 'forever', features: ['100 AI actions/month', 'Basic summarization', 'Simple rewriting', 'Community support'], popular: false },
    { name: 'Pro', price: '12', period: '/month', features: ['Unlimited AI actions', 'Advanced summarization', 'Smart rewriting & simplification', 'Priority processing', 'Export to multiple formats', 'Email support'], popular: true },
    { name: 'Team', price: '29', period: '/user/month', features: ['Everything in Pro', 'Team workspace', 'Shared templates', 'Admin dashboard', 'API access', 'Priority support', 'Custom integrations'], popular: false }
  ];

  const testimonials = [
    { name: 'Sarah Mitchell', role: 'Graduate Student', text: 'Clario has transformed how I handle research papers. I can digest hours of reading in minutes. Absolutely essential for my studies.', avatar: 'SM' },
    { name: 'David Chen', role: 'Content Strategist', text: 'The rewriting tool is incredible. It helps me iterate on copy faster and produce higher quality content in half the time.', avatar: 'DC' },
    { name: 'Emma Rodriguez', role: 'Product Manager', text: 'I use Clario daily to simplify technical specs for stakeholders. It bridges the gap between engineering and business perfectly.', avatar: 'ER' }
  ];

  const faqs = [
    { q: 'How does Clario protect my data and privacy?', a: 'We take privacy seriously. Your text is processed securely and never stored permanently on our servers. We use enterprise-grade encryption and comply with GDPR and CCPA regulations. Your content remains yours.' },
    { q: 'What AI technology powers Clario?', a: 'Clario uses advanced natural language processing models optimized for clarity and accuracy. Our AI is continuously trained and refined to provide the best possible results for productivity tasks.' },
    { q: 'Can I cancel my subscription anytime?', a: 'Absolutely. You can cancel your subscription at any time directly from your account settings. No hidden fees, no questions asked. You keep access until the end of your billing period.' },
    { q: 'How accurate are the summaries and rewrites?', a: 'Our AI achieves high accuracy by focusing on context preservation and meaning retention. While no AI is perfect, Clario consistently delivers results that save users significant time while maintaining quality.' }
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-gray-900">Clario</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#solutions" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Solutions</a>
              <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
              <a href="#about" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">About</a>
              <a href="#contact" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button
                    onClick={() => setModalType('signin')}
               className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                Sign In
              </button>
              <button 
              onClick={() => {
  document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" });
}}
              className="px-4 py-2.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors shadow-sm">
                Try Clario
              </button>
            </div>

            <button
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-gray-600 hover:text-gray-900">Features</a>
              <a href="#solutions" className="block text-gray-600 hover:text-gray-900">Solutions</a>
              <a href="#pricing" className="block text-gray-600 hover:text-gray-900">Pricing</a>
              <a href="#about" className="block text-gray-600 hover:text-gray-900">About</a>
              <a href="#contact" className="block text-gray-600 hover:text-gray-900">Contact</a>
              <button 
               onClick={() => {
    document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" });
  }}
              className="w-full mt-3 px-4 py-2.5 text-sm font-medium text-white bg-emerald-600 rounded-lg">
                Try Clario
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-b from-stone-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-xl">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold text-gray-900 leading-[1.1] tracking-tight mb-6">
                AI that simplifies your workflow
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
                Clario helps users summarize, rewrite, simplify, and understand information faster using intelligent AI tools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                onClick={() => {
    document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" });
  }}
                 className="px-6 py-3.5 text-base font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2">
                  Try Demo
                  <ArrowRight className="w-4 h-4" />
                </button>
              <button
  onClick={() => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  }}
  className="px-6 py-3.5 text-base font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg transition-colors"
>
  Learn More
</button>
              </div>
            </div>

            {/* Dashboard Preview */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 text-center text-xs text-gray-500 font-medium">Clario Workspace</div>
                </div>

                <div className="p-5 bg-gradient-to-br from-white to-stone-50">
                  <div className="mb-4">
                    <label className="text-xs font-medium text-gray-500 mb-2 block">INPUT TEXT</label>
                    <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600 border border-gray-100">
                      Clario helps users summarize, rewrite, and simplify text using advanced AI...
                    </div>
                  </div>

                  <div className="flex gap-2 mb-4">
                    <button className="px-3 py-2 text-xs font-medium bg-emerald-600 text-white rounded-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Summarize
                    </button>
                    <button className="px-3 py-2 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" />
                      Rewrite
                    </button>
                    <button className="px-3 py-2 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      Simplify
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg p-4 border border-gray-100">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-emerald-100 rounded-md flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-emerald-600" />
                        </div>
                        <span className="text-xs font-medium text-gray-700">Summary</span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">AI-powered summarization of your content...</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center">
                          <RefreshCw className="w-3 h-3 text-blue-600" />
                        </div>
                        <span className="text-xs font-medium text-gray-700">Rewritten</span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">Improved clarity and engagement...</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                        <Zap className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-700">Productivity Score</p>
                        <p className="text-[10px] text-gray-500">This session</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-emerald-600">+47%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -z-10 top-8 right-8 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-40"></div>
              <div className="absolute -z-10 bottom-8 left-8 w-48 h-48 bg-teal-100 rounded-full blur-3xl opacity-40"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Everything you need to work smarter
            </h2>
            <p className="text-lg text-gray-600">
              Powerful AI features designed to streamline your workflow and boost productivity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="p-6 bg-stone-50 rounded-xl border border-gray-100 hover:border-emerald-200 hover:shadow-sm transition-all group"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                  <feature.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              How Clario Works
            </h2>
            <p className="text-lg text-gray-600">
              Three simple steps to transform your workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { step: '01', title: 'Paste or upload text', desc: 'Add your content from any source - documents, articles, or typed text. Clario handles it all.' },
              { step: '02', title: 'Let Clario analyze it', desc: 'Our AI processes your text instantly, identifying key themes and opportunities for improvement.' },
              { step: '03', title: 'Receive clear results', desc: 'Get beautiful, useful output ready to use. Summaries, rewrites, or simplified versions at your fingertips.' }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-5xl font-bold text-emerald-100 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-8 right-0 w-24 border-t-2 border-dashed border-emerald-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section id="solutions" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
                Try Clario Now
              </h2>
              <p className="text-lg text-gray-600">
                Experience the power of AI-driven productivity
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-gray-50 to-stone-50 px-6 py-4 border-b border-gray-100">
                <div className="flex gap-2">
                  {(['summarize', 'rewrite', 'simplify'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setActiveDemo(mode)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                        activeDemo === mode
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {mode.charAt(0).toUpperCase() + mode.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter your text
                </label>
                <textarea
                  value={demoText}
                  onChange={(e) => setDemoText(e.target.value)}
                  placeholder="Paste your text here..."
                  className="w-full h-40 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-700 placeholder-gray-400"
                />

                <button
                  onClick={handleDemoProcess}
                  disabled={!demoText.trim() || isProcessing}
                  className="mt-4 w-full px-6 py-3 text-base font-medium text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Process with AI
                    </>
                  )}
                </button>

                {demoOutput && (
                  <div className="mt-6 p-5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {activeDemo === 'summarize' && 'Summary Generated'}
                        {activeDemo === 'rewrite' && 'Text Rewritten'}
                        {activeDemo === 'simplify' && 'Text Simplified'}
                      </span>
                    </div>
                    <p className="text-gray-700 whitespace-pre-line text-sm leading-relaxed">{demoOutput}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 lg:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600">
              Choose the plan that fits your workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative bg-white rounded-2xl border ${
                  plan.popular ? 'border-emerald-300 shadow-lg' : 'border-gray-200'
                } overflow-hidden`}
              >
                {plan.popular && (
                  <div className="bg-emerald-600 text-white text-xs font-medium text-center py-1.5">
                    Most Popular
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-gray-500 ml-1">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-3 text-sm text-gray-600">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
  <button
  onClick={() =>
    setModalType(
      plan.name === 'Pro'
        ? 'pro'
        : 'starter'
    )
  }
  className={`w-full py-3 text-sm font-medium rounded-lg transition-colors ${
    plan.popular
      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
  }`}
>
  Get Started
</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
     
      {/* About */}
<section id="about" className="py-20 bg-white">
  <div className="max-w-3xl mx-auto text-center px-4">
    <h2 className="text-3xl font-semibold mb-4">About Clario</h2>
    <p className="text-gray-600">
      Clario is an AI productivity tool designed to help users summarize, rewrite, and simplify information efficiently.
    </p>
  </div>
</section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Trusted by Productive People
            </h2>
            <p className="text-lg text-gray-600">
              See what students, professionals, and creators are saying
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="p-6 bg-stone-50 rounded-xl border border-gray-100"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-medium text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-stone-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about Clario
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-semibold">Clario</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI that simplifies your workflow. Helping students, professionals, and creators work smarter.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              {new Date().getFullYear()} Clario. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Users className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Shield className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Zap className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
      {modalType && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

    <div className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-sm">

      {modalType === 'signin' && (
        <>
          <h2 className="text-xl font-semibold mb-2">Sign In</h2>
          <p className="text-sm text-gray-600 mb-4">
            Login system coming soon 🚀
          </p>
        </>
      )}

      {modalType === 'starter' && (
        <>
          <h2 className="text-xl font-semibold mb-2">Starter Plan</h2>
          <p className="text-sm text-gray-600 mb-4">
            Free account feature coming soon 🚀
          </p>
        </>
      )}

      {modalType === 'pro' && (
        <>
          <h2 className="text-xl font-semibold mb-2">Pro Plan</h2>
          <p className="text-sm text-gray-600 mb-4">
            Pro upgrade system coming soon 🚀
          </p>
        </>
      )}

      <button
        onClick={() => setModalType(null)}
        className="w-full px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
      >
        Close
      </button>

    </div>

  </div>
)}
    </div> 
  );
}

export default App;
