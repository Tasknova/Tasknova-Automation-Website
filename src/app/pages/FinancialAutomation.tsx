import { useState } from "react";
import {
  DollarSign,
  Receipt,
  CreditCard,
  TrendingUp,
  FileText,
  Calculator,
  Wallet,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  PieChart,
  Clock,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import BookingModal from "../components/BookingModal";

export default function FinancialAutomation() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const features = [
    {
      icon: Receipt,
      title: "Automated Invoicing & Billing",
      description:
        "Generate, send, and track invoices automatically with smart billing workflows that handle recurring payments and reminders.",
    },
    {
      icon: CreditCard,
      title: "Payment Processing & Reconciliation",
      description:
        "Accept payments across multiple channels and automatically reconcile transactions with your accounting system.",
    },
    {
      icon: Wallet,
      title: "Expense Tracking & Categorization",
      description:
        "Capture receipts, categorize expenses, and track spending automatically with AI-powered recognition and classification.",
    },
    {
      icon: FileText,
      title: "Financial Reporting Automation",
      description:
        "Generate comprehensive financial reports automatically with real-time insights into revenue, expenses, and profitability.",
    },
    {
      icon: Calculator,
      title: "Revenue Recognition",
      description:
        "Automate complex revenue recognition rules and ensure compliance with accounting standards like ASC 606.",
    },
    {
      icon: TrendingUp,
      title: "Cash Flow Forecasting",
      description:
        "Predict future cash positions with AI-powered forecasting that analyzes historical data and payment patterns.",
    },
  ];

  const benefits = [
    {
      metric: "90%",
      label: "Time Saved",
      description: "Reduce manual accounting work dramatically",
    },
    {
      metric: "99.9%",
      label: "Accuracy Rate",
      description: "Eliminate human errors in financial data",
    },
    {
      metric: "3x",
      label: "Faster Close",
      description: "Speed up month-end and quarter-end close",
    },
    {
      metric: "Real-time",
      label: "Visibility",
      description: "Instant access to financial insights",
    },
  ];

  const useCases = [
    {
      title: "Automated Invoice Generation",
      description:
        "Create professional invoices automatically based on contracts, milestones, or time tracking. Send reminders for overdue payments.",
      icon: Receipt,
    },
    {
      title: "Subscription Billing",
      description:
        "Handle recurring billing, prorations, upgrades, and downgrades automatically with flexible subscription management.",
      icon: CreditCard,
    },
    {
      title: "Expense Management",
      description:
        "Capture receipts via mobile app or email, automatically extract data, categorize expenses, and sync with accounting software.",
      icon: Wallet,
    },
    {
      title: "Financial Dashboards",
      description:
        "Real-time dashboards showing P&L, cash flow, revenue trends, and KPIs with drill-down capabilities for detailed analysis.",
      icon: BarChart3,
    },
    {
      title: "Multi-Currency Support",
      description:
        "Handle international transactions with automatic currency conversion, exchange rate updates, and multi-currency reporting.",
      icon: DollarSign,
    },
    {
      title: "Audit Trail & Compliance",
      description:
        "Maintain complete audit trails of all financial transactions with automated compliance checks and regulatory reporting.",
      icon: FileText,
    },
  ];

  const integrations = [
    "QuickBooks",
    "Xero",
    "NetSuite",
    "Stripe",
    "PayPal",
    "Square",
    "Bill.com",
    "Expensify",
    "Concur",
    "FreshBooks",
    "Wave",
    "Sage",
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full mb-6 border border-green-500/30">
                <DollarSign className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">Financial Automation</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
                Streamline Your Financial Operations
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Automate invoicing, billing, expenses, and reporting to save time, reduce errors, and gain real-time financial visibility.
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
                  src="https://images.unsplash.com/photo-1618044733300-9472054094ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhY2NvdW50aW5nJTIwZGFzaGJvYXJkJTIwY2hhcnRzfGVufDF8fHx8MTc3MTkxNDk2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Financial Automation Dashboard"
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
              Financial Results You Can Count On
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our financial automation delivers measurable improvements to your bottom line
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-green-500 hover:shadow-xl transition-all"
              >
                <div className="text-5xl font-black text-transparent bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text mb-2">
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
              Complete Financial Automation Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to automate your financial operations from end to end
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-green-500 hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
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
              Financial Automation Use Cases
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform every aspect of your financial operations with intelligent automation
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-green-500 hover:shadow-xl transition-all"
              >
                <useCase.icon className="w-12 h-12 text-green-500 mb-4" />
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
              Connect with all your favorite accounting and finance tools
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-medium text-gray-700 hover:border-green-500 hover:shadow-lg transition-all"
              >
                {integration}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
            Ready to Automate Your Finances?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Let's build a financial automation system that saves time and improves accuracy.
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
