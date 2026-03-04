import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Briefcase,
  Users,
  Target,
  BarChart3,
  Zap,
  Clock,
  DollarSign,
  TrendingUp,
  Sparkles,
  ArrowRight,
  FileText,
  MessageSquare,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function AgenciesSolutions() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const solutions = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "AI Lead Engine",
      description: "Capture leads from your website, ads, and content marketing. AI automatically qualifies, scores, and routes them to the right account manager with personalized follow-up sequences.",
      benefits: ["Capture 100% of inbound leads", "Qualify leads in real-time", "Route to right person instantly"],
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Client Portal Automation",
      description: "Give clients 24/7 access to project status, deliverables, reports, and communication history. Automated updates keep everyone in sync without manual work.",
      benefits: ["Reduce status update requests", "Centralize all client assets", "Automate progress reporting"],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Smart Reporting System",
      description: "Automatically generate client reports pulling data from Google Analytics, Facebook Ads, Google Ads, and your CRM. Branded PDFs delivered on schedule.",
      benefits: ["Save 10+ hours per week", "Consistent branded reports", "Real-time data always current"],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Team Workflow Automation",
      description: "Automate project kickoffs, task assignments, approval workflows, and internal communication. Keep projects moving without constant manual coordination.",
      benefits: ["Projects start automatically", "Tasks assigned based on rules", "No more bottlenecks"],
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Proposal & Contract Automation",
      description: "Generate proposals and contracts automatically from templates with dynamic pricing, scope, and terms. E-signature integration for instant execution.",
      benefits: ["Send proposals in minutes", "Track opens and engagement", "Close deals faster"],
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Revenue Operations",
      description: "Automate invoicing, payment tracking, and financial reporting. Know your MRR, churn, and profitability in real-time without spreadsheets.",
      benefits: ["Automated monthly invoicing", "Track payments effortlessly", "Real-time revenue metrics"],
    },
  ];

  const outcomes = [
    {
      metric: "10+",
      label: "Hours Saved Weekly",
      description: "Eliminate manual reporting, status updates, and administrative work",
    },
    {
      metric: "50%",
      label: "Faster Client Onboarding",
      description: "Automated workflows get clients from signed to launched in days",
    },
    {
      metric: "3x",
      label: "More Clients Per Team Member",
      description: "Automation handles repetitive work so teams can scale delivery",
    },
    {
      metric: "100%",
      label: "Lead Capture Rate",
      description: "Never miss another inbound lead from any channel",
    },
  ];

  const process = [
    {
      step: "Audit",
      title: "Analyze Your Current Workflow",
      description: "We map your client delivery process, identify bottlenecks, and find automation opportunities saving 20+ hours per week.",
    },
    {
      step: "Design",
      title: "Build Custom Automation Systems",
      description: "We design AI-powered systems for lead management, client reporting, onboarding workflows, and team coordination tailored to your agency.",
    },
    {
      step: "Implement",
      title: "Deploy & Train Your Team",
      description: "We implement the automations, integrate with your existing tools, and train your team on the new systems.",
    },
    {
      step: "Scale",
      title: "Grow Without Headcount",
      description: "Your team focuses on strategy and creative work while AI handles operations, reporting, and client communication.",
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
            to="/industries"
            className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Industries</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-full mb-6">
              <Briefcase className="w-4 h-4 text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#2563EB]">For Agencies</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Scale Client Delivery<br />Without Scaling Headcount
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              AI-powered systems that automate client reporting, lead management, onboarding, and operations so your team can focus on delivering results
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
              >
                <span>Book Free Automation Audit</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How We Help Agencies Scale
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Custom AI systems that eliminate manual work and let you serve more clients with the same team
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-xl flex items-center justify-center text-white mb-6">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From audit to implementation in 4 weeks
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg mb-4">
                    {index + 1}
                  </div>
                  <div className="text-sm font-semibold text-[#2563EB] uppercase tracking-wide mb-2">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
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
              The Results
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              What agencies achieve with TaskNova automation systems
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED] mb-2">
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
      <section className="py-24 px-6 bg-gradient-to-br from-[#2563EB] to-[#7C3AED]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Scale Your Agency?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Book a free automation audit and we'll show you exactly how to save 20+ hours per week
            </p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#2563EB] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group"
            >
              <span>Book Free Automation Audit</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}