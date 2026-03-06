import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, CheckCircle2, GitBranch, Clock, Users, Zap, TrendingUp, ArrowRight, AlertTriangle, BarChart3 } from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function WhatsAppNurtureEngine() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const whyNeeded = [
    { icon: <Clock className="w-6 h-6" />, problem: "Frontend Waits for Backend (Nobody Knows Why)", description: "Cross-team dependencies create invisible blockers. Frontend ships features that can't go live because backend isn't ready, but nobody flagged it early." },
    { icon: <Users className="w-6 h-6" />, problem: "VPs Spend 10+ Hours Weekly on Coordination", description: "Leadership wastes entire days in sync meetings trying to understand who's blocked by whom and where to intervene." },
    { icon: <TrendingUp className="w-6 h-6" />, problem: "Delays Cascade Before Anyone Notices", description: "A 2-day backend delay becomes a 2-week product delay because the coordination gap wasn't caught early." },
  ];

  const features = [
    { icon: <GitBranch className="w-6 h-6" />, title: "Detect Dependency Conflicts", description: "Maps dependencies across GitHub, Jira, and Slack to identify when one team is blocked waiting for another team's work to complete.", benefits: ["Real-time dependency tracking", "Cross-tool analysis", "Proactive conflict detection"] },
    { icon: <AlertTriangle className="w-6 h-6" />, title: "Flag Cross-Team Delays", description: "Automatically alerts when Team A's work is blocked by Team B's delayed ticket, giving leadership time to intervene before it cascades.", benefits: ["Instant Slack alerts", "Escalation workflows", "48hrs earlier visibility"] },
    { icon: <BarChart3 className="w-6 h-6" />, title: "Generate Weekly Coordination Summary", description: "AI compiles a weekly report for VPs showing all cross-team dependencies, blockers, and coordination gaps. No manual status gathering required.", benefits: ["Auto-generated reports", "Executive-level summaries", "Trend analysis"] },
    { icon: <Zap className="w-6 h-6" />, title: "Reduce VP Oversight Hours", description: "Eliminates 80% of coordination meetings by giving leadership real-time visibility into cross-team status without constant check-ins.", benefits: ["10+ hours saved weekly", "Real-time dashboards", "No more sync meetings"] },
  ];

  const outcomes = [
    { metric: "70%", label: "Fewer Coordination Delays", description: "Catch cross-team blockers before they cascade" },
    { metric: "10hrs", label: "VP Time Saved Weekly", description: "Eliminate manual coordination check-ins" },
    { metric: "48hrs", label: "Earlier Detection", description: "Flag dependency conflicts before they derail projects" },
    { metric: "100%", label: "Cross-Team Visibility", description: "Real-time dependency tracking without meetings" },
  ];

  const howItWorks = [
    { step: "Connect Your Tools", description: "Integrate with GitHub, Jira, Linear, and Slack. One-time setup takes 15 minutes." },
    { step: "Map Team Dependencies", description: "AI analyzes your project management tools to understand which teams depend on each other and where coordination gaps exist." },
    { step: "Monitor 24/7", description: "The Coordination Engine continuously watches for blockers, delays, and dependency conflicts across all teams." },
    { step: "Get Proactive Alerts & Reports", description: "Receive Slack alerts when cross-team blockers emerge, plus weekly executive summaries for leadership." },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#f97316] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <motion.div className="absolute top-1/3 right-1/3 w-96 h-96 bg-[#f97316] rounded-full blur-[120px] opacity-20" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 9, repeat: Infinity }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Templates</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 border border-orange-500/30 rounded-full mb-6">
              <GitBranch className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Product Companies Template</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">Cross Team Coordination Engine</h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              When frontend waits for backend and nobody knows why. Detect dependency conflicts, flag cross-team delays, and generate weekly summaries.
            </p>

            <motion.button onClick={() => setIsBookingOpen(true)} whileHover={{ scale: 1.05 }} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold shadow-xl flex items-center gap-2 mx-auto group">
              <span>Get This Template</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">Why You Need This Template</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">The problems this automation solves for product companies</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {whyNeeded.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{item.problem}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">What's Included</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Everything you need to automate cross-team coordination</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-100">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Set it up once, coordinate teams forever</p>
          </div>
          <div className="space-y-6">
            {howItWorks.map((step, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg">{index + 1}</div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">{step.step}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Expected Results</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">What product companies achieve with this template</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {outcomes.map((outcome, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500 mb-2">{outcome.metric}</div>
                <div className="text-lg font-bold text-white mb-3">{outcome.label}</div>
                <p className="text-sm text-gray-300">{outcome.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-orange-500 to-red-500">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Eliminate Coordination Chaos?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Book a call and we'll set up this template for your team in under 48 hours</p>
            <motion.button onClick={() => setIsBookingOpen(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-white text-orange-500 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group">
              <span>Get This Template</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
