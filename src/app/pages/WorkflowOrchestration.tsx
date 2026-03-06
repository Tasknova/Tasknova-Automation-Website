import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Workflow,
  GitBranch,
  Zap,
  Clock,
  Shield,
  BarChart3,
  Target,
  Brain,
  Sparkles,
  ArrowRight,
  Settings,
  AlertTriangle,
  FileText,
  Network,
} from "lucide-react";
import BookingModal from "../components/BookingModal";

export default function WorkflowOrchestration() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const features = [
    {
      icon: <GitBranch className="w-6 h-6" />,
      title: "Dependency Conflict Detection",
      description: "Map dependencies across GitHub, Jira, and Slack to identify when frontend is blocked by backend. Catch it before standups reveal the problem.",
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Cross-Team Delay Alerts",
      description: "Flag coordination gaps early when one team is waiting on another team, preventing delays from cascading across the org.",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Weekly Coordination Summaries",
      description: "Generate executive summaries for VPs showing which teams are blocked, why, and how long they've been waiting.",
    },
    {
      icon: <Network className="w-6 h-6" />,
      title: "Dependency Mapping",
      description: "Visualize team dependencies across projects to understand which teams rely on which deliverables and when.",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Waiting Time Tracking",
      description: "Track how long teams wait for dependencies and identify patterns. Which teams are bottlenecks, which handoffs fail.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Leadership Dashboard",
      description: "Real-time visibility for VPs showing cross-team blockers, wait times, and intervention opportunities.",
    },
  ];

  const capabilities = [
    "Integrates with GitHub, Jira, Linear, Slack, and Asana",
    "Maps dependencies across teams automatically",
    "Detects when frontend is blocked by backend",
    "Alerts on coordination gaps before they cascade",
    "Generates weekly summaries for leadership",
    "Tracks team waiting times and bottlenecks",
    "Eliminates coordination delays",
    "No manual status updates required",
  ];

  const benefits = [
    {
      metric: "Zero",
      label: "Coordination Delays",
      description: "Know immediately when one team is blocked by another",
    },
    {
      metric: "5 days",
      label: "Earlier Intervention",
      description: "VPs see blockers before they derail entire projects",
    },
    {
      metric: "3x",
      label: "Faster Project Delivery",
      description: "Reduce project delivery time by up to 3x",
    },
    {
      metric: "90%",
      label: "Manual Work Eliminated",
      description: "Automate complex processes that previously required human intervention",
    },
    {
      metric: "24/7",
      label: "Always Running",
      description: "Workflows execute automatically around the clock without supervision",
    },
    {
      metric: "99.9%",
      label: "Reliability",
      description: "Built-in error handling ensures workflows complete successfully",
    },
    {
      metric: "10x",
      label: "Faster Processing",
      description: "Automation handles tasks in seconds that took hours manually",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute bottom-20 left-20 w-72 h-72 bg-[#2563EB] rounded-full blur-[120px] opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 9,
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
              <GitBranch className="w-4 h-4 text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#2563EB]">Zero Coordination Delays</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Cross Team Coordination Engine
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              When frontend waits for backend and nobody knows why. Detect conflicts and generate weekly summaries.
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
              How We Eliminate Cross-Team Bottlenecks
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our Cross Team Coordination Engine maps dependencies and alerts leadership before delays cascade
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

      {/* Capabilities Checklist */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What You Get
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to eliminate cross-team coordination bottlenecks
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
              Real results from companies using our Cross Team Coordination Engine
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
              Ready to Eliminate Coordination Delays?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's build a Cross Team Coordination Engine that detects blockers and alerts leadership before delays cascade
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