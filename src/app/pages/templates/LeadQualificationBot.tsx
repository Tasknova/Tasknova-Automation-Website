import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Bot,
  Target,
  Users,
  Zap,
  BarChart3,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function LeadQualificationBot() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const whyNeeded = [
    {
      icon: <Clock className="w-6 h-6" />,
      problem: "Sales Reps Waste Time on Bad Leads",
      description: "50% of sales time is wasted on unqualified leads that will never convert, killing productivity and morale.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      problem: "No Consistent Qualification Process",
      description: "Different reps qualify leads differently, leading to inconsistent pipeline quality and inaccurate forecasting.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      problem: "Qualified Leads Slip Through Cracks",
      description: "Without automated scoring and routing, high-value prospects get lost in the noise and go to competitors.",
    },
  ];

  const features = [
    {
      icon: <Bot className="w-6 h-6" />,
      title: "AI Conversation Bot",
      description: "AI-powered chatbot asks qualifying questions via website, email, or SMS. Feels like a human conversation, not a form.",
      benefits: ["Natural conversations", "Multi-channel support", "Context-aware responses"],
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Smart Lead Scoring",
      description: "Automatically scores leads based on firmographic data, behavioral signals, responses, and your ideal customer profile.",
      benefits: ["Custom scoring models", "Real-time updates", "Priority categorization"],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Routing",
      description: "Hot leads are instantly routed to the right sales rep based on territory, expertise, availability, and workload.",
      benefits: ["Real-time routing", "Territory logic", "Round-robin distribution"],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Disqualification Automation",
      description: "Automatically disqualifies and nurtures bad-fit leads with targeted content instead of wasting sales time.",
      benefits: ["Auto-disqualification", "Nurture campaigns", "Re-engagement triggers"],
    },
  ];

  const outcomes = [
    {
      metric: "50%",
      label: "More Qualified Leads",
      description: "Better qualification means higher quality pipeline",
    },
    {
      metric: "30%",
      label: "Faster Response Time",
      description: "Hot leads get routed to reps instantly",
    },
    {
      metric: "10+",
      label: "Hours Saved Weekly",
      description: "Stop wasting time on unqualified prospects",
    },
    {
      metric: "2x",
      label: "Higher Close Rate",
      description: "Reps focus on leads that actually convert",
    },
  ];

  const howItWorks = [
    {
      step: "Define Qualification Criteria",
      description: "Set up your ideal customer profile, disqualification rules, and scoring model based on your business requirements.",
    },
    {
      step: "Bot Engages Leads",
      description: "AI chatbot engages leads on your website, via email, or SMS. Asks qualifying questions in a conversational way.",
    },
    {
      step: "Score & Route",
      description: "System automatically scores each lead based on responses and data. Hot leads are instantly routed to the right sales rep.",
    },
    {
      step: "Nurture or Disqualify",
      description: "Bad-fit leads are disqualified and added to nurture campaigns. High-quality leads get immediate sales attention.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#8B5CF6] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#8B5CF6] rounded-full blur-[120px] opacity-30"
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Templates</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 rounded-full mb-6">
              <Bot className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Lead Qualification Template</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Lead Qualification Bot
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              AI-powered chatbot that qualifies leads, scores prospects, and routes hot opportunities to your sales team instantly
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
              >
                <span>Get This Template</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why You Need This */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Why You Need This Template
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The problems this automation solves
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyNeeded.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{item.problem}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              What's Included
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to automate lead qualification
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl border border-purple-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Set it up once, qualify leads forever
            </p>
          </div>

          <div className="space-y-6">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] rounded-xl flex items-center justify-center text-white font-bold text-xl">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">{step.step}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Results */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Expected Results</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">What sales teams achieve with this template</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {outcomes.map((outcome, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
              >
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] mb-2">
                  {outcome.metric}
                </div>
                <div className="text-lg font-bold text-white mb-3">{outcome.label}</div>
                <p className="text-sm text-gray-300">{outcome.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Automate Qualification?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Book a call and we'll set up this template for your team in under 48 hours</p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-white text-[#8B5CF6] rounded-xl font-semibold shadow-xl inline-flex items-center gap-2 group"
            >
              <span>Get This Template</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
