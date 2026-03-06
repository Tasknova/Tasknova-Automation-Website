import {
  Linkedin,
  MessageSquare,
  Users,
  Mail,
  Calendar,
  FileText,
  ArrowRight,
  Sparkles,
  Zap,
  Download,
  Target,
  Briefcase,
  GitBranch,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router";

export default function Templates() {
  const templates = [
    {
      icon: Target,
      name: "Digital Scrum Master",
      slug: "linkedin-lead-bot",
      category: "Engineering Teams",
      description:
        "Stop spending 10 hours per week chasing sprint updates. Auto detects stalled tickets, flags hidden blockers, and alerts before sprint failure.",
      features: [
        "Auto detects stalled tickets",
        "Flags hidden blockers",
        "Compares standup talk vs real progress",
        "Alerts before sprint failure",
      ],
      color: "from-blue-600 to-blue-400",
      tag: "Popular",
    },
    {
      icon: Briefcase,
      name: "CRM Coordinator",
      slug: "ai-meeting-notes-agent",
      category: "Sales Teams",
      description:
        "Your CRM should not depend on your reps remembering to update it. Auto log call outcomes, create follow-up tasks, and alert on dormant deals.",
      features: [
        "Auto log call outcomes",
        "Auto create follow up tasks",
        "Alert on dormant deals",
        "Reduce manual CRM input",
      ],
      color: "from-purple-600 to-purple-400",
      tag: "New",
    },
    {
      icon: GitBranch,
      name: "Cross Team Coordination Engine",
      slug: "whatsapp-nurture-engine",
      category: "Product Companies",
      description:
        "When frontend waits for backend and nobody knows why. Detect dependency conflicts, flag cross-team delays, and generate weekly summaries.",
      features: [
        "Detect dependency conflicts",
        "Flag cross team delays",
        "Generate weekly coordination summary",
        "Reduce VP oversight hours",
      ],
      color: "from-green-600 to-green-400",
      tag: "Popular",
    },
    {
      icon: Users,
      name: "Pro Implementation Manager",
      slug: "apollo-lead-extractor",
      category: "B2B SaaS",
      description:
        "Your onboarding team spends 40% of time chasing customers. Track stalled onboarding steps, auto-nudge customers, and flag churn risk.",
      features: [
        "Track stalled onboarding steps",
        "Auto nudge customers",
        "Flag churn risk during onboarding",
        "Reduce manual follow ups",
      ],
      color: "from-orange-600 to-orange-400",
    },
    {
      icon: Mail,
      name: "Cold Email Sequencer",
      slug: "cold-email-sequencer",
      category: "Outreach",
      description:
        "AI-powered cold email campaigns with personalization, A/B testing, and automated follow-ups.",
      features: [
        "AI personalization",
        "Multi-step sequences",
        "A/B testing",
        "Bounce handling",
      ],
      color: "from-pink-600 to-pink-400",
    },
    {
      icon: Calendar,
      name: "Smart Meeting Scheduler",
      slug: "smart-meeting-scheduler",
      category: "Productivity",
      description:
        "Intelligent meeting coordination that handles scheduling, reminders, and calendar management.",
      features: [
        "Calendar sync",
        "Auto-reminders",
        "Timezone handling",
        "Buffer management",
      ],
      color: "from-indigo-600 to-indigo-400",
    },
    {
      icon: Zap,
      name: "Lead Qualification Bot",
      slug: "lead-qualification-bot",
      category: "Lead Generation",
      description:
        "Automatically score and qualify inbound leads based on behavior, engagement, and fit.",
      features: [
        "Behavioral scoring",
        "Custom qualification rules",
        "Auto-routing",
        "Slack notifications",
      ],
      color: "from-cyan-600 to-cyan-400",
      tag: "New",
    },
    {
      icon: FileText,
      name: "Proposal Generator",
      slug: "proposal-generator",
      category: "Sales",
      description:
        "Generate professional, customized proposals automatically from CRM data and templates.",
      features: [
        "Template library",
        "Dynamic content",
        "E-signature integration",
        "Tracking & analytics",
      ],
      color: "from-red-600 to-red-400",
    },
  ];

  const categories = [
    "All Templates",
    "Lead Generation",
    "Sales",
    "Customer Engagement",
    "Productivity",
    "Outreach",
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1e293b] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-[#2563EB]" />
            <span className="text-sm font-medium">Execution Automation</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
            Execution Automation Engines
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Production-ready automation engines you can deploy in days. Stop wasting hours on manual chasing. Reduce sprint overhead by 70%, cut CRM input by 90%, and eliminate coordination delays.
          </p>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-[#2563EB] hover:shadow-2xl transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${template.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <template.icon className="w-7 h-7 text-white" />
                  </div>
                  {template.tag && (
                    <span className="px-3 py-1 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs font-semibold rounded-full">
                      {template.tag}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="mb-6">
                  <div className="text-xs text-[#2563EB] font-semibold uppercase tracking-wider mb-2">
                    {template.category}
                  </div>
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-3">
                    {template.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {template.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {template.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <div
                        className={`w-1 h-1 rounded-full bg-gradient-to-r ${template.color}`}
                      ></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="flex gap-3">
                  <Link
                    to={`/templates/${template.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#2563EB] text-white font-semibold rounded-xl hover:bg-[#1d4ed8] transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Get Template
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Templates CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="p-12 bg-gradient-to-br from-[#0F172A] to-[#1e293b] rounded-3xl text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
            
            {/* Glow Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#2563EB]/30 rounded-full blur-3xl"></div>
            
            <div className="relative">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Need a Custom Template?
              </h2>
              <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                We'll build a custom automation template tailored specifically to your workflow and business needs.
              </p>
              <a
                href="#book"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105"
              >
                Request Custom Template
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}