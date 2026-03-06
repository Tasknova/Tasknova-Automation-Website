import { Bot, Database, DollarSign, Zap, ArrowRight, Sparkles, Target, Briefcase, GitBranch, Users, CheckCircle2, AlertTriangle } from "lucide-react";
import { useState } from "react";
import BookingModal from "../components/BookingModal";

export default function AIAgents() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const agents = [
    {
      icon: Target,
      name: "Digital Scrum Master",
      tagline: "For product and engineering teams",
      headline: "Stop spending 10 hours per week chasing sprint updates.",
      description:
        "Auto-detect stalled tickets, flag hidden blockers, and get alerts before sprint failure. No manual check-ins needed.",
      capabilities: [
        "Auto detects stalled tickets",
        "Flags hidden blockers",
        "Compares standup talk vs real progress",
        "Alerts before sprint failure",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Briefcase,
      name: "CRM Coordinator",
      tagline: "Pipeline hygiene automation",
      headline: "Your CRM should not depend on your reps remembering to update it.",
      description:
        "Automatically log calls, create follow-up tasks, and alert you on dormant deals. Reps can focus on selling.",
      capabilities: [
        "Auto log call outcomes",
        "Auto create follow up tasks",
        "Alert on dormant deals",
        "Reduce manual CRM input",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: GitBranch,
      name: "Cross Team Coordination Engine",
      tagline: "For growing product companies",
      headline: "When frontend waits for backend and nobody knows why.",
      description:
        "Detect dependency conflicts, flag cross-team delays, and generate weekly summaries. Reduce VP oversight hours.",
      capabilities: [
        "Detect dependency conflicts",
        "Flag cross team delays",
        "Generate weekly coordination summary",
        "Reduce VP oversight hours",
      ],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Users,
      name: "Pro Implementation Manager",
      tagline: "For B2B SaaS",
      headline: "Your onboarding team spends 40% of time chasing customers.",
      description:
        "Track stalled onboarding steps, auto-nudge customers, and flag churn risk during onboarding. Manual follow-ups go away.",
      capabilities: [
        "Track stalled onboarding steps",
        "Auto nudge customers",
        "Flag churn risk during onboarding",
        "Reduce manual follow ups",
      ],
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="bg-white">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1e293b] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <Bot className="w-4 h-4 text-[#2563EB]" />
            <span className="text-sm font-medium">Execution Automation</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
            Execution Automation Engines
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Stop wasting hours on manual chasing. Our engines automatically detect delays, flag blockers, and keep your team moving. All without you lifting a finger.
          </p>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {agents.map((agent, index) => (
              <div
                key={index}
                className="group p-8 lg:p-10 bg-white rounded-3xl border border-gray-200 hover:border-[#2563EB] hover:shadow-2xl transition-all"
              >
                {/* Icon */}
                <div
                  className={`inline-flex w-16 h-16 bg-gradient-to-br ${agent.color} rounded-2xl items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform`}
                >
                  <agent.icon className="w-8 h-8 text-white" />
                </div>

                {/* Header */}
                <h2 className="text-3xl font-bold text-[#0F172A] mb-2">
                  {agent.name}
                </h2>
                <p className="text-sm font-semibold text-[#2563EB] uppercase tracking-wider mb-4">
                  {agent.tagline}
                </p>
                
                {/* Headline */}
                <p className="text-xl text-gray-700 font-medium mb-6 leading-relaxed">
                  {agent.headline}
                </p>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {agent.description}
                </p>

                {/* Capabilities */}
                <div className="space-y-3 mb-8">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Key Capabilities
                  </div>
                  {agent.capabilities.map((capability, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 text-sm text-gray-700"
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${agent.color}`}
                      ></div>
                      <span>{capability}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:gap-3 transition-all"
                >
                  Deploy this agent
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Feature Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Built Like Software Products
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI agents are engineered with the same rigor as enterprise software.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Always Learning",
                description:
                  "Agents continuously improve from interactions and feedback",
              },
              {
                title: "Fully Autonomous",
                description:
                  "Make decisions and take actions without human intervention",
              },
              {
                title: "Works With Your Tools",
                description:
                  "Connect with your entire tech stack out of the box",
              },
              {
                title: "Transparent & Auditable",
                description:
                  "Track every decision and action with complete visibility",
              },
              {
                title: "Secure by Design",
                description:
                  "Enterprise-grade security and compliance built-in",
              },
              {
                title: "Scalable Performance",
                description:
                  "Handle growing workloads without degradation",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200"
              >
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Deploy Your AI Workforce
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Stop hiring for repetitive work. Deploy intelligent agents that work 24/7 at a fraction of the cost.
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