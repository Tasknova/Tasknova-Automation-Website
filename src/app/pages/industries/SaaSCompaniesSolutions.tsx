import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Laptop,
  Users,
  MessageSquare,
  TrendingUp,
  BarChart3,
  Zap,
  ArrowRight,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function SaaSCompaniesSolutions() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const solutions = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Customer Onboarding Engine",
      description: "Automated onboarding flows that guide users from signup to activation. Personalized email sequences, in-app guides, and milestone tracking to boost activation rates.",
      benefits: ["3x higher activation", "Automated welcome sequences", "Milestone tracking"],
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "AI Support Agent",
      description: "AI-powered support that handles common questions, troubleshooting, and account management 24/7. Escalates complex issues to your team with full context.",
      benefits: ["24/7 instant support", "80% ticket deflection", "Smart escalation"],
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Engagement Automation Platform",
      description: "Behavioral triggers that send the right message at the right time based on user actions, feature usage, and engagement patterns to drive adoption and retention.",
      benefits: ["Behavioral triggers", "Usage-based messaging", "Churn prevention"],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Product Analytics Hub",
      description: "Unified analytics combining product usage, customer data, revenue metrics, and support interactions. AI-powered insights surface opportunities and risks automatically.",
      benefits: ["Unified data view", "AI-powered insights", "Predictive analytics"],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Expansion Revenue Engine",
      description: "Identify and act on upsell and cross-sell opportunities automatically. Trigger upgrade prompts, usage-based offers, and expansion conversations at the right moment.",
      benefits: ["Automated upsell triggers", "Usage-based pricing", "Expansion opportunities"],
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Customer Success Automation",
      description: "Automate health scoring, risk detection, QBR scheduling, and success touchpoints. Keep customers engaged and reduce churn without scaling your CS team.",
      benefits: ["Automated health scoring", "Churn prediction", "Proactive outreach"],
    },
  ];

  const outcomes = [
    {
      metric: "3x",
      label: "Higher Activation Rate",
      description: "Automated onboarding gets users to value faster",
    },
    {
      metric: "80%",
      label: "Support Tickets Deflected",
      description: "AI handles common questions so your team focuses on complex issues",
    },
    {
      metric: "40%",
      label: "Lower Churn Rate",
      description: "Proactive engagement keeps customers happy and retained",
    },
    {
      metric: "2x",
      label: "Expansion Revenue",
      description: "Automated upsell triggers capture more revenue per customer",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-20 right-1/4 w-80 h-80 bg-[#6366F1] rounded-full blur-[120px] opacity-20"
          animate={{ scale: [1, 1.2, 1], x: [0, -40, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/industries" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Industries</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6366F1]/10 border border-[#6366F1]/20 rounded-full mb-6">
              <Laptop className="w-4 h-4 text-[#6366F1]" />
              <span className="text-sm font-semibold text-[#6366F1]">For SaaS Companies</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Automate Growth<br />& Customer Success
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              AI-powered systems that automate customer onboarding, support, engagement, and expansion so you can grow faster without scaling headcount
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#6366F1] to-[#2563EB] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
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
              How We Help SaaS Companies Scale
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Custom AI systems that automate customer success and drive growth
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
                <div className="w-14 h-14 bg-gradient-to-br from-[#6366F1] to-[#2563EB] rounded-xl flex items-center justify-center text-white mb-6">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#6366F1] flex-shrink-0 mt-0.5" />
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
              What SaaS companies achieve with TaskNova automation systems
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#2563EB] mb-2">
                  {outcome.metric}
                </div>
                <div className="text-lg font-bold text-white mb-3">{outcome.label}</div>
                <p className="text-sm text-gray-300">{outcome.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-[#6366F1] to-[#2563EB]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Scale Your SaaS?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Book a free automation audit and discover how to 3x activation and cut churn by 40%
            </p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#6366F1] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group"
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