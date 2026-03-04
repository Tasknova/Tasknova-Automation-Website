import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Mail,
  Target,
  Users,
  Zap,
  BarChart3,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function ColdEmailSequencer() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const whyNeeded = [
    {
      icon: <Clock className="w-6 h-6" />,
      problem: "Manual Email Outreach Doesn't Scale",
      description: "Sales teams can't manually send hundreds of personalized follow-up emails while maintaining quality and timing.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      problem: "Poor Follow-Up Consistency",
      description: "80% of sales require 5+ follow-ups, but manual sequences are inconsistent and often forgotten completely.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      problem: "No Visibility Into What Works",
      description: "Without tracking and analytics, teams have no idea which messages, subject lines, or sequences actually convert.",
    },
  ];

  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI-Powered Personalization",
      description: "AI automatically personalizes each email based on prospect's company, role, recent activity, and pain points from your ICP.",
      benefits: ["Dynamic personalization", "Company research integration", "Role-based messaging"],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Multi-Step Sequences",
      description: "Build 5-10 touch sequences with smart timing, A/B testing, and behavioral triggers that adapt based on prospect engagement.",
      benefits: ["Unlimited sequence steps", "Smart timing optimization", "Behavioral branching"],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Engagement Tracking",
      description: "Track opens, clicks, replies, and conversions. See which messages perform best and optimize sequences in real-time.",
      benefits: ["Open & click tracking", "Reply detection", "Performance analytics"],
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Automated Follow-Ups",
      description: "Sequences automatically pause when prospects reply, reschedule based on timezone, and adjust based on engagement signals.",
      benefits: ["Auto-pause on reply", "Timezone optimization", "Smart send scheduling"],
    },
  ];

  const outcomes = [
    {
      metric: "35%",
      label: "Open Rate",
      description: "AI personalization drives higher open rates",
    },
    {
      metric: "8%",
      label: "Reply Rate",
      description: "Multi-touch sequences get 3x more replies",
    },
    {
      metric: "15+",
      label: "Hours Saved Weekly",
      description: "Eliminate manual email writing and follow-ups",
    },
    {
      metric: "5x",
      label: "More Outreach Volume",
      description: "Send 5x more emails without increasing headcount",
    },
  ];

  const howItWorks = [
    {
      step: "Build Your Sequence",
      description: "Create multi-step email sequences with your messaging framework. Set timing, add A/B tests, and define behavioral triggers.",
    },
    {
      step: "Import Prospects",
      description: "Import leads from your CRM, CSV, or connect directly to Apollo, LinkedIn, or other lead sources for automatic enrollment.",
    },
    {
      step: "AI Personalizes Each Email",
      description: "AI automatically personalizes every email based on prospect data, company research, recent activity, and your ICP criteria.",
    },
    {
      step: "Track & Optimize",
      description: "Monitor performance in real-time. See which messages convert best and optimize sequences based on data, not guesswork.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#3B82F6] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#3B82F6] rounded-full blur-[120px] opacity-30"
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Templates</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#3B82F6]/20 border border-[#3B82F6]/30 rounded-full mb-6">
              <Mail className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Sales Automation Template</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Cold Email Sequencer
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Multi-step cold email sequences with AI personalization, smart follow-ups, and engagement tracking
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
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
              Everything you need to automate cold email outreach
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
                className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#3B82F6] to-[#60A5FA] rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#3B82F6] flex-shrink-0 mt-0.5" />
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
              Set it up once, generate replies forever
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
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#3B82F6] to-[#60A5FA] rounded-xl flex items-center justify-center text-white font-bold text-xl">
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] mb-2">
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
      <section className="py-24 px-6 bg-gradient-to-br from-[#3B82F6] to-[#60A5FA]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Automate Cold Email?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Book a call and we'll set up this template for your team in under 48 hours</p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-white text-[#3B82F6] rounded-xl font-semibold shadow-xl inline-flex items-center gap-2 group"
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
