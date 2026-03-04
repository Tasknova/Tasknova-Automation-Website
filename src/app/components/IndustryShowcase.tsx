import { motion } from "motion/react";
import { 
  Building2, 
  ShoppingCart, 
  Heart, 
  GraduationCap, 
  Home, 
  Briefcase,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Zap
} from "lucide-react";

interface Industry {
  icon: React.ElementType;
  name: string;
  tagline: string;
  useCases: string[];
  stats: {
    metric: string;
    value: string;
  }[];
  gradient: string;
  color: string;
}

export default function IndustryShowcase() {
  const industries: Industry[] = [
    {
      icon: Building2,
      name: "SaaS & Technology",
      tagline: "Build faster, ship smarter",
      useCases: [
        "Digital Scrum Master for sprint tracking",
        "CRM Coordinator for Salesforce hygiene",
        "Pro Implementation Manager for customer onboarding",
        "Automated standup reports & sprint summaries",
        "Real-time visibility without status meetings"
      ],
      stats: [
        { metric: "Sprint Visibility", value: "+85%" },
        { metric: "Manual Tracking", value: "-70%" }
      ],
      gradient: "from-blue-500 to-cyan-500",
      color: "#2563EB"
    },
    {
      icon: ShoppingCart,
      name: "Sales & Revenue Ops",
      tagline: "Clean CRM, accurate forecasts",
      useCases: [
        "CRM Coordinator for automatic activity logging",
        "Call notes & meeting summaries in Salesforce",
        "Deal stage updates without manual entry",
        "Overdue follow-up alerts for reps",
        "Pipeline accuracy & forecast confidence"
      ],
      stats: [
        { metric: "CRM Accuracy", value: "+98%" },
        { metric: "Manual Logging", value: "-100%" }
      ],
      gradient: "from-purple-500 to-pink-500",
      color: "#7C3AED"
    },
    {
      icon: Heart,
      name: "Customer Success",
      tagline: "Onboard customers on autopilot",
      useCases: [
        "Pro Implementation Manager for new customers",
        "Automated welcome sequences & training",
        "Milestone tracking & completion alerts",
        "CSM intervention only when customers stuck",
        "Faster time-to-value & higher retention"
      ],
      stats: [
        { metric: "Onboarding Speed", value: "+60%" },
        { metric: "CSM Hours", value: "-70%" }
      ],
      gradient: "from-red-500 to-orange-500",
      color: "#DC2626"
    },
    {
      icon: GraduationCap,
      name: "Product & Engineering",
      tagline: "Ship without the status theater",
      useCases: [
        "Digital Scrum Master for engineering teams",
        "Automatic sprint summaries from Jira/Linear",
        "At-risk ticket detection & escalation",
        "Standup reports without meetings",
        "Leadership visibility without interruptions"
      ],
      stats: [
        { metric: "PM Time Saved", value: "+87%" },
        { metric: "Sprint Meetings", value: "-83%" }
      ],
      gradient: "from-green-500 to-emerald-500",
      color: "#059669"
    },
    {
      icon: Home,
      name: "Operations & Delivery",
      tagline: "Execute flawlessly at scale",
      useCases: [
        "Pro Implementation Manager for customer rollouts",
        "Automated kickoff sequences & training delivery",
        "Milestone tracking across all implementations",
        "Early warning system for stuck customers",
        "CSM capacity expansion without headcount"
      ],
      stats: [
        { metric: "Implementation Speed", value: "+60%" },
        { metric: "Customer Activation", value: "+94%" }
      ],
      gradient: "from-orange-500 to-yellow-500",
      color: "#EA580C"
    },
    {
      icon: Briefcase,
      name: "Growth & Marketing Ops",
      tagline: "Data-driven execution",
      useCases: [
        "CRM Coordinator for marketing attribution",
        "Automated campaign tracking & reporting",
        "Lead routing & follow-up orchestration",
        "Multi-channel activity sync to CRM",
        "Revenue operations transparency"
      ],
      stats: [
        { metric: "Data Accuracy", value: "+98%" },
        { metric: "Reporting Time", value: "-85%" }
      ],
      gradient: "from-indigo-500 to-purple-500",
      color: "#4F46E5"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#2563EB]/10 to-[#7C3AED]/10 rounded-full mb-4 border border-[#2563EB]/20"
        >
          <Zap className="w-4 h-4 text-[#2563EB]" />
          <span className="text-sm font-semibold text-[#2563EB]">Industry Solutions</span>
        </motion.div>
        <h3 className="text-3xl lg:text-4xl font-bold text-[#0F172A] mb-4">
          Built for Your Industry
        </h3>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Proven automation playbooks tailored to your specific business challenges
        </p>
      </div>

      {/* Industries Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((industry, index) => (
          <motion.div
            key={industry.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative bg-white rounded-2xl border-2 border-gray-200 hover:border-gray-300 hover:shadow-xl p-8 transition-all duration-500 overflow-hidden"
          >
            {/* Content */}
            <div className="relative">
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${industry.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <industry.icon className="w-8 h-8 text-white" />
              </div>

              {/* Header */}
              <h4 className="text-2xl font-bold text-[#0F172A] mb-2">
                {industry.name}
              </h4>
              <p className="text-gray-600 mb-6">
                {industry.tagline}
              </p>

              {/* Use Cases */}
              <div className="space-y-3 mb-6">
                {industry.useCases.map((useCase, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + idx * 0.05 }}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{useCase}</span>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-6 pt-6 border-t border-gray-200">
                {industry.stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className={`text-2xl font-bold bg-gradient-to-r ${industry.gradient} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-500 font-medium">
                      {stat.metric}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button className="w-full py-3 px-4 bg-[#0F172A] text-white font-semibold rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2 hover:bg-opacity-90">
                <span>View Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 text-center p-8 bg-gradient-to-r from-gray-50 to-white rounded-2xl border-2 border-gray-200"
      >
        <p className="text-lg text-gray-700 mb-4">
          Don't see your industry? <span className="font-bold text-[#2563EB]">We build custom solutions for every vertical.</span>
        </p>
        <button className="px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold rounded-xl hover:shadow-xl transition-all inline-flex items-center gap-2 group">
          Discuss Your Industry Needs
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
}