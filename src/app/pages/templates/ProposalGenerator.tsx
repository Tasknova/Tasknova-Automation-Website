import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Target,
  Users,
  Zap,
  BarChart3,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function ProposalGenerator() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const whyNeeded = [
    {
      icon: <Clock className="w-6 h-6" />,
      problem: "Proposals Take Hours to Create",
      description: "Sales teams spend 3-5 hours per proposal manually copying data, customizing templates, and formatting documents.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      problem: "Inconsistent Proposal Quality",
      description: "Different reps create different quality proposals, leading to inconsistent brand experience and lower close rates.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      problem: "No Tracking or Follow-Up",
      description: "Teams have no visibility into whether prospects opened, read, or signed proposals, leading to missed opportunities.",
    },
  ];

  const features = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Template Library",
      description: "Pre-built, professional proposal templates for different industries, deal types, and service offerings with your branding.",
      benefits: ["Industry-specific templates", "Custom branding", "Version control"],
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Dynamic Content",
      description: "Automatically populates proposals with CRM data, pricing, custom variables, and client-specific details from your database.",
      benefits: ["Auto-populate from CRM", "Dynamic pricing tables", "Custom variables"],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "E-Signature Integration",
      description: "Built-in e-signature workflow allows prospects to review and sign proposals instantly without leaving the document.",
      benefits: ["Instant e-signatures", "Legal compliance", "Mobile-friendly signing"],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Tracking & Analytics",
      description: "Track when proposals are opened, how long prospects spend on each section, and get notified when they're ready to sign.",
      benefits: ["Real-time notifications", "Engagement analytics", "Section-level tracking"],
    },
  ];

  const outcomes = [
    {
      metric: "5min",
      label: "Per Proposal",
      description: "Generate professional proposals in minutes",
    },
    {
      metric: "78%",
      label: "Faster Turnaround",
      description: "Send proposals same-day instead of next week",
    },
    {
      metric: "45%",
      label: "Higher Close Rate",
      description: "Professional, fast proposals close more deals",
    },
    {
      metric: "100%",
      label: "Visibility",
      description: "Know exactly when prospects engage",
    },
  ];

  const howItWorks = [
    {
      step: "Select Template",
      description: "Choose from pre-built templates or create custom ones with your branding, messaging, and service offerings.",
    },
    {
      step: "Auto-Populate Data",
      description: "System automatically pulls client data, pricing, terms, and custom variables from your CRM and deal records.",
    },
    {
      step: "Customize & Send",
      description: "Make any final customizations, preview the proposal, and send it to your prospect with one click.",
    },
    {
      step: "Track & Close",
      description: "Get real-time notifications when prospects open, view, and sign. Follow up at the perfect moment to close the deal.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#EF4444] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#EF4444] rounded-full blur-[120px] opacity-30"
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Templates</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#EF4444]/20 border border-[#EF4444]/30 rounded-full mb-6">
              <FileText className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Sales Template</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Proposal Generator
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Generate professional, customized proposals automatically from CRM data with e-signature and engagement tracking
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#EF4444] to-[#F87171] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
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
              Everything you need to automate proposal creation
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
                className="p-8 bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl border border-red-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#EF4444] to-[#F87171] rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#EF4444] flex-shrink-0 mt-0.5" />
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
              Set it up once, generate proposals in minutes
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
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#EF4444] to-[#F87171] rounded-xl flex items-center justify-center text-white font-bold text-xl">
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#EF4444] to-[#F87171] mb-2">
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
      <section className="py-24 px-6 bg-gradient-to-br from-[#EF4444] to-[#F87171]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Automate Proposals?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Book a call and we'll set up this template for your team in under 48 hours</p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-white text-[#EF4444] rounded-xl font-semibold shadow-xl inline-flex items-center gap-2 group"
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
