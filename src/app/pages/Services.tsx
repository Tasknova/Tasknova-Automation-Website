import {
  Target,
  Zap,
  LineChart,
  DollarSign,
  Bot,
  Database,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Briefcase,
  GitBranch,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import BookingModal from "../components/BookingModal";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import digitalScrumMasterImage from "../../assets/Digital-Scrum-Master.jpeg";
import crmCoordinatorImage from "../../assets/CRM-Coordinator.jpeg";
import crossTeamCoordinationImage from "../../assets/Cross-Team-Coordination-Engine.png";
import proImplementationManagerImage from "../../assets/Pro-implementation-manager.jpeg";

export default function Services() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const services = [
    {
      icon: Target,
      title: "Digital Scrum Master",
      headline: "Stop spending 10 hours per week chasing sprint updates.",
      description: "For product and engineering teams",
      serviceDescription: "We integrate with Jira, Linear, or Asana to monitor ticket velocity, detect blockers in real-time, and send automated alerts to PMs and engineering leads. You always know sprint health without asking.",
      features: [
        "Auto detects stalled tickets",
        "Flags hidden blockers",
        "Compares standup talk vs real progress",
        "Alerts before sprint failure",
      ],
      gradient: "from-blue-500 to-cyan-500",
      image: digitalScrumMasterImage,
      link: "/ai-lead-engine",
    },
    {
      icon: Briefcase,
      title: "CRM Coordinator",
      headline: "Your CRM should not depend on your reps remembering to update it.",
      description: "Pipeline hygiene automation",
      serviceDescription: "We connect to HubSpot, Salesforce, or Pipedrive to auto-log call notes, create follow-up tasks based on conversation outcomes, and alert managers when deals go dormant. Your pipeline stays clean without manual data entry.",
      features: [
        "Auto log call outcomes",
        "Auto create follow up tasks",
        "Alert on dormant deals",
        "Reduce manual CRM input",
      ],
      gradient: "from-purple-500 to-pink-500",
      image: crmCoordinatorImage,
      link: "/smart-crm",
    },
    {
      icon: GitBranch,
      title: "Cross Team Coordination Engine",
      headline: "When frontend waits for backend and nobody knows why.",
      description: "For growing product companies",
      serviceDescription: "We map dependencies across GitHub, Jira, and Slack to identify when teams are blocked by other teams, flag coordination gaps early, and generate weekly summaries for VPs. Leadership knows where to intervene before delays cascade.",
      features: [
        "Detect dependency conflicts",
        "Flag cross team delays",
        "Generate weekly coordination summary",
        "Reduce VP oversight hours",
      ],
      gradient: "from-orange-500 to-red-500",
      image: crossTeamCoordinationImage,
      link: "/workflow-orchestration",
    },
    {
      icon: Users,
      title: "Pro Implementation Manager",
      headline: "Your onboarding team spends 40% of time chasing customers.",
      description: "For B2B SaaS",
      serviceDescription: "We integrate with your customer success tools and product analytics to track onboarding milestones, automatically nudge customers on stalled steps, and alert your CS team when accounts show churn signals. Time-to-value drops, manual follow-ups disappear.",
      features: [
        "Track stalled onboarding steps",
        "Auto nudge customers",
        "Flag churn risk during onboarding",
        "Reduce manual follow ups",
      ],
      gradient: "from-green-500 to-emerald-500",
      image: proImplementationManagerImage,
      link: "/revenue-operations",
    },
  ];

  return (
    <div className="bg-white">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1e293b] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full mb-6">
            <Zap className="w-4 h-4 text-[#2563EB]" />
            <span className="text-sm font-medium">Execution Automation</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
            Execution Automation Engines
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Stop wasting time on manual chasing. Our engines reduce sprint overhead by 70%, cut CRM input by 90%, and eliminate coordination delays. All without you lifting a finger.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div
                    className={`inline-flex w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl items-center justify-center mb-6 shadow-xl`}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm font-semibold text-[#2563EB] mb-3 uppercase tracking-wider">
                    {service.description}
                  </div>
                  <h2 className="text-4xl font-bold text-[#0F172A] mb-4">
                    {service.title}
                  </h2>
                  <p className="text-2xl text-gray-700 mb-8 leading-relaxed font-medium">
                    {service.headline}
                  </p>
                  <p className="text-xl text-gray-500 mb-8 leading-relaxed font-medium">
                    {service.serviceDescription}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#2563EB] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-lg font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105"
                  >
                    View Details
                    <ArrowRight className="w-6 h-6" />
                  </Link>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative group">
                    {/* Image */}
                    <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-700"
                      />
                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                      
                      {/* Floating Icon */}
                      <div className="absolute bottom-8 right-8">
                        <div
                          className={`w-20 h-20 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500`}
                        >
                          <service.icon className="w-10 h-10 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
            Ready to Automate Your Growth?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Let's build the AI systems your business needs to scale.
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