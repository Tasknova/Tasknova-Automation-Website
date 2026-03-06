import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Users,
  Target,
  Clock,
  Zap,
  BarChart3,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  TrendingDown,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function ApolloLeadExtractor() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const whyNeeded = [
    {
      icon: <Clock className="w-6 h-6" />,
      problem: "Onboarding Teams Waste 40% of Time Chasing Customers",
      description: "Customer success teams spend entire days sending reminder emails and following up on incomplete onboarding steps instead of delivering value.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      problem: "Customers Ghost During Onboarding",
      description: "Without proactive nudges, 30% of customers stall during onboarding and churn before they ever see value from your product.",
    },
    {
      icon: <TrendingDown className="w-6 h-6" />,
      problem: "Churn Risk Goes Undetected",
      description: "By the time you notice a customer hasn't completed onboarding, it's too late to recover them. Early warning systems don't exist.",
    },
  ];

  const features = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Track Stalled Onboarding Steps",
      description: "Monitors your onboarding workflow (product usage, training completion, integration setup) to identify exactly where customers get stuck and stop progressing.",
      benefits: ["Real-time step tracking", "Identify drop-off points", "Custom milestone monitoring"],
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Auto-Nudge Customers",
      description: "Automatically sends personalized email and Slack nudges when customers haven't completed a step within your target timeframe. Keeps momentum going.",
      benefits: ["Automated reminder sequences", "Multi-channel nudges", "Personalized messaging"],
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Flag Churn Risk During Onboarding",
      description: "AI analyzes engagement patterns, completion rates, and time gaps to predict which customers are at risk of churning before they finish onboarding.",
      benefits: ["Predictive churn scoring", "Early warning alerts", "Risk prioritization"],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Reduce Manual Follow-Ups",
      description: "Eliminates 90% of manual reminder emails, check-in messages, and status tracking. Frees your CS team to focus on high-touch support.",
      benefits: ["90% less manual work", "Automated check-ins", "More time for value delivery"],
    },
  ];

  const outcomes = [
    {
      metric: "40%",
      label: "Time Saved",
      description: "CS teams stop chasing and start delivering value",
    },
    {
      metric: "50%",
      label: "Faster Time-to-Value",
      description: "Automated nudges keep customers moving forward",
    },
    {
      metric: "30%",
      label: "Lower Onboarding Churn",
      description: "Early intervention saves at-risk customers",
    },
    {
      metric: "Zero",
      label: "Customers Forgotten",
      description: "Automated tracking catches every stalled customer",
    },
  ];

  const howItWorks = [
    {
      step: "Map Your Onboarding Workflow",
      description: "Define your onboarding milestones and success criteria (product setup, training completion, integration deployment, first value milestone, etc.).",
    },
    {
      step: "Connect Your Tools",
      description: "Integrate with your product analytics, CRM, email platform, and Slack. The system monitors customer progress across all touchpoints.",
    },
    {
      step: "AI Monitors Progress 24/7",
      description: "The Pro Implementation Manager continuously tracks each customer's onboarding journey, identifying stalls and predicting churn risk.",
    },
    {
      step: "Auto-Nudge & Alert",
      description: "Customers receive automated nudges when they stall. Your CS team gets Slack alerts when high-value customers are at risk.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#F97316] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#F97316] rounded-full blur-[120px] opacity-30"
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Templates</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F97316]/20 border border-[#F97316]/30 rounded-full mb-6">
              <Users className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">B2B SaaS Template</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Pro Implementation Manager
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your onboarding team spends 40% of time chasing customers. Track stalled onboarding steps, auto-nudge customers, and flag churn risk.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#F97316] to-[#FB923C] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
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
              The problems this automation solves for B2B SaaS companies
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
              Everything you need to automate customer onboarding tracking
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
                className="p-8 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border border-orange-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#F97316] to-[#FB923C] rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#F97316] flex-shrink-0 mt-0.5" />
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
              Set it up once, never miss an at-risk customer again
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
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#F97316] to-[#FB923C] rounded-full flex items-center justify-center text-white font-bold text-lg">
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

      {/* Outcomes */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Expected Results
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              What B2B SaaS companies achieve with this template
            </p>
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FB923C] mb-2">
                  {outcome.metric}
                </div>
                <div className="text-lg font-bold text-white mb-3">{outcome.label}</div>
                <p className="text-sm text-gray-300">{outcome.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#F97316] to-[#FB923C]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Automate Customer Onboarding?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Book a call and we'll set up this template for your team in under 48 hours
            </p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#F97316] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group"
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
