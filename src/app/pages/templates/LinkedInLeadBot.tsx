import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Target,
  Users,
  Zap,
  BarChart3,
  Clock,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  GitBranch,
} from "lucide-react";
import BookingModal from "../../components/BookingModal";

export default function LinkedInLeadBot() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const whyNeeded = [
    {
      icon: <Clock className="w-6 h-6" />,
      problem: "PMs Spend 15+ Hours Weekly Chasing Updates",
      description: "Product managers waste entire days tracking down ticket status, asking for blockers, and manually updating stakeholders instead of doing strategic work.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      problem: "Blockers Discovered Too Late",
      description: "Critical issues stay hidden until standup or sprint retro. By the time leadership knows, the sprint is already at risk.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      problem: "Engineering Teams Interrupted Constantly",
      description: "Developers lose flow state answering 'what's the status?' messages. Constant context-switching kills productivity.",
    },
  ];

  const features = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Auto-Detect Stalled Tickets",
      description: "Monitors Jira, Linear, or Asana in real-time to identify tickets that haven't moved in 48+ hours, exceed story point estimates, or have unusual activity patterns.",
      benefits: ["24/7 ticket monitoring", "Early warning system", "Zero manual tracking"],
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Flag Hidden Blockers",
      description: "AI analyzes ticket comments, PR activity, and Slack conversations to detect blockers before they're formally reported in standup.",
      benefits: ["Proactive blocker detection", "Cross-tool analysis", "48hrs faster escalation"],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Compare Talk vs Progress",
      description: "Cross-references what engineers say in standup (via Slack or meeting notes) against actual ticket movement to surface misalignment early.",
      benefits: ["Accountability without micromanagement", "Real-time sprint health", "Transparent progress tracking"],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Alert Before Sprint Failure",
      description: "Sends automated alerts to PMs and engineering leads when velocity drops, scope creeps, or burndown charts predict sprint failure.",
      benefits: ["Predictive sprint analytics", "Slack/email alerts", "No more surprise failures"],
    },
  ];

  const outcomes = [
    {
      metric: "15hrs",
      label: "Saved Per Week",
      description: "PMs stop chasing updates and focus on product strategy",
    },
    {
      metric: "70%",
      label: "Less Sprint Overhead",
      description: "Reduce status meetings and manual tracking work",
    },
    {
      metric: "48hrs",
      label: "Earlier Detection",
      description: "Catch blockers before they derail your sprint",
    },
    {
      metric: "100%",
      label: "Sprint Visibility",
      description: "Real-time health dashboard without interrupting engineers",
    },
  ];

  const howItWorks = [
    {
      step: "Connect Your Tools",
      description: "Integrate with Jira, Linear, or Asana + Slack. One-time setup takes 10 minutes.",
    },
    {
      step: "Set Your Thresholds",
      description: "Define what counts as 'stalled' (e.g., no movement in 48hrs), velocity targets, and alert preferences.",
    },
    {
      step: "AI Monitors 24/7",
      description: "The Digital Scrum Master continuously watches ticket velocity, analyzes comments, and detects patterns indicating risk.",
    },
    {
      step: "Get Proactive Alerts",
      description: "Receive Slack notifications when tickets stall, blockers emerge, or sprint health degrades. Catch issues before it's too late.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#2563EB] to-[#0F172A]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#2563EB] rounded-full blur-[120px] opacity-30"
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Templates</span>
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB]/20 border border-[#2563EB]/30 rounded-full mb-6">
              <Target className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Engineering Teams Template</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Digital Scrum Master
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Stop spending 10 hours per week chasing sprint updates. Auto detects stalled tickets, flags hidden blockers, and alerts before sprint failure.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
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
              The problems this automation solves for product and engineering teams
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
              Everything you need to automate sprint tracking and blocker detection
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
                className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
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

      {/* How It Works */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Set it up once, monitor sprints forever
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
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-full flex items-center justify-center text-white font-bold text-lg">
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

      {/* Outcomes */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] to-[#1e293b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Expected Results
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              What product and engineering teams achieve with this template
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
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Automate Sprint Tracking?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Book a call and we'll set up this template for your team in under 48 hours
            </p>
            <motion.button
              onClick={() => setIsBookingOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#2563EB] rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 group"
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
