import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Zap,
  Target,
  TrendingUp,
  Users,
  AlertTriangle,
  Clock,
  GitCommit,
  BarChart3,
  TrendingDown,
  Brain,
  Sparkles,
  ArrowRight,
  LineChart,
} from "lucide-react";
import BookingModal from "../components/BookingModal";

export default function AILeadEngine() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const features = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Auto Stall Detection",
      description: "Monitor ticket velocity across Jira, Linear, or Asana and automatically flag tickets that haven't moved in 48+ hours. Catch them before they derail your sprint.",
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Blocker Alerts",
      description: "Detect hidden blockers by analyzing ticket dependencies, assignee workload, and cross-team dependencies. Get alerts before standups, not after.",
    },
    {
      icon: <LineChart className="w-6 h-6" />,
      title: "Standup vs Reality Check",
      description: "Compare what's said in standups against actual ticket progress. Know when 'almost done' actually means 'just started'.",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Sprint Failure Prediction",
      description: "AI models predict sprint completion probability based on current velocity, blockers, and historical patterns. Know by Wednesday if you'll hit Friday.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Smart PM Alerts",
      description: "Only alert PMs and engineering leads when intervention is actually needed. No spam, just signal.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Real-Time Sprint Health Dashboard",
      description: "Visual dashboard showing sprint progress, at-risk tickets, team capacity, and bottlenecks. Updated in real-time from your project management tools.",
    },
  ];

  const capabilities = [
    "Integrates with Jira, Linear, Asana, GitHub, and GitLab",
    "Auto-detects stalled tickets in real-time",
    "Flags blockers before they cascade",
    "Compares standup updates vs actual progress",
    "Predicts sprint failure probability",
    "Sends alerts to PMs and engineering leads",
    "Reduces sprint chasing by 70%",
    "No manual status updates required",
  ];

  const benefits = [
    {
      metric: "70%",
      label: "Less Sprint Chasing",
      description: "Stop spending 10 hours per week asking 'what's the status?'",
    },
    {
      metric: "48hrs",
      label: "Earlier Blocker Detection",
      description: "Catch stalled tickets before they derail your entire sprint",
    },
    {
      metric: "3x",
      label: "Increased Productivity",
      description: "Free up time for strategic work instead of chasing tickets",
    },
    {
      metric: "90%",
      label: "Improved Sprint Success",
      description: "Achieve 90% of your sprint goals with better planning and execution",
    },
  ];

  const process = [
    {
      step: "1",
      title: "Connect",
      description: "Integrate with Jira, Linear, Asana, GitHub, or GitLab in minutes. No code required.",
    },
    {
      step: "2",
      title: "Monitor",
      description: "AI tracks ticket velocity, dependencies, and team capacity in real-time across all your sprint boards.",
    },
    {
      step: "3",
      title: "Detect",
      description: "Automatically identify stalled tickets, hidden blockers, and at-risk sprint goals before they cascade.",
    },
    {
      step: "4",
      title: "Alert",
      description: "Send smart notifications to PMs and engineering leads. Only when intervention is needed.",
    },
    {
      step: "5",
      title: "Report",
      description: "Weekly sprint health summaries showing completion probability, bottlenecks, and team utilization.",
    },
    {
      step: "6",
      title: "Improve",
      description: "Historical data shows patterns. Which tickets stall, which engineers are overloaded, which sprints succeed.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-[#2563EB] rounded-full blur-[120px] opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Home</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-full mb-6">
              <Target className="w-4 h-4 text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#2563EB]">70% Less Sprint Chasing</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Digital Scrum Master
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Stop spending 10 hours per week chasing sprint updates. Auto detects stalled tickets and alerts before failure.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How We Stop Sprint Chaos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our Digital Scrum Master monitors your project management tools and alerts you before tickets derail your sprint
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From first touch to qualified opportunity in minutes, not days
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0F172A] mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent -z-10"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Checklist */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What You Get
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to build a world-class lead generation system
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10"
              >
                <CheckCircle2 className="w-6 h-6 text-[#2563EB] flex-shrink-0 mt-0.5" />
                <span className="text-white font-medium">{capability}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              The Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real results from companies using our AI Lead Engine
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100"
              >
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED] mb-2">
                  {benefit.metric}
                </div>
                <div className="text-lg font-bold text-[#0F172A] mb-3">{benefit.label}</div>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#2563EB] to-[#7C3AED]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Fix Your Lead Generation?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's build an AI Lead Engine that captures, qualifies, and converts leads on autopilot
            </p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#2563EB] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group"
            >
              <span>Schedule a Strategy Call</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}