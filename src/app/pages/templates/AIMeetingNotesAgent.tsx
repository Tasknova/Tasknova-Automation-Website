import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, CheckCircle2, Briefcase, Clock, Users, BarChart3, Zap, ArrowRight, Sparkles, AlertTriangle, Database } from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function AIMeetingNotesAgent() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const whyNeeded = [
    { icon: <Clock className="w-6 h-6" />, problem: "Reps Spend 5+ Hours Weekly on CRM Input", description: "Sales reps waste time manually logging calls, meetings, and emails instead of selling. CRM hygiene suffers because manual entry is painful." },
    { icon: <Users className="w-6 h-6" />, problem: "Pipeline Data is Always Outdated", description: "Managers make decisions on incomplete data because reps forget to update deal stages, next steps, and close dates." },
    { icon: <BarChart3 className="w-6 h-6" />, problem: "Deals Go Dormant Without Warning", description: "Opportunities slip through the cracks because nobody notices when a prospect goes silent for 2+ weeks." },
  ];

  const features = [
    { icon: <Zap className="w-6 h-6" />, title: "Auto Log Call Outcomes", description: "Automatically transcribe calls and sync outcomes, key discussion points, and next steps to your CRM deal record. Works with Zoom, Google Meet, and phone systems.", benefits: ["Auto-transcribe calls", "Sync to HubSpot/Salesforce", "Zero manual logging"] },
    { icon: <CheckCircle2 className="w-6 h-6" />, title: "Auto Create Follow-Up Tasks", description: "AI analyzes conversation outcomes and automatically creates follow-up tasks with due dates, priorities, and context—so reps never miss a next step.", benefits: ["AI-generated tasks", "Auto-assign to reps", "Smart due dates"] },
    { icon: <AlertTriangle className="w-6 h-6" />, title: "Alert on Dormant Deals", description: "Monitors deal activity and sends Slack alerts when opportunities haven't been touched in 7+ days, preventing revenue leakage.", benefits: ["Proactive alerts", "Customizable thresholds", "Slack/email notifications"] },
    { icon: <Database className="w-6 h-6" />, title: "Reduce Manual CRM Input", description: "Automatically updates deal stages, contact info, and activity history based on email, calendar, and call data—keeping your CRM clean without manual work.", benefits: ["90% less manual entry", "Real-time updates", "Complete activity history"] },
  ];

  const outcomes = [
    { metric: "90%", label: "Less CRM Input", description: "Reps spend time selling, not updating Salesforce" },
    { metric: "5hrs", label: "Saved Per Week", description: "Per sales rep on manual data entry" },
    { metric: "98%", label: "Data Accuracy", description: "Complete, up-to-date pipeline without manual work" },
    { metric: "Zero", label: "Missed Follow-Ups", description: "Automated task creation catches everything" },
  ];

  const howItWorks = [
    { step: "Connect Your CRM & Tools", description: "Integrate with HubSpot, Salesforce, or Pipedrive + your call, email, and calendar platforms. One-time 15-minute setup." },
    { step: "AI Monitors Activity", description: "The CRM Coordinator watches all sales activity—calls, emails, meetings, calendar events—and extracts key information automatically." },
    { step: "Auto-Log & Update", description: "Call notes, email outcomes, and meeting summaries are automatically logged to the right deal and contact records in your CRM." },
    { step: "Get Proactive Alerts", description: "Receive Slack notifications when deals go dormant, follow-ups are overdue, or pipeline hygiene needs attention." },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#7C3AED] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <motion.div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7C3AED] rounded-full blur-[120px] opacity-30" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Templates</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7C3AED]/20 border border-[#7C3AED]/30 rounded-full mb-6">
              <Briefcase className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Sales Teams Template</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">CRM Coordinator</h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your CRM should not depend on your reps remembering to update it. Auto log call outcomes, create follow-up tasks, and alert on dormant deals.
            </p>

            <motion.button onClick={() => setIsBookingOpen(true)} whileHover={{ scale: 1.05 }} className="px-8 py-4 bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white rounded-xl font-semibold shadow-xl flex items-center gap-2 mx-auto group">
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
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">The problems this automation solves for sales teams</p>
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
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Everything you need to automate CRM hygiene and pipeline management</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
                <div className="w-14 h-14 bg-gradient-to-br from-[#7C3AED] to-pink-500 rounded-xl flex items-center justify-center text-white mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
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

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Set it up once, maintain perfect CRM hygiene forever</p>
          </div>
          <div className="space-y-6">
            {howItWorks.map((step, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#7C3AED] to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg">{index + 1}</div>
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
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">What sales teams achieve with this template</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {outcomes.map((outcome, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-pink-500 mb-2">{outcome.metric}</div>
                <div className="text-lg font-bold text-white mb-3">{outcome.label}</div>
                <p className="text-sm text-gray-300">{outcome.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-[#7C3AED] to-pink-500">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Automate Your CRM?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Book a call and we'll set up this template for your team in under 48 hours</p>
            <motion.button onClick={() => setIsBookingOpen(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-white text-[#7C3AED] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group">
              <span>Get This Template</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
