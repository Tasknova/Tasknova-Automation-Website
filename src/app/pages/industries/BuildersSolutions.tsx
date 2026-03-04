import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Building2,
  Calendar,
  Users,
  FileText,
  ClipboardCheck,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function BuildersSolutions() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const solutions = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Project Management Automation",
      description: "Automated project tracking from bid to completion. Real-time progress updates, milestone tracking, budget monitoring, and automated reporting for clients and stakeholders.",
      benefits: ["Real-time project visibility", "Automated status updates", "Budget tracking alerts"],
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Vendor Coordination System",
      description: "Centralize vendor and subcontractor management. Automated scheduling, work orders, payment tracking, and performance monitoring all in one system.",
      benefits: ["Streamlined vendor scheduling", "Automated work orders", "Payment tracking"],
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Document Workflow Platform",
      description: "Digital document management for contracts, permits, plans, and compliance. E-signature integration, version control, and automated compliance tracking.",
      benefits: ["Paperless operations", "Automated compliance", "Instant document access"],
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Client Communication Portal",
      description: "Keep clients informed with automated project updates, photo galleries, schedule changes, and milestone notifications. Reduce status calls by 80%.",
      benefits: ["Automated client updates", "Photo documentation", "Reduced status calls"],
    },
    {
      icon: <ClipboardCheck className="w-6 h-6" />,
      title: "Inspection & Quality Control",
      description: "Digital inspection checklists, photo documentation, issue tracking, and automated punch list management with mobile access for field teams.",
      benefits: ["Digital inspections", "Issue tracking", "Mobile field access"],
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: "Bid & Estimating Automation",
      description: "Automated takeoffs, material cost tracking, subcontractor bid management, and proposal generation. Turn around estimates in hours, not days.",
      benefits: ["Faster estimates", "Accurate material costs", "Automated proposals"],
    },
  ];

  const outcomes = [
    {
      metric: "30%",
      label: "Faster Project Completion",
      description: "Better coordination eliminates delays and bottlenecks",
    },
    {
      metric: "25%",
      label: "Higher Profit Margins",
      description: "Better tracking prevents cost overruns and waste",
    },
    {
      metric: "50%",
      label: "Less Admin Time",
      description: "Automation handles paperwork and status updates",
    },
    {
      metric: "100%",
      label: "Compliance Confidence",
      description: "Automated tracking ensures nothing falls through cracks",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute bottom-20 left-20 w-72 h-72 bg-[#F97316] rounded-full blur-[120px] opacity-20"
          animate={{ scale: [1, 1.3, 1], x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/industries" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Industries</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F97316]/10 border border-[#F97316]/20 rounded-full mb-6">
              <Building2 className="w-4 h-4 text-[#F97316]" />
              <span className="text-sm font-semibold text-[#F97316]">For Builders</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Streamline Projects<br />From Bid to Completion
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              AI-powered systems that automate project tracking, vendor coordination, documentation, and client communication so you can build faster and more profitably
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#F97316] to-[#DC2626] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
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
              How We Help Builders Scale
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Custom AI systems that eliminate manual tracking and coordination so you can build more projects profitably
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
                <div className="w-14 h-14 bg-gradient-to-br from-[#F97316] to-[#DC2626] rounded-xl flex items-center justify-center text-white mb-6">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.benefits.map((benefit, idx) => (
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

      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              The Results
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              What builders achieve with TaskNova automation systems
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#DC2626] mb-2">
                  {outcome.metric}
                </div>
                <div className="text-lg font-bold text-white mb-3">{outcome.label}</div>
                <p className="text-sm text-gray-300">{outcome.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-[#F97316] to-[#DC2626]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Build Smarter?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Book a free automation audit and discover how to complete projects 30% faster with better margins
            </p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#F97316] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group"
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