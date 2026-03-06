import { ArrowRight, TrendingUp, Users, Clock, DollarSign, Target, Zap, Award, Rocket, Building2, CheckCircle2, AlertTriangle, Lightbulb, UserCircle, Home } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface CaseStudy {
  company: string;
  industry: string;
  logo: React.ElementType;
  logoColor: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    before: string;
    after: string;
    improvement: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
    image: React.ElementType;
  };
  metrics: {
    icon: React.ElementType;
    label: string;
    value: string;
    color: string;
  }[];
}

export default function DetailedCaseStudies() {
  const caseStudies: CaseStudy[] = [
    {
      company: "DevFlow",
      industry: "B2B SaaS Platform",
      logo: Rocket,
      logoColor: "from-[#2563EB] to-[#7C3AED]",
      challenge: "DevFlow's engineering team of 45 developers was drowning in sprint ceremonies. Daily standups took 30 minutes, PMs spent 15+ hours per week chasing down ticket updates, and leadership had zero real-time visibility into sprint progress without constant interruptions.",
      solution: "We deployed a Digital Scrum Master that monitors Jira in real-time, sends automatic sprint summaries to stakeholders, flags at-risk tickets before they become blockers, and generates standup reports without meetings. Engineers get uninterrupted flow time while leadership stays informed.",
      results: [
        { metric: "PM Time Spent Tracking", before: "15 hrs/week", after: "2 hrs/week", improvement: "87% reduction" },
        { metric: "Sprint Visibility", before: "Delayed 2-3 days", after: "Real-time", improvement: "100% current" },
        { metric: "Standup Meeting Time", before: "30 min daily", after: "5 min daily", improvement: "83% faster" },
        { metric: "At-Risk Ticket Detection", before: "Manual", after: "Auto-flagged", improvement: "48hrs earlier" }
      ],
      testimonial: {
        quote: "Our Digital Scrum Master gave us back 60+ hours per month. No more chasing engineers for updates, no more status meeting overload. We have perfect sprint visibility without interrupting deep work. It's like having an AI project manager working 24/7.",
        author: "Sarah Chen",
        role: "CTO & Co-Founder",
        image: UserCircle
      },
      metrics: [
        { icon: Clock, label: "Time Saved", value: "60 hrs/mo", color: "text-blue-500" },
        { icon: TrendingUp, label: "Sprint Predictability", value: "+85%", color: "text-green-500" },
        { icon: CheckCircle2, label: "On-Time Delivery", value: "+42%", color: "text-purple-500" },
        { icon: Target, label: "Ticket Visibility", value: "100%", color: "text-yellow-500" }
      ]
    },
    {
      company: "GrowthStack",
      industry: "Sales Automation SaaS",
      logo: Zap,
      logoColor: "from-[#2563EB] to-[#7C3AED]",
      challenge: "GrowthStack's sales team of 12 AEs was supposed to log every call, email, and meeting in Salesforce, but compliance was only 35%. Deals were slipping through cracks, pipeline forecasts were wildly inaccurate, and leadership had no idea what was actually happening in the field.",
      solution: "We deployed a CRM Coordinator that automatically logs every customer interaction from Gmail, Zoom, Slack, and phone systems into Salesforce. It captures call notes, extracts key discussion points, updates deal stages, and flags when follow-ups are overdue. All without reps lifting a finger.",
      results: [
        { metric: "CRM Data Completeness", before: "35%", after: "98%", improvement: "+180%" },
        { metric: "Time Spent Logging", before: "8 hrs/week", after: "0 hrs/week", improvement: "100% eliminated" },
        { metric: "Pipeline Accuracy", before: "62%", after: "94%", improvement: "+52%" },
        { metric: "Deal Slippage", before: "18%", after: "4%", improvement: "78% reduction" }
      ],
      testimonial: {
        quote: "Our CRM used to be a black hole. Now it's pristine. 100% accurate, always up-to-date, without any manual work. Our reps actually trust the data, forecasting is predictable, and leadership has perfect visibility. This changed our entire revenue operation.",
        author: "Michael Rodriguez",
        role: "VP of Sales",
        image: UserCircle
      },
      metrics: [
        { icon: CheckCircle2, label: "CRM Accuracy", value: "98%", color: "text-green-500" },
        { icon: Clock, label: "Hours Saved", value: "96 hrs/mo", color: "text-blue-500" },
        { icon: TrendingUp, label: "Forecast Accuracy", value: "+52%", color: "text-purple-500" },
        { icon: Target, label: "Deal Visibility", value: "100%", color: "text-yellow-500" }
      ]
    },
    {
      company: "CloudVault",
      industry: "Cloud Security SaaS",
      logo: Home,
      logoColor: "from-[#2563EB] to-[#7C3AED]",
      challenge: "CloudVault's customer success team was manually onboarding 15-20 new enterprise customers per month. Each implementation required 40+ hours of setup, training, and hand-holding. Time-to-value was 45 days, churn was high, and the CS team was completely maxed out.",
      solution: "We built a Pro Implementation Manager that orchestrates the entire onboarding journey. Sends personalized welcome sequences, schedules kickoff calls, provisions accounts, delivers training materials, tracks milestone completion, and alerts CSMs when customers get stuck. Everything runs on autopilot.",
      results: [
        { metric: "Time-to-Value", before: "45 days", after: "18 days", improvement: "60% faster" },
        { metric: "CSM Hours per Onboarding", before: "40 hrs", after: "12 hrs", improvement: "70% reduction" },
        { metric: "Customer Activation Rate", before: "68%", after: "94%", improvement: "+38%" },
        { metric: "90-Day Retention", before: "82%", after: "96%", improvement: "+17%" }
      ],
      testimonial: {
        quote: "Our Pro Implementation Manager transformed onboarding from a manual nightmare into a seamless, automated experience. Customers get value faster, our CSMs aren't drowning, and retention skyrocketed. We can now scale to 100+ customers per month without adding headcount.",
        author: "Jessica Thompson",
        role: "Head of Customer Success",
        image: UserCircle
      },
      metrics: [
        { icon: Clock, label: "Onboarding Speed", value: "60% faster", color: "text-green-500" },
        { icon: CheckCircle2, label: "Activation Rate", value: "94%", color: "text-purple-500" },
        { icon: TrendingUp, label: "Retention Increase", value: "+17%", color: "text-blue-500" },
        { icon: Users, label: "CSM Capacity", value: "+70%", color: "text-yellow-500" }
      ]
    }
  ];

  return (
    <div className="space-y-24">
      {caseStudies.map((study, index) => (
        <motion.div
          key={study.company}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          className="relative"
        >
          {/* Company Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className={`w-16 h-16 bg-gradient-to-br ${study.logoColor} rounded-2xl flex items-center justify-center shadow-xl`}>
              <study.logo className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-[#0F172A]">{study.company}</h3>
              <p className="text-gray-600 flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                {study.industry}
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Story */}
            <div className="space-y-8">
              {/* Challenge */}
              <div>
                <h4 className="text-xl font-bold text-[#0F172A] mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5" />
                  </span>
                  The Challenge
                </h4>
                <p className="text-gray-700 leading-relaxed pl-10">
                  {study.challenge}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h4 className="text-xl font-bold text-[#0F172A] mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-5 h-5" />
                  </span>
                  The Solution
                </h4>
                <p className="text-gray-700 leading-relaxed pl-10">
                  {study.solution}
                </p>
              </div>

              {/* Key Metrics */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200">
                <h4 className="text-lg font-bold text-[#0F172A] mb-6">Key Impact Metrics</h4>
                <div className="grid grid-cols-2 gap-4">
                  {study.metrics.map((metric, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white rounded-xl p-4 border border-gray-200 text-center"
                    >
                      <metric.icon className={`w-6 h-6 ${metric.color} mx-auto mb-2`} />
                      <div className="text-2xl font-bold text-[#0F172A] mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-600 font-medium">
                        {metric.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Results */}
            <div className="space-y-6">
              {/* Results Table */}
              <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-4">
                  <h4 className="text-xl font-bold text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    The Results
                  </h4>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {study.results.map((result, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="pb-4 border-b border-gray-200 last:border-0 last:pb-0"
                      >
                        <div className="text-sm font-semibold text-gray-600 mb-3">
                          {result.metric}
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="text-xs text-gray-500 mb-1">Before</div>
                            <div className="text-lg font-bold text-red-600">
                              {result.before}
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-400" />
                          <div className="flex-1">
                            <div className="text-xs text-gray-500 mb-1">After</div>
                            <div className="text-lg font-bold text-green-600">
                              {result.after}
                            </div>
                          </div>
                          <div className="px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
                            <div className="text-sm font-bold text-green-700">
                              {result.improvement}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-gradient-to-br from-[#2563EB]/5 to-[#7C3AED]/5 rounded-2xl p-8 border-2 border-[#2563EB]/20">
                <div className="flex gap-1 mb-4">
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
                <p className="text-gray-700 leading-relaxed mb-6 italic text-lg">
                  "{study.testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-full flex items-center justify-center">
                    <study.testimonial.image className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0F172A]">
                      {study.testimonial.author}
                    </div>
                    <div className="text-sm text-gray-600">
                      {study.testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          {index < caseStudies.length - 1 && (
            <div className="mt-24 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
          )}
        </motion.div>
      ))}
    </div>
  );
}