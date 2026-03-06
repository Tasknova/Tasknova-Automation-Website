import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Users,
  Receipt,
  TrendingUp,
  BarChart3,
  AlertTriangle,
  Clock,
  FileText,
  CheckSquare,
  Brain,
  Sparkles,
  ArrowRight,
  Bell,
  UserCheck,
} from "lucide-react";
import BookingModal from "../components/BookingModal";

export default function RevenueOperations() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const features = [
    {
      icon: <CheckSquare className="w-6 h-6" />,
      title: "Auto-Track Onboarding Milestones",
      description: "Monitor customer progress across HubSpot, Notion, or project management tools. Know which customers are stuck before they churn.",
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Stalled Customer Alerts",
      description: "Get notifications when customers haven't completed milestones in 7+ days. Catch them before frustration turns into churn.",
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: "Auto-Send Follow-Up Reminders",
      description: "Automatically send personalized reminders to customers who are behind on implementation. No manual tracking needed.",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Weekly Implementation Reports",
      description: "Generate summaries for customer success managers showing which customers are on track, which are at risk, and where to intervene.",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Time-to-Value Tracking",
      description: "Measure average time to complete onboarding and identify bottlenecks. Which steps slow customers down, which CSMs need support.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "CSM Dashboard",
      description: "Real-time visibility for customer success teams showing implementation health, at-risk customers, and intervention opportunities.",
    },
  ];

  const capabilities = [
    "Integrates with HubSpot, Salesforce, Notion, and project tools",
    "Tracks onboarding milestones automatically",
    "Detects stalled customers in real-time",
    "Sends personalized follow-up reminders",
    "Generates weekly reports for CSMs",
    "Measures time-to-value and bottlenecks",
    "Reduces CS chasing time by 40%",
    "No manual customer tracking required",
  ];

  const benefits = [
    {
      metric: "40%",
      label: "Less Chasing Time",
      description: "Your onboarding team spends less time chasing customers",
    },
    {
      metric: "7 days",
      label: "Earlier Intervention",
      description: "Know when customers are stuck before they ghost you",
    },
    {
      metric: "3x",
      label: "Increased Efficiency",
      description: "Automate onboarding and improve customer satisfaction",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2563EB] rounded-full blur-[120px] opacity-20"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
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
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7C3AED]/10 border border-[#7C3AED]/20 rounded-full mb-6">
              <Users className="w-4 h-4 text-[#7C3AED]" />
              <span className="text-sm font-semibold text-[#7C3AED]">40% Less CS Chasing</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Pro Implementation Manager
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your onboarding team spends 40% of time chasing customers. Auto track milestones and send reminders.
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
              How We Track Implementation Progress
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our Pro Implementation Manager monitors customer milestones and alerts CSMs before customers churn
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
              Everything you need to automate implementation tracking and reduce customer chasing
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
              Real results from companies using our Pro Implementation Manager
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
              Ready to Automate Implementation Tracking?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's build a Pro Implementation Manager that monitors milestones and alerts CSMs before customers churn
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