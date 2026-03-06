import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import {
  ArrowRight,
  Sparkles,
  Zap,
  Bot,
  TrendingUp,
  Users,
  Target,
  Database,
  LineChart,
  DollarSign,
  CheckCircle2,
  Briefcase,
  Home as HomeIcon,
  Building2,
  Laptop,
  GitBranch,
} from "lucide-react";
import BookingModal from "../components/BookingModal";
import RotatingHeadlineText from "../components/RotatingHeadlineText";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="bg-white">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0F172A]">
        {/* Animated Background Grid */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          <motion.div
            className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2563EB] rounded-full blur-[150px] opacity-20"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#7C3AED] rounded-full blur-[150px] opacity-20"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.25, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
                <span className="text-sm text-white font-medium">
                  AI Systems Architecture
                </span>
              </div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight"
              >
                TEST - Automate Your{" "}
                <RotatingHeadlineText 
                  words={["Sales", "Marketing", "Operations", "Support", "Workflows", "Revenue"]}
                  interval={2000}
                  className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent"
                />
              </motion.h1>

              <p className="text-xl text-gray-300 leading-relaxed max-w-xl">
                We build AI systems that handle the repetitive work your team hates doing. So you can focus on growing.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Free Automation Audit
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.div whileHover={{ scale: 1.02 }}>
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                  >
                    View Systems
                  </Link>
                </motion.div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {[
                  { value: "70%", label: "Less Sprint Chasing" },
                  { value: "90%", label: "CRM Auto-Updated" },
                  { value: "40%", label: "Faster Onboarding" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <div className="text-3xl font-bold bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual - Enhanced Automation Flow */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative">
                {/* Floating Cards */}
                <div className="space-y-4">
                  {[
                    { icon: Zap, color: "from-[#2563EB] to-[#1d4ed8]", delay: 0 },
                    { icon: Bot, color: "from-[#7C3AED] to-[#6d28d9]", delay: 0.1 },
                    { icon: TrendingUp, color: "from-[#2563EB] to-[#7C3AED]", delay: 0.2 },
                  ].map((node, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + node.delay }}
                      whileHover={{ scale: 1.02, x: -5 }}
                    >
                      <div className={`w-14 h-14 bg-gradient-to-br ${node.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                        <node.icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="h-3 bg-white/20 rounded w-36 mb-2"></div>
                        <div className="h-2 bg-white/10 rounded w-24"></div>
                      </div>
                      <motion.div
                        className="w-3 h-3 bg-green-400 rounded-full"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/30 to-[#7C3AED]/30 blur-3xl -z-10 rounded-3xl opacity-50"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logo Cloud / Trust Bar */}
      <section className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 mb-8">
            TRUSTED BY GROWTH-FOCUSED BUSINESSES
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-40">
            {["Agency", "RealEst", "Build Co", "Consult", "SaaS"].map((name, index) => (
              <div key={index} className="text-center text-2xl font-bold text-gray-400">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section - Enhanced */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl lg:text-6xl font-bold text-[#0F172A] mb-6 leading-tight"
            >
              Manual Work Is
              <br />
              <span className="text-red-600">Killing Your Growth</span>
            </motion.h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every hour your team spends on repetitive tasks? That's an hour they're not growing your business.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: "Lost Leads",
                description: "Prospects slip through while you're drowning in manual follow-ups. By the time you reach out, they've already gone with someone faster.",
                stat: "40%",
                statLabel: "leads lost",
              },
              {
                icon: Target,
                title: "Manual Follow-ups",
                description: "Hours every day. Just emailing, calling, checking in. Over and over.",
                stat: "10hrs",
                statLabel: "wasted daily",
              },
              {
                icon: Database,
                title: "Scattered Data",
                description: "Half your info lives in one tool, the other half somewhere else. Nobody knows what's actually happening.",
                stat: "5+",
                statLabel: "tools used",
              },
              {
                icon: Zap,
                title: "Operational Chaos",
                description: "Your best people spend 60% of their time on admin instead of the work they were hired to do.",
                stat: "60%",
                statLabel: "time on admin",
              },
            ].map((problem, index) => (
              <motion.div
                key={index}
                className="group p-8 bg-white rounded-2xl border-2 border-gray-200 hover:border-red-500 hover:shadow-2xl transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-100 transition-colors">
                  <problem.icon className="w-7 h-7 text-red-600" />
                </div>
                <div className="text-3xl font-bold text-red-600 mb-2">{problem.stat}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-4">{problem.statLabel}</div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{problem.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section - Enhanced */}
      <section className="py-24 bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Animated Glows */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#2563EB] rounded-full blur-[150px] opacity-20"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-[#7C3AED] rounded-full blur-[150px] opacity-20"
          animate={{
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              AI Systems That
              <br />
              <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent">
                Run Your Business
              </span>
            </motion.h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Intelligent infrastructure. Works 24/7. Grows your revenue while you sleep.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Target,
                title: "Digital Scrum Master",
                description: "Stop spending 10 hours/week chasing sprint updates. This auto-detects stalled tickets and flags blockers before they kill your sprint.",
                metric: "70%",
                metricLabel: "less chasing",
              },
              {
                icon: Briefcase,
                title: "CRM Coordinator",
                description: "Your CRM shouldn't depend on reps remembering to update it. This logs calls automatically and alerts you when deals go dormant.",
                metric: "90%",
                metricLabel: "less manual input",
              },
              {
                icon: GitBranch,
                title: "Cross Team Coordination Engine",
                description: "Frontend waiting for backend and nobody knows why. This detects dependency conflicts before they cascade into bigger problems.",
                metric: "15hrs",
                metricLabel: "saved/week",
              },
              {
                icon: Users,
                title: "Pro Implementation Manager",
                description: "Onboarding teams waste 40% of their time chasing customers. This tracks stalled steps and nudges people automatically.",
                metric: "40%",
                metricLabel: "faster onboarding",
              },
            ].map((solution, index) => (
              <motion.div
                key={index}
                className="group p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:bg-white/10 hover:border-[#2563EB] transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/50">
                  <solution.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent mb-2">
                  {solution.metric}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-4">{solution.metricLabel}</div>
                <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {solution.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4"
            >
              How It Works
            </motion.h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We move fast. Most clients see results in weeks, not months.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                number: "01",
                title: "Audit",
                description: "We map out where you're losing time and money to manual work",
              },
              {
                number: "02",
                title: "Architect",
                description: "We map systems that work with how your team actually operates",
              },
              {
                number: "03",
                title: "Deploy",
                description: "Build it, test it, get it working with all your tools",
              },
              {
                number: "04",
                title: "Scale",
                description: "We keep improving the systems as your business grows",
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] opacity-20"></div>
                )}
                <div className="relative">
                  <div className="text-6xl font-bold bg-gradient-to-br from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              AI Systems & Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Here's what we build for companies like yours.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "AI Lead Systems",
                description: "Stop losing leads because your team can't follow up fast enough",
              },
              {
                icon: Zap,
                title: "Workflow Automation",
                description: "Automate the repetitive tasks that waste your team's time",
              },
              {
                icon: LineChart,
                title: "Marketing Automation",
                description: "Run campaigns that actually convert without manual work",
              },
              {
                icon: DollarSign,
                title: "Financial Automation",
                description: "Invoicing and payment tracking that happens automatically",
              },
              {
                icon: Bot,
                title: "Custom AI Agents",
                description: "AI that handles specific tasks your business needs done",
              },
              {
                icon: Database,
                title: "Data Integration",
                description: "Connect your tools so data flows without manual entry",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-[#2563EB] hover:shadow-2xl transition-all group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB]/10 to-[#7C3AED]/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-[#2563EB]" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {service.description}
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 text-[#2563EB] font-medium text-sm group-hover:gap-2 transition-all"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Built For Your Industry
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've built systems for these industries. Yours might be next.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: Briefcase, title: "Agencies", color: "from-blue-500 to-cyan-500" },
              { icon: HomeIcon, title: "Real Estate", color: "from-purple-500 to-pink-500" },
              { icon: Building2, title: "Builders", color: "from-orange-500 to-red-500" },
              { icon: Users, title: "Consultants", color: "from-green-500 to-emerald-500" },
              { icon: Laptop, title: "SaaS Companies", color: "from-indigo-500 to-blue-500" },
            ].map((industry, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 hover:border-[#2563EB] hover:shadow-xl transition-all group text-center"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${industry.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <industry.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-[#0F172A]">{industry.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Real Results
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              What actually happens when you work with us.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                type: "Marketing Agency",
                problem: "Lost 40% of leads to slow follow-up",
                solution: "AI Lead Engine + Smart CRM",
                result: "240% increase in lead conversion",
                metric: "240%",
              },
              {
                type: "Real Estate Firm",
                problem: "Manual property management chaos",
                solution: "Operations Automation System",
                result: "15 hours saved per week per agent",
                metric: "15hrs",
              },
              {
                type: "SaaS Company",
                problem: "Inconsistent customer onboarding",
                solution: "AI Onboarding Agent",
                result: "60% faster time-to-value",
                metric: "60%",
              },
            ].map((caseStudy, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-[#2563EB] hover:shadow-2xl transition-all"
              >
                <div className="text-sm font-semibold text-[#2563EB] mb-4">
                  {caseStudy.type}
                </div>
                <div className="space-y-4 mb-6">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      Problem
                    </div>
                    <div className="text-sm text-gray-700">{caseStudy.problem}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      Solution
                    </div>
                    <div className="text-sm text-gray-700">{caseStudy.solution}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      Result
                    </div>
                    <div className="text-sm text-gray-700">{caseStudy.result}</div>
                  </div>
                </div>
                <div className="text-5xl font-bold bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                  {caseStudy.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connect with all your tools. We integrate with 100+ platforms you already use.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
            {[
              { name: "Make.com", color: "bg-purple-100" },
              { name: "Zapier", color: "bg-orange-100" },
              { name: "n8n", color: "bg-pink-100" },
              { name: "OpenAI", color: "bg-green-100" },
              { name: "HubSpot", color: "bg-orange-100" },
              { name: "Salesforce", color: "bg-blue-100" },
              { name: "Slack", color: "bg-purple-100" },
              { name: "Gmail", color: "bg-red-100" },
              { name: "Airtable", color: "bg-yellow-100" },
              { name: "Notion", color: "bg-gray-100" },
              { name: "Stripe", color: "bg-indigo-100" },
              { name: "Calendly", color: "bg-blue-100" },
            ].map((integration, index) => (
              <motion.div
                key={index}
                className={`${integration.color} p-6 rounded-2xl flex items-center justify-center text-center hover:scale-105 transition-transform`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <span className="font-bold text-gray-700">{integration.name}</span>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-500 mb-6">+ 100 more integrations available</p>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#2563EB] text-[#2563EB] font-semibold rounded-xl hover:bg-[#2563EB] hover:text-white transition-all"
            >
              View All Integrations
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Trusted by Growth Leaders
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Here's what our clients say.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "TaskNova built us an AI lead system that captures and qualifies prospects automatically. We went from 30 to 120 qualified leads per month.",
                author: "Sarah Chen",
                role: "CEO, GrowthLabs Marketing",
                metric: "4x",
              },
              {
                quote: "The AI CRM automation saved us 20 hours weekly. My team can finally focus on high-value work instead of endless data entry.",
                author: "Michael Rodriguez",
                role: "Operations Director, BuildRight Construction",
                metric: "20hrs",
              },
              {
                quote: "Their AI agents handle our entire sales pipeline. From lead capture to invoicing, everything runs on autopilot. Best decision we made this year.",
                author: "Jessica Thompson",
                role: "Founder, Apex Real Estate Group",
                metric: "2.5x",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-gray-200 hover:border-[#2563EB] hover:shadow-2xl transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#0F172A]">{testimonial.author}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-[#2563EB]">
                      {testimonial.metric}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Investment Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Custom AI systems built for your business. Choose the package that fits your growth stage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter System",
                price: "$4,500",
                period: "one-time + $499/mo",
                description: "Perfect for businesses ready to automate their first workflows",
                features: [
                  "1 AI automation system",
                  "Up to 3 integrations",
                  "Basic CRM setup",
                  "Email support",
                  "30-day onboarding",
                  "Monthly optimization",
                ],
                cta: "Start Automating",
                popular: false,
              },
              {
                name: "Growth System",
                price: "$9,500",
                period: "one-time + $899/mo",
                description: "For scaling businesses that need multiple systems working together",
                features: [
                  "3 AI automation systems",
                  "Up to 10 integrations",
                  "Advanced CRM + AI agents",
                  "Priority support",
                  "45-day onboarding",
                  "Bi-weekly optimization",
                  "Custom workflows",
                  "Analytics dashboard",
                ],
                cta: "Scale Your Growth",
                popular: true,
              },
              {
                name: "Enterprise System",
                price: "Custom",
                period: "tailored pricing",
                description: "Full AI infrastructure for established businesses",
                features: [
                  "Unlimited AI systems",
                  "Unlimited integrations",
                  "Custom AI agent development",
                  "Dedicated success manager",
                  "White-glove onboarding",
                  "Weekly optimization",
                  "Advanced analytics",
                  "API access",
                ],
                cta: "Contact Sales",
                popular: false,
              },
            ].map((plan, index) => (
              <motion.div
                key={index}
                className={`relative p-8 rounded-3xl border-2 ${
                  plan.popular
                    ? "border-[#2563EB] bg-gradient-to-br from-blue-50 to-purple-50 shadow-2xl scale-105"
                    : "border-gray-200 bg-white hover:border-[#2563EB]"
                } transition-all`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-[#0F172A]">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setIsBookingOpen(true)}
                  className={`w-full px-6 py-4 font-semibold rounded-xl transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105"
                      : "bg-gray-900 text-white hover:bg-[#2563EB]"
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              All packages include free automation audit • 30-day money-back guarantee
            </p>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="text-[#2563EB] font-semibold hover:underline"
            >
              Need a custom package? Let's talk →
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about TaskNova AI systems.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What exactly does TaskNova do?",
                answer: "Custom AI automation that eliminates manual work in your business. Lead capture, customer management, financial ops. Intelligent workflows that run 24/7 with zero human babysitting.",
              },
              {
                question: "How is this different from hiring a VA or using Zapier?",
                answer: "VAs require ongoing management and have limited capacity. Zapier is great for simple workflows, but can't handle complex, AI-powered decision-making. Our systems combine the intelligence of AI with enterprise-grade automation infrastructure that scales infinitely.",
              },
              {
                question: "How long does implementation take?",
                answer: "Most clients see their first automation live within 2-3 weeks. Full system implementation ranges from 30-90 days depending on complexity. We work in sprints, so you start seeing ROI immediately while we build out your complete system.",
              },
              {
                question: "Do I need technical knowledge to use this?",
                answer: "Not at all. We handle everything and train your team. Systems run in the background. You get a dashboard to check performance. Zero technical skills needed.",
              },
              {
                question: "What if my current tools change or I need updates?",
                answer: "All packages include ongoing optimization and maintenance. As your business evolves or tools update, we adjust your systems accordingly. Think of us as your long-term AI infrastructure partner.",
              },
              {
                question: "What's the ROI of AI automation?",
                answer: "Our clients typically save 15-25 hours per week in manual work and see a 2-4x increase in lead conversion within 90 days. Most businesses achieve full ROI within 3-6 months, then continue scaling from there.",
              },
              {
                question: "Can you integrate with my existing CRM/tools?",
                answer: "Yes! We integrate with 100+ platforms including HubSpot, Salesforce, Gmail, Slack, Stripe, and more. If you use a tool, we can almost certainly connect it. Custom API integrations are also available for Enterprise clients.",
              },
              {
                question: "What industries do you work with?",
                answer: "We specialize in agencies, real estate, construction, consulting, and SaaS companies. Any business with repetitive workflows and growth ambitions is a great fit for AI automation.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="p-6 bg-gray-50 rounded-2xl border border-gray-200 hover:border-[#2563EB] hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
            <h3 className="text-xl font-bold text-[#0F172A] mb-3">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Book a free automation audit and we'll answer everything specific to your business.
            </p>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105"
            >
              Book Your Free Audit
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Build Your AI Growth System
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Stop wasting time on manual work. Let's build AI systems that actually help your business grow.
          </p>
          <button
            onClick={() => setIsBookingOpen(true)}
            className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-lg font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105"
          >
            Book Free Automation Audit
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>
    </div>
  );
}