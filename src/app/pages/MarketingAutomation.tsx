import { useState } from "react";
import {
  LineChart,
  Mail,
  Share2,
  Target,
  TrendingUp,
  Users,
  Zap,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  MessageSquare,
  Globe,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import BookingModal from "../components/BookingModal";

export default function MarketingAutomation() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const features = [
    {
      icon: Mail,
      title: "Multi-Channel Campaign Automation",
      description:
        "Orchestrate seamless campaigns across email, SMS, social media, and paid ads from a single unified platform.",
    },
    {
      icon: Users,
      title: "Behavioral Email Sequences",
      description:
        "Trigger personalized email sequences based on user behavior, engagement, and journey stage for maximum conversion.",
    },
    {
      icon: Share2,
      title: "Social Media Automation",
      description:
        "Schedule, publish, and optimize social media content across all platforms with AI-powered recommendations.",
    },
    {
      icon: Target,
      title: "Content Personalization",
      description:
        "Deliver hyper-personalized content to each customer based on their preferences, behavior, and demographics.",
    },
    {
      icon: BarChart3,
      title: "A/B Testing & Optimization",
      description:
        "Continuously test and optimize campaigns with automated A/B testing that learns and improves performance over time.",
    },
    {
      icon: TrendingUp,
      title: "ROI Tracking & Attribution",
      description:
        "Track every marketing dollar with advanced attribution modeling to understand what drives real revenue.",
    },
  ];

  const benefits = [
    {
      metric: "5x",
      label: "Campaign Efficiency",
      description: "Automate manual tasks and scale campaigns faster",
    },
    {
      metric: "68%",
      label: "Higher Engagement",
      description: "Personalized content drives better results",
    },
    {
      metric: "3x",
      label: "More Conversions",
      description: "Behavioral triggers convert at higher rates",
    },
    {
      metric: "24/7",
      label: "Always Active",
      description: "Marketing systems that never sleep",
    },
  ];

  const useCases = [
    {
      title: "Email Marketing Automation",
      description:
        "Build sophisticated email sequences that nurture leads, onboard customers, and drive repeat purchases automatically.",
      icon: Mail,
    },
    {
      title: "Social Media Management",
      description:
        "Plan, schedule, and publish content across all social platforms while monitoring engagement and optimizing performance.",
      icon: Share2,
    },
    {
      title: "Lead Nurturing Campaigns",
      description:
        "Guide prospects through your funnel with automated, personalized content that moves them closer to conversion.",
      icon: Users,
    },
    {
      title: "Customer Segmentation",
      description:
        "Automatically segment your audience based on behavior, demographics, and engagement for targeted campaigns.",
      icon: Target,
    },
    {
      title: "Campaign Analytics",
      description:
        "Get real-time insights into campaign performance with automated reporting and actionable recommendations.",
      icon: LineChart,
    },
    {
      title: "Content Distribution",
      description:
        "Distribute content across multiple channels simultaneously while optimizing timing and format for each platform.",
      icon: Globe,
    },
  ];

  const integrations = [
    "HubSpot",
    "Mailchimp",
    "ActiveCampaign",
    "Facebook Ads",
    "Google Ads",
    "LinkedIn Ads",
    "Twitter",
    "Instagram",
    "Buffer",
    "Hootsuite",
    "Google Analytics",
    "Segment",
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full mb-6 border border-orange-500/30">
                <LineChart className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-medium">Marketing Automation</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
                Scale Your Marketing with AI
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Automate multi-channel campaigns, personalize content at scale, and drive measurable ROI with intelligent marketing automation.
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
                  src="https://images.unsplash.com/photo-1557838923-2985c318be48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYXV0b21hdGlvbiUyMGNhbXBhaWdufGVufDF8fHx8MTc3MTkxNDk2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Marketing Automation Dashboard"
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
              Marketing Results That Matter
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our marketing automation systems deliver measurable improvements across all key metrics
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-orange-500 hover:shadow-xl transition-all"
              >
                <div className="text-5xl font-black text-transparent bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text mb-2">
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
              Complete Marketing Automation Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to automate, optimize, and scale your marketing efforts
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-orange-500 hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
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

      {/* Use Cases Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Marketing Automation Use Cases
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how our automation systems transform every aspect of your marketing
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-orange-500 hover:shadow-xl transition-all"
              >
                <useCase.icon className="w-12 h-12 text-orange-500 mb-4" />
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
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with all your favorite marketing tools and platforms
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-medium text-gray-700 hover:border-orange-500 hover:shadow-lg transition-all"
              >
                {integration}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
            Ready to Automate Your Marketing?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Let's build a marketing automation system that drives real results for your business.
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
