import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Users,
  Clock,
  DollarSign,
  FileText,
  BookOpen,
  Target,
  ArrowRight,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function ConsultantsSolutions() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const solutions = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Consultant Operations Platform",
      description: "End-to-end automation for proposals, contracts, project management, and deliverables. From first contact to project completion without manual work.",
      benefits: ["Automated workflows", "Integrated tools", "Complete visibility"],
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Client Onboarding Automation",
      description: "Streamlined intake forms, automated discovery calls scheduling, contract generation, payment processing, and project kickoff. All without manual coordination.",
      benefits: ["Instant onboarding", "Automated scheduling", "E-signature contracts"],
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Smart Time & Billing System",
      description: "Automatic time tracking, project-based billing, recurring invoices, payment reminders, and financial reporting. Know your profitability in real-time.",
      benefits: ["Automated time capture", "Smart invoicing", "Real-time profitability"],
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Knowledge Management Hub",
      description: "Centralized repository for frameworks, templates, playbooks, and client deliverables. AI-powered search and automatic documentation from projects.",
      benefits: ["Centralized knowledge", "AI-powered search", "Auto-documentation"],
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Proposal & Contract Automation",
      description: "Generate customized proposals and contracts from templates in minutes. Track engagement, automate follow-ups, and close deals faster with e-signatures.",
      benefits: ["5-minute proposals", "Engagement tracking", "Instant execution"],
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Revenue Intelligence",
      description: "Automated revenue forecasting, pipeline tracking, utilization monitoring, and profitability analysis by client, project, and service line.",
      benefits: ["Revenue forecasting", "Utilization tracking", "Profitability insights"],
    },
  ];

  const outcomes = [
    {
      metric: "20+",
      label: "Billable Hours Reclaimed",
      description: "Eliminate admin work and focus on high-value client delivery",
    },
    {
      metric: "60%",
      label: "Faster Client Onboarding",
      description: "Get clients from signed contract to kickoff in days, not weeks",
    },
    {
      metric: "100%",
      label: "Time Capture Rate",
      description: "Never lose billable hours to poor time tracking again",
    },
    {
      metric: "3x",
      label: "Proposal Efficiency",
      description: "Create and send proposals in minutes instead of hours",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#10B981] rounded-full blur-[120px] opacity-20"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/industries" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Industries</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#10B981]/10 border border-[#10B981]/20 rounded-full mb-6">
              <Users className="w-4 h-4 text-[#10B981]" />
              <span className="text-sm font-semibold text-[#10B981]">For Consultants</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Focus on Strategy<br />Automate Operations
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              AI-powered systems that automate administrative work, client onboarding, time tracking, and billing so you can focus on delivering high-value consulting services
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
              >
                <span>Book Free Automation Audit</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How We Help Consultants Scale
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Custom AI systems that eliminate admin work and maximize billable hours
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
                <div className="w-14 h-14 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-xl flex items-center justify-center text-white mb-6">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              The Results
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              What consultants achieve with TaskNova automation systems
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#059669] mb-2">
                  {outcome.metric}
                </div>
                <div className="text-lg font-bold text-white mb-3">{outcome.label}</div>
                <p className="text-sm text-gray-300">{outcome.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-[#10B981] to-[#059669]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Maximize Your Billable Hours?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Book a free automation audit and discover how to reclaim 20+ hours per week for high-value work
            </p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#10B981] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group"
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