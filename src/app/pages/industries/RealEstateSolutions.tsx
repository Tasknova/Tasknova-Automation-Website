import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Home as HomeIcon,
  Target,
  MapPin,
  Users,
  Calendar,
  MessageSquare,
  FileText,
  Bell,
  ArrowRight,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function RealEstateSolutions() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const solutions = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Real Estate CRM Automation",
      description: "Capture leads from Zillow, Realtor.com, your website, and social media. AI qualifies, enriches with property preferences, and assigns to the right agent instantly.",
      benefits: ["98% lead capture rate", "Instant lead routing", "Automated follow-up sequences"],
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Listing Distribution System",
      description: "Upload once, distribute everywhere. Automatically sync listings to MLS, Zillow, Realtor.com, social media, and your website. Descriptions and images get formatted for each platform.",
      benefits: ["One-click distribution", "Automated updates", "Consistent branding"],
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Transaction Coordination Platform",
      description: "Automate the entire transaction workflow from offer to close. Track contingencies, deadlines, documents, and coordinate between agents, clients, lenders, and title companies.",
      benefits: ["Never miss a deadline", "Automated reminders", "Complete transaction visibility"],
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Client Communication Hub",
      description: "Unified inbox for email, SMS, and chat. AI drafts responses, schedules showings, sends property updates, and keeps clients engaged throughout the buying/selling process.",
      benefits: ["24/7 instant responses", "Personalized property alerts", "Automated nurturing"],
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Showing & Open House Automation",
      description: "Automated showing scheduling with calendar integration, confirmation reminders, and feedback collection. Virtual open house registration and follow-up.",
      benefits: ["Self-service scheduling", "Automated confirmations", "Instant feedback capture"],
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Document & Compliance System",
      description: "Digital document management with e-signature integration. Automated compliance tracking for disclosures, inspections, and regulatory requirements.",
      benefits: ["Paperless transactions", "Compliance automation", "Instant document access"],
    },
  ];

  const outcomes = [
    {
      metric: "98%",
      label: "Lead Capture Rate",
      description: "Never miss another inquiry from any platform",
    },
    {
      metric: "5x",
      label: "Faster Response Time",
      description: "Instant automated responses keep prospects engaged",
    },
    {
      metric: "40%",
      label: "More Closings Per Agent",
      description: "Automation handles operations so agents can focus on relationships",
    },
    {
      metric: "15+",
      label: "Hours Saved Weekly",
      description: "Eliminate manual data entry and follow-up work",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-[#7C3AED] rounded-full blur-[120px] opacity-20"
          animate={{ scale: [1, 1.2, 1], x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/industries" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Industries</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7C3AED]/10 border border-[#7C3AED]/20 rounded-full mb-6">
              <HomeIcon className="w-4 h-4 text-[#7C3AED]" />
              <span className="text-sm font-semibold text-[#7C3AED]">For Real Estate</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Close More Deals<br />With Intelligent Automation
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              AI-powered systems that capture every lead, automate follow-up, manage listings, and coordinate transactions so you can focus on closing deals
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
              How We Help Real Estate Professionals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Custom AI systems that automate lead management, listings, transactions, and client communication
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
                <div className="w-14 h-14 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-xl flex items-center justify-center text-white mb-6">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#7C3AED] flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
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
              What real estate professionals achieve with TaskNova automation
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#EC4899] mb-2">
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
      <section className="py-24 px-6 bg-gradient-to-br from-[#7C3AED] to-[#EC4899]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Close More Deals?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Book a free automation audit and discover how to capture 98% of leads and save 15+ hours weekly
            </p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#7C3AED] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group"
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