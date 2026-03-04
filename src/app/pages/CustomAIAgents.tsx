import { useState } from "react";
import {
  Bot,
  Brain,
  MessageSquare,
  Zap,
  RefreshCw,
  Network,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Code,
  Cpu,
  Globe,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import BookingModal from "../components/BookingModal";

export default function CustomAIAgents() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const features = [
    {
      icon: Brain,
      title: "Custom-Trained AI for Your Business",
      description:
        "Train AI agents on your specific data, processes, and business logic to handle tasks exactly the way you want.",
    },
    {
      icon: MessageSquare,
      title: "Natural Language Processing",
      description:
        "Agents understand and respond to natural language, making interactions seamless for both customers and team members.",
    },
    {
      icon: Zap,
      title: "Task Automation & Delegation",
      description:
        "Delegate complex tasks to AI agents that can research, analyze, make decisions, and take actions autonomously.",
    },
    {
      icon: RefreshCw,
      title: "Learning & Improvement Over Time",
      description:
        "Agents continuously learn from interactions and outcomes, becoming more accurate and efficient with each task.",
    },
    {
      icon: Network,
      title: "Multi-Platform Integration",
      description:
        "Deploy agents across email, chat, CRM, project management tools, and custom applications seamlessly.",
    },
    {
      icon: Sparkles,
      title: "24/7 Autonomous Operation",
      description:
        "AI agents work around the clock without breaks, handling tasks instantly and scaling to meet demand.",
    },
  ];

  const benefits = [
    {
      metric: "10x",
      label: "Productivity Boost",
      description: "Agents handle 10x more tasks than humans",
    },
    {
      metric: "85%",
      label: "Cost Reduction",
      description: "Lower operational costs dramatically",
    },
    {
      metric: "<1s",
      label: "Response Time",
      description: "Instant responses to every request",
    },
    {
      metric: "24/7",
      label: "Always Available",
      description: "Never miss a customer or opportunity",
    },
  ];

  const useCases = [
    {
      title: "Customer Support Agent",
      description:
        "Handle customer inquiries, troubleshoot issues, and escalate complex cases to human agents when needed.",
      icon: MessageSquare,
    },
    {
      title: "Sales Assistant Agent",
      description:
        "Qualify leads, answer product questions, schedule demos, and follow up with prospects automatically.",
      icon: Sparkles,
    },
    {
      title: "Research & Analysis Agent",
      description:
        "Gather market intelligence, analyze competitors, summarize reports, and provide actionable insights.",
      icon: Brain,
    },
    {
      title: "Data Processing Agent",
      description:
        "Extract, transform, and load data from multiple sources, ensuring accuracy and consistency.",
      icon: Cpu,
    },
    {
      title: "Content Creation Agent",
      description:
        "Generate blog posts, social media content, email copy, and other marketing materials at scale.",
      icon: Code,
    },
    {
      title: "Workflow Orchestration Agent",
      description:
        "Coordinate complex workflows across teams and tools, ensuring tasks are completed on time.",
      icon: Network,
    },
  ];

  const agentTypes = [
    {
      name: "Conversational Agents",
      description:
        "Natural language agents that can chat with customers, answer questions, and provide support across channels.",
      capabilities: [
        "Multi-turn conversations",
        "Context awareness",
        "Sentiment analysis",
        "Language translation",
      ],
    },
    {
      name: "Decision-Making Agents",
      description:
        "Intelligent agents that analyze data, evaluate options, and make autonomous decisions based on business rules.",
      capabilities: [
        "Data analysis",
        "Risk assessment",
        "Rule-based logic",
        "Predictive modeling",
      ],
    },
    {
      name: "Task Execution Agents",
      description:
        "Action-oriented agents that perform specific tasks like data entry, file processing, or API interactions.",
      capabilities: [
        "API integration",
        "File manipulation",
        "Database operations",
        "Web scraping",
      ],
    },
  ];

  const integrations = [
    "Slack",
    "Microsoft Teams",
    "Discord",
    "Salesforce",
    "HubSpot",
    "Zendesk",
    "Intercom",
    "Gmail",
    "Outlook",
    "Notion",
    "Airtable",
    "Custom APIs",
  ];

  return (
    <div className="bg-white">
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1e293b] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-indigo-500/20 to-blue-500/20 rounded-full mb-6 border border-indigo-500/30">
                <Bot className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-medium">Custom AI Agents</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
                Intelligent Agents That Work for You
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Deploy custom-trained AI agents that handle tasks autonomously, learn from experience, and scale with your business.
              </p>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-lg font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105"
              >
                Book Free Automation Audit
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1768323275769-6615e7cfcbe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHJvYm90JTIwYXV0b21hdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxOTE0OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Custom AI Agents"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              AI Agent Performance Metrics
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the transformative impact AI agents have on your operations
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-indigo-500 hover:shadow-xl transition-all"
              >
                <div className="text-5xl font-black text-transparent bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text mb-2">
                  {benefit.metric}
                </div>
                <div className="text-lg font-bold text-[#0F172A] mb-2">
                  {benefit.label}
                </div>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Advanced AI Agent Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Build intelligent agents with cutting-edge AI technology
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-indigo-500 hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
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

      {/* Agent Types Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Types of AI Agents We Build
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Different agent types for different business needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {agentTypes.map((type, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-indigo-500 hover:shadow-xl transition-all"
              >
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                  {type.name}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {type.description}
                </p>
                <div className="space-y-2">
                  {type.capabilities.map((capability, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{capability}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              AI Agent Use Cases
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world applications of custom AI agents across industries
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-indigo-500 hover:shadow-xl transition-all"
              >
                <useCase.icon className="w-12 h-12 text-indigo-500 mb-4" />
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Deploy Agents Anywhere
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Integrate AI agents with all your favorite tools and platforms
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-medium text-gray-700 hover:border-indigo-500 hover:shadow-lg transition-all"
              >
                {integration}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-indigo-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
            Ready to Deploy Custom AI Agents?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Let's build intelligent agents that transform how your business operates.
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
