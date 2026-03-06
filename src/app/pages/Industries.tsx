import {
  Briefcase,
  Home as HomeIcon,
  Building2,
  Users,
  Laptop,
  ArrowRight,
  Target,
  Zap,
  TrendingUp,
  CheckCircle2,
  GitBranch,
} from "lucide-react";
import { Link } from "react-router";

export default function Industries() {
  const industries = [
    {
      icon: Laptop,
      name: "SaaS Companies",
      slug: "saas-companies",
      color: "from-blue-500 to-cyan-500",
      tagline: "Stop losing revenue to manual chasing and coordination delays",
      problems: [
        "Product and engineering teams spending 10+ hours per week chasing sprint updates",
        "Sales reps forgetting to update CRM causing pipeline chaos",
        "Frontend waiting for backend with nobody knowing why",
        "Onboarding team spending 40% of time chasing customers",
      ],
      solutions: [
        "Digital Scrum Master - Auto detect stalled tickets and alert before failure",
        "CRM Coordinator - Auto log calls and alert on dormant deals",
        "Cross Team Coordination Engine - Detect conflicts and generate weekly summaries",
        "Pro Implementation Manager - Track stalled steps and flag churn risk",
      ],
      systems: [
        "Digital Scrum Master",
        "CRM Coordinator",
        "Cross Team Coordination Engine",
        "Pro Implementation Manager",
      ],
    },
    {
      icon: Target,
      name: "Product Companies",
      slug: "agencies",
      color: "from-purple-500 to-pink-500",
      tagline: "Scale product delivery without scaling coordination overhead",
      problems: [
        "PMs spending more time in standup than building product",
        "Cross-team dependencies causing silent delays",
        "Engineering blockers discovered too late",
        "VPs losing hours to manual team coordination",
      ],
      solutions: [
        "Automated sprint health monitoring and alerts",
        "Real-time dependency conflict detection",
        "Hidden blocker identification before they cascade",
        "Weekly coordination summaries for leadership",
      ],
      systems: [
        "Digital Scrum Master",
        "Cross Team Coordination Engine",
        "Pro Implementation Manager",
        "CRM Coordinator",
      ],
    },
    {
      icon: TrendingUp,
      name: "Sales Organizations",
      slug: "real-estate",
      color: "from-orange-500 to-red-500",
      tagline: "Keep your pipeline clean without manual CRM hygiene",
      problems: [
        "Reps spending hours on CRM data entry instead of selling",
        "Deals going dormant without anyone noticing",
        "Call outcomes not logged, follow-ups forgotten",
        "Sales managers losing visibility into real pipeline health",
      ],
      solutions: [
        "Auto-log call outcomes and next steps",
        "Automatic follow-up task creation",
        "Dormant deal alerts before they die",
        "Real-time pipeline hygiene reports",
      ],
      systems: [
        "CRM Coordinator",
        "Pro Implementation Manager",
        "Digital Scrum Master",
        "Cross Team Coordination Engine",
      ],
    },
    {
      icon: Users,
      name: "Customer Success Teams",
      slug: "consultants",
      color: "from-green-500 to-emerald-500",
      tagline: "Reduce onboarding time and churn with automation",
      problems: [
        "CS teams spending 40% of time chasing customers for onboarding steps",
        "Stalled implementations going unnoticed until churn happens",
        "Manual follow-ups consuming hours daily",
        "Churn signals missed during critical onboarding phase",
      ],
      solutions: [
        "Automated tracking of onboarding milestones",
        "Smart customer nudges when steps stall",
        "Early churn risk detection",
        "Reduced time-to-value with automated follow-ups",
      ],
      systems: [
        "Pro Implementation Manager",
        "CRM Coordinator",
        "Cross Team Coordination Engine",
        "Digital Scrum Master",
      ],
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1e293b] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full mb-6">
            <Target className="w-4 h-4 text-[#2563EB]" />
            <span className="text-sm font-medium">Execution Automation</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
            Built For Your Industry
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Specialized execution automation engines designed for the unique challenges of your business. Stop wasting hours on manual chasing. Automate what matters.
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-32">
            {industries.map((industry, index) => (
              <div key={index} className="space-y-8">
                {/* Header */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${industry.color} rounded-2xl flex items-center justify-center shadow-xl`}
                  >
                    <industry.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-bold text-[#0F172A]">
                      {industry.name}
                    </h2>
                    <p className="text-lg text-gray-600">{industry.tagline}</p>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Problems */}
                  <div className="p-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border border-red-100">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center">
                        <Target className="w-5 h-5 text-red-600" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0F172A]">
                        Common Problems
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {industry.problems.map((problem, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <span className="text-red-600 mt-1">×</span>
                          <span>{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-[#2563EB]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0F172A]">
                        Our Solutions
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {industry.solutions.map((solution, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <span className="text-[#2563EB] mt-1"><CheckCircle2 className="w-4 h-4" /></span>
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Systems */}
                  <div className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-[#7C3AED]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0F172A]">
                        Systems We Build
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {industry.systems.map((system, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm font-medium text-gray-800"
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${industry.color} mt-2`}
                          ></div>
                          <span>{system}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex justify-center">
                  <Link
                    to={`/industries/${industry.slug}`}
                    className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${industry.color} text-white font-semibold rounded-xl hover:shadow-xl transition-all hover:scale-105`}
                  >
                    Get {industry.name} Solutions
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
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
            Ready to Automate Your Operations?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Let's build the AI systems that will give you an unfair advantage in your market.
          </p>
          <a
            href="#book"
            className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-lg font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105"
          >
            Book Free Automation Audit
            <ArrowRight className="w-6 h-6" />
          </a>
        </div>
      </section>
    </div>
  );
}