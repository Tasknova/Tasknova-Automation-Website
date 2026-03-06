import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Target,
  Users,
  Zap,
  BarChart3,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function SmartMeetingScheduler() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const whyNeeded = [
    {
      icon: <Clock className="w-6 h-6" />,
      problem: "Scheduling Back-and-Forth Wastes Time",
      description: "Sales teams waste 2+ hours per week in email tennis trying to find a time that works for both parties.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      problem: "Meetings Get Forgotten",
      description: "30% of scheduled meetings result in no-shows because there's no automated reminder and confirmation system.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      problem: "No Context Before Calls",
      description: "Reps show up to meetings without prospect context, leading to poor conversations and lower close rates.",
    },
  ];

  const features = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Smart Availability Detection",
      description: "Automatically syncs with your calendar, detects available slots, and presents options based on prospect timezone and preferences.",
      benefits: ["Multi-calendar sync", "Timezone detection", "Buffer time management"],
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI Meeting Qualification",
      description: "AI asks qualifying questions before allowing booking, ensuring only qualified prospects get on your calendar.",
      benefits: ["Custom qualification logic", "Lead scoring integration", "Auto-rejection of bad fits"],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Automated Reminders",
      description: "Send automated email and SMS reminders at strategic intervals (24 hours before, 1 hour before, and 15 minutes before).",
      benefits: ["Email & SMS reminders", "Custom reminder timing", "50% fewer no-shows"],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Pre-Meeting Intelligence",
      description: "Automatically enriches prospect data and sends briefing to your team with context, talking points, and preparation notes.",
      benefits: ["Auto prospect research", "Meeting briefs", "CRM data sync"],
    },
  ];

  const outcomes = [
    {
      metric: "2+",
      label: "Hours Saved Weekly",
      description: "Eliminate scheduling back-and-forth emails",
    },
    {
      metric: "50%",
      label: "Fewer No-Shows",
      description: "Automated reminders reduce missed meetings",
    },
    {
      metric: "3x",
      label: "Better Prep",
      description: "AI briefs ensure reps show up prepared",
    },
    {
      metric: "40%",
      label: "Higher Close Rate",
      description: "Better qualified meetings close faster",
    },
  ];

  const howItWorks = [
    {
      step: "Set Your Availability",
      description: "Connect your calendar and define your scheduling rules (meeting types, duration, buffer times, and blackout dates).",
    },
    {
      step: "Prospect Books Time",
      description: "Send your scheduling link via email or embed on your website. AI qualifies the prospect and shows available slots in their timezone.",
    },
    {
      step: "Auto-Confirm & Remind",
      description: "Meeting is added to both calendars automatically. System sends confirmation and reminder emails/SMS at strategic intervals.",
    },
    {
      step: "Get Pre-Meeting Brief",
      description: "Before each call, receive an AI-generated brief with prospect context, company research, and recommended talking points.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#10B981] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#10B981] rounded-full blur-[120px] opacity-30"
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Templates</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#10B981]/20 border border-[#10B981]/30 rounded-full mb-6">
              <Calendar className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Productivity Template</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Smart Meeting Scheduler
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              AI-powered meeting scheduling with qualification, automated reminders, and pre-meeting intelligence briefs
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#10B981] to-[#34D399] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
              >
                <span>Get This Template</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why You Need This */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Why You Need This Template
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The problems this automation solves
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyNeeded.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{item.problem}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              What's Included
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to automate meeting scheduling
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl border border-emerald-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#10B981] to-[#34D399] rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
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

      {/* How It Works */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Set it up once, never manually schedule again
            </p>
          </div>

          <div className="space-y-6">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#34D399] rounded-xl flex items-center justify-center text-white font-bold text-xl">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">{step.step}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Results */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Expected Results</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">What sales teams achieve with this template</p>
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
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#34D399] mb-2">
                  {outcome.metric}
                </div>
                <div className="text-lg font-bold text-white mb-3">{outcome.label}</div>
                <p className="text-sm text-gray-300">{outcome.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#10B981] to-[#34D399]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Automate Scheduling?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Book a call and we'll set up this template for your team in under 48 hours</p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-white text-[#10B981] rounded-xl font-semibold shadow-xl inline-flex items-center gap-2 group"
            >
              <span>Get This Template</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
