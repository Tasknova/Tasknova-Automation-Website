import { motion, useScroll, useTransform } from "motion/react";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Zap,
  Target,
  TrendingUp,
  CheckCircle2,
  Star,
  ChevronRight,
  Brain,
  Workflow,
  DollarSign,
  Users,
  BarChart3,
  Shield,
  Clock,
  ExternalLink,
  Sparkles,
  Award,
  TrendingDown,
  Lightbulb,
  Rocket,
  Play,
  Mail,
  MessageSquare,
  Database,
  FileText,
  CreditCard,
  ShoppingCart,
  Calendar,
  LayoutGrid,
  Send,
  FileCheck,
  DollarSign as StripeIcon,
  Table,
  ListChecks,
  Kanban,
  Phone,
  ClipboardList,
  Calculator,
  Box,
  CheckSquare,
  Layout,
  Briefcase,
  GitBranch,
  AlertTriangle,
} from "lucide-react";
import BookingModal from "../components/BookingModal";
import AnimatedCounter from "../components/AnimatedCounter";
import FeatureCard from "../components/FeatureCard";
import ProcessTimeline from "../components/ProcessTimeline";
import ComparisonSlider from "../components/ComparisonSlider";
import IntegrationMarquee from "../components/IntegrationMarquee";
import Navigation from "../components/Navigation";
import ScrollToTop from "../components/ScrollToTop";
import ROICalculator from "../components/ROICalculator";
import IndustryShowcase from "../components/IndustryShowcase";
import FAQSection from "../components/FAQSection";
import DetailedCaseStudies from "../components/DetailedCaseStudies";
import StatsGrid from "../components/StatsGrid";
import RotatingHeadlineText from "../components/RotatingHeadlineText";

export default function HomeEnhanced() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const stats = [
    {
      value: 70,
      suffix: "%",
      label: "Less Sprint Chasing",
      description: "Reduction in time spent tracking down sprint updates",
      icon: "trending",
    },
    {
      value: 90,
      suffix: "%",
      label: "CRM Auto-Updated",
      description: "Automatic logging without manual data entry",
      icon: "clock",
    },
    {
      value: 40,
      suffix: "%",
      label: "Faster Onboarding",
      description: "Customer implementation acceleration",
      icon: "zap",
    },
    {
      value: 24,
      suffix: "/7",
      label: "Always On",
      description: "Your AI systems never sleep or take breaks",
      icon: "star",
    },
  ];

  const processSteps = [
    {
      icon: Target,
      title: "Workflow Analysis",
      description: "We audit your sprint tracking, CRM hygiene, and onboarding workflows to identify where execution breaks down and time is wasted.",
      duration: "Week 1",
    },
    {
      icon: Brain,
      title: "Engine Design",
      description: "We design your custom Execution Automation Engine - whether it's sprint control, CRM coordination, or implementation tracking.",
      duration: "Week 2",
    },
    {
      icon: Workflow,
      title: "Build & Deploy",
      description: "We build your automation engine, integrate with Jira/Linear/HubSpot/Salesforce, and test until it runs flawlessly.",
      duration: "Week 3-4",
    },
    {
      icon: Zap,
      title: "Launch & Scale",
      description: "Go live with your Digital Scrum Master, CRM Coordinator, or Pro Implementation Manager - then optimize based on real performance data.",
      duration: "Week 5+",
    },
  ];

  const createLogo = (color: string, text: string) => {
    const textColor = color === "#FFE01B" ? "text-gray-800" : "text-white";
    return (
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${textColor}`} style={{ backgroundColor: color }}>
        {text}
      </div>
    );
  };

  const integrations = [
    { 
      name: "Make", 
      category: "Automation", 
      color: "#6D3AEC", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#6D3AEC" }}><Workflow className="w-6 h-6" /></div>, 
      url: "https://www.make.com",
      description: "Advanced visual automation platform with 1000+ app integrations and powerful scenario builder.",
      setupTime: "3 min"
    },
    { 
      name: "Zapier", 
      category: "Automation", 
      color: "#FF4A00", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#FF4A00" }}><Zap className="w-6 h-6" /></div>, 
      url: "https://zapier.com",
      description: "Connect your apps and automate workflows with the most popular automation platform.",
      setupTime: "2 min"
    },
    { 
      name: "OpenAI", 
      category: "AI", 
      color: "#10A37F", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#10A37F" }}><Brain className="w-6 h-6" /></div>, 
      url: "https://openai.com",
      description: "Cutting-edge AI language models for intelligent automation and content generation.",
      setupTime: "5 min"
    },
    { 
      name: "HubSpot", 
      category: "CRM", 
      color: "#FF7A59", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#FF7A59" }}><Users className="w-6 h-6" /></div>, 
      url: "https://www.hubspot.com",
      description: "Complete CRM platform with marketing, sales, and service automation capabilities.",
      setupTime: "8 min"
    },
    { 
      name: "Salesforce", 
      category: "CRM", 
      color: "#00A1E0", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#00A1E0" }}><Target className="w-6 h-6" /></div>, 
      url: "https://www.salesforce.com",
      description: "World's #1 CRM platform for enterprise sales and customer relationship management.",
      setupTime: "10 min"
    },
    { 
      name: "Slack", 
      category: "Communication", 
      color: "#4A154B", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#4A154B" }}><MessageSquare className="w-6 h-6" /></div>, 
      url: "https://slack.com",
      description: "Team collaboration and messaging platform with powerful integration capabilities.",
      setupTime: "2 min"
    },
    { 
      name: "Gmail", 
      category: "Email", 
      color: "#EA4335", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#EA4335" }}><Mail className="w-6 h-6" /></div>, 
      url: "https://mail.google.com",
      description: "Google's email service with smart automation and filtering capabilities.",
      setupTime: "3 min"
    },
    { 
      name: "Airtable", 
      category: "Database", 
      color: "#FCB400", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-800" style={{ backgroundColor: "#FCB400" }}><Database className="w-6 h-6" /></div>, 
      url: "https://airtable.com",
      description: "Flexible spreadsheet-database hybrid with powerful API and automation features.",
      setupTime: "4 min"
    },
    { 
      name: "Notion", 
      category: "Productivity", 
      color: "#000000", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#000000" }}><FileText className="w-6 h-6" /></div>, 
      url: "https://www.notion.so",
      description: "All-in-one workspace for notes, docs, wikis, and project management.",
      setupTime: "3 min"
    },
    { 
      name: "Stripe", 
      category: "Payments", 
      color: "#635BFF", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#635BFF" }}><CreditCard className="w-6 h-6" /></div>, 
      url: "https://stripe.com",
      description: "Complete payment infrastructure with subscription billing and revenue automation.",
      setupTime: "6 min"
    },
    { 
      name: "Google Sheets", 
      category: "Spreadsheets", 
      color: "#0F9D58", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#0F9D58" }}><Table className="w-6 h-6" /></div>, 
      url: "https://sheets.google.com",
      description: "Collaborative spreadsheets with real-time editing and powerful formula capabilities.",
      setupTime: "2 min"
    },
    { 
      name: "Asana", 
      category: "Project Mgmt", 
      color: "#F06A6A", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#F06A6A" }}><ListChecks className="w-6 h-6" /></div>, 
      url: "https://asana.com",
      description: "Project management platform for team coordination and workflow automation.",
      setupTime: "5 min"
    },
    { 
      name: "Trello", 
      category: "Project Mgmt", 
      color: "#0079BF", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#0079BF" }}><Kanban className="w-6 h-6" /></div>, 
      url: "https://trello.com",
      description: "Visual project boards with kanban-style task management and automation.",
      setupTime: "3 min"
    },
    { 
      name: "Calendly", 
      category: "Scheduling", 
      color: "#006BFF", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#006BFF" }}><Calendar className="w-6 h-6" /></div>, 
      url: "https://calendly.com",
      description: "Automated scheduling tool that eliminates back-and-forth emails.",
      setupTime: "4 min"
    },
    { 
      name: "Mailchimp", 
      category: "Email Marketing", 
      color: "#FFE01B", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-800" style={{ backgroundColor: "#FFE01B" }}><Send className="w-6 h-6" /></div>, 
      url: "https://mailchimp.com",
      description: "Email marketing platform with automation, analytics, and CRM features.",
      setupTime: "6 min"
    },
    { 
      name: "Intercom", 
      category: "Support", 
      color: "#1F8DED", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#1F8DED" }}><Phone className="w-6 h-6" /></div>, 
      url: "https://www.intercom.com",
      description: "Customer messaging platform with chatbots and automated support workflows.",
      setupTime: "7 min"
    },
    { 
      name: "Typeform", 
      category: "Forms", 
      color: "#262627", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#262627" }}><ClipboardList className="w-6 h-6" /></div>, 
      url: "https://www.typeform.com",
      description: "Beautiful forms and surveys with conversational interfaces and logic jumps.",
      setupTime: "3 min"
    },
    { 
      name: "QuickBooks", 
      category: "Accounting", 
      color: "#2CA01C", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#2CA01C" }}><Calculator className="w-6 h-6" /></div>, 
      url: "https://quickbooks.intuit.com",
      description: "Complete accounting software with automated invoicing and expense tracking.",
      setupTime: "8 min"
    },
    { 
      name: "Shopify", 
      category: "E-commerce", 
      color: "#95BF47", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#95BF47" }}><ShoppingCart className="w-6 h-6" /></div>, 
      url: "https://www.shopify.com",
      description: "E-commerce platform with inventory management and order automation.",
      setupTime: "10 min"
    },
    { 
      name: "ClickUp", 
      category: "Project Mgmt", 
      color: "#7B68EE", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#7B68EE" }}><CheckSquare className="w-6 h-6" /></div>, 
      url: "https://clickup.com",
      description: "All-in-one productivity platform with tasks, docs, goals, and automation.",
      setupTime: "5 min"
    },
    { 
      name: "Monday", 
      category: "Project Mgmt", 
      color: "#FF3D57", 
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#FF3D57" }}><Layout className="w-6 h-6" /></div>, 
      url: "https://monday.com",
      description: "Work operating system with customizable workflows and visual project tracking.",
      setupTime: "6 min"
    },
  ];

  return (
    <div className="bg-white overflow-hidden">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B1220]">
        {/* Simplified Animated Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
          {/* Subtle animated gradient mesh */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              background: `
                radial-gradient(ellipse 80% 80% at 50% -20%, rgba(37, 99, 235, 0.3), transparent),
                radial-gradient(ellipse 60% 60% at 120% 120%, rgba(124, 58, 237, 0.3), transparent)
              `,
              animation: 'gradientShift 20s ease infinite'
            }}
          ></div>

          {/* Subtle flowing lines - reduced quantity */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(37, 99, 235, 0)" />
                <stop offset="50%" stopColor="rgba(37, 99, 235, 0.4)" />
                <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
              </linearGradient>
              <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(124, 58, 237, 0)" />
                <stop offset="50%" stopColor="rgba(124, 58, 237, 0.4)" />
                <stop offset="100%" stopColor="rgba(124, 58, 237, 0)" />
              </linearGradient>
            </defs>
            
            {/* Fewer horizontal lines, slower animation */}
            {[...Array(8)].map((_, i) => (
              <line
                key={`line-${i}`}
                x1="-100%"
                y1={`${i * 12}%`}
                x2="200%"
                y2={`${i * 12}%`}
                stroke={i % 2 === 0 ? "url(#lineGradient1)" : "url(#lineGradient2)"}
                strokeWidth="1"
                style={{
                  animationName: 'flowLine',
                  animationDuration: `${8 + (i % 2) * 2}s`,
                  animationTimingFunction: 'linear',
                  animationIterationCount: 'infinite',
                  animationDelay: `${i * 0.5}s`
                }}
              />
            ))}
          </svg>

          {/* Very subtle particles - fewer and slower */}
          <div className="absolute inset-0 opacity-30">
            {[...Array(12)].map((_, i) => {
              const floatDuration = 15 + Math.random() * 15;
              const floatDelay = Math.random() * 10;
              const particleOpacity = Math.random() * 0.3 + 0.1;
              
              return (
                <div
                  key={`particle-${i}`}
                  className="absolute w-1 h-1 bg-blue-400 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationName: 'particleFloat',
                    animationDuration: `${floatDuration}s`,
                    animationTimingFunction: 'linear',
                    animationIterationCount: 'infinite',
                    animationDelay: `${floatDelay}s`,
                    opacity: particleOpacity
                  }}
                ></div>
              );
            })}
          </div>

          {/* Static grid overlay - no animation */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }}
          ></div>
        </div>

        {/* Dark overlay */}
        <div 
          className="absolute inset-0 w-full h-full z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(11, 18, 32, 0.5), rgba(11, 18, 32, 0.8))'
          }}
        ></div>

        {/* Animated background elements - slower motion */}
        <div className="absolute inset-0 z-20">
          {/* Floating orbs - slower and more subtle */}
          <motion.div
            className="absolute top-20 left-20 w-72 h-72 bg-[#2563EB] rounded-full blur-[120px] opacity-15"
            animate={{
              scale: [1, 1.1, 1],
              x: [0, 20, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-96 h-96 bg-[#7C3AED] rounded-full blur-[120px] opacity-15"
            animate={{
              scale: [1, 1.15, 1],
              x: [0, -30, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Smoother CSS animations */}
        <style>{`
          @keyframes gradientShift {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(3%, 3%) scale(1.05); }
          }
          
          @keyframes flowLine {
            0% { transform: translateX(-100%); opacity: 0; }
            20% { opacity: 0.2; }
            80% { opacity: 0.2; }
            100% { transform: translateX(100%); opacity: 0; }
          }
          
          @keyframes particleFloat {
            0% { transform: translate(0, 0); opacity: 0; }
            20% { opacity: 0.3; }
            80% { opacity: 0.3; }
            100% { transform: translate(150vw, -80px); opacity: 0; }
          }
        `}</style>

        <div className="relative z-30 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-8 border border-white/20"
          >
            <Star className="w-4 h-4 text-[#2563EB]" />
            <span className="text-sm font-medium text-white">
              AI-Powered Growth Infrastructure
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl lg:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tight"
          >
            Automate Your
            <br />
            <RotatingHeadlineText 
              words={["Sprint Updates", "CRM Logging", "Team Coordination", "Customer Onboarding", "Sales Follow Ups", "Implementation Tracking"]}
              interval={2000}
              className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent"
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl lg:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            TaskNova builds intelligent AI systems that eliminate manual work,
            capture more leads, and scale your revenue — all on autopilot.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => setIsBookingOpen(true)}
              className="group px-8 py-5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-lg font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105 flex items-center gap-2"
            >
              Book Free Automation Audit
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-5 bg-white/10 backdrop-blur-md text-white text-lg font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all flex items-center gap-2">
              View Case Studies
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-400"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
              <span>No-code setup</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
              <span>30-day guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
              <span>Done-for-you service</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-bold text-[#0F172A] mb-4">
              Real Results, Real Fast
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our clients see measurable impact within weeks, not months
            </p>
          </motion.div>

          <StatsGrid stats={stats} />
        </div>
      </section>

      {/* Before/After Comparison */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-bold text-[#0F172A] mb-4">
              From Manual to Automatic
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See what changes when you deploy AI automation
            </p>
          </motion.div>

          <ComparisonSlider
            before={{
              title: "Without AI Automation",
              items: [
                "Manual data entry eating 20+ hours per week",
                "Leads falling through the cracks",
                "Inconsistent follow-up and lost opportunities",
                "Limited visibility into your pipeline",
                "Team drowning in repetitive admin work",
                "Growth bottlenecked by manual processes",
              ],
            }}
            after={{
              title: "With TaskNova AI Systems",
              items: [
                "100% automated lead capture and qualification",
                "24/7 intelligent follow-up that never misses",
                "Real-time dashboards and actionable insights",
                "Team focused on high-value strategic work",
                "Predictable, scalable growth infrastructure",
                "5-10x ROI within first 90 days",
              ],
            }}
          />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-white relative overflow-hidden">
        {/* Background grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
              <Zap className="w-4 h-4 text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#2563EB]">Execution Automation</span>
            </div>
            <h2 className="text-5xl lg:text-7xl font-bold text-[#0F172A] mb-6 leading-[1.1]">
              Stop Wasting Hours on Manual Chasing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Reduce sprint overhead by 70%, cut CRM input by 90%, and eliminate coordination delays with production-ready automation engines.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Sprint Control Engine */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0, duration: 0.5 }}
              className="group relative"
            >
              <Link to="/ai-lead-engine" className="block">
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                
                {/* Card */}
                <div className="relative p-10 bg-white rounded-2xl border border-gray-200 hover:border-blue-200 hover:shadow-2xl transition-all duration-300">
                  {/* Metric Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 rounded-full mb-6">
                    <TrendingDown className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-semibold text-blue-600">70% less chasing</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="inline-flex w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Target className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                    Digital Scrum Master
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    Stop spending 10 hours per week chasing sprint updates. Auto detects stalled tickets and alerts before failure.
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      <span>Auto detect stalled tickets</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      <span>Alert before sprint failure</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center text-[#2563EB] font-semibold group-hover:translate-x-1 transition-transform">
                    Learn more
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Sales Follow Up Engine */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="group relative"
            >
              <Link to="/smart-crm" className="block">
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                
                {/* Card */}
                <div className="relative p-10 bg-white rounded-2xl border border-gray-200 hover:border-purple-200 hover:shadow-2xl transition-all duration-300">
                  {/* Metric Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 rounded-full mb-6">
                    <TrendingDown className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-semibold text-purple-600">90% less CRM input</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="inline-flex w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                    CRM Coordinator
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    Your CRM should not depend on your reps remembering to update it. Auto log calls and alert on dormant deals.
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-purple-500" />
                      <span>Auto log call outcomes</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-purple-500" />
                      <span>Alert on dormant deals</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center text-[#2563EB] font-semibold group-hover:translate-x-1 transition-transform">
                    Learn more
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Cross Team Coordination Engine */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="group relative"
            >
              <Link to="/workflow-orchestration" className="block">
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                
                {/* Card */}
                <div className="relative p-10 bg-white rounded-2xl border border-gray-200 hover:border-orange-200 hover:shadow-2xl transition-all duration-300">
                  {/* Metric Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 rounded-full mb-6">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-semibold text-orange-600">Zero coordination delays</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="inline-flex w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <GitBranch className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                    Cross Team Coordination Engine
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    When frontend waits for backend and nobody knows why. Detect conflicts and generate weekly summaries.
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-orange-500" />
                      <span>Detect dependency conflicts</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-orange-500" />
                      <span>Weekly coordination summaries</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center text-[#2563EB] font-semibold group-hover:translate-x-1 transition-transform">
                    Learn more
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Implementation Tracker Engine */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="group relative"
            >
              <Link to="/revenue-operations" className="block">
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                
                {/* Card */}
                <div className="relative p-10 bg-white rounded-2xl border border-gray-200 hover:border-green-200 hover:shadow-2xl transition-all duration-300">
                  {/* Metric Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 rounded-full mb-6">
                    <TrendingDown className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-600">40% less manual follow up</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="inline-flex w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Users className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                    Pro Implementation Manager
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    Your onboarding team spends 40% of time chasing customers. Track stalled steps and flag churn risk.
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>Track stalled onboarding steps</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>Flag churn risk early</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center text-[#2563EB] font-semibold group-hover:translate-x-1 transition-transform">
                    Learn more
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-6xl font-bold text-[#0F172A] mb-4">
              From Chaos to Control in 30 Days
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our proven process takes you from manual chasing to automated execution tracking
            </p>
          </motion.div>

          <ProcessTimeline steps={processSteps} />
        </div>
      </section>

      {/* Integration Logos */}
      <section className="relative py-32 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        
        {/* Floating gradient orbs */}
        <motion.div
          className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-[#2563EB]/20 to-[#7C3AED]/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-br from-[#7C3AED]/20 to-[#2563EB]/20 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#2563EB]/10 to-[#7C3AED]/10 backdrop-blur-sm rounded-full mb-6 border border-[#2563EB]/20"
            >
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse"></div>
                <div className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                <div className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" style={{ animationDelay: "0.4s" }}></div>
              </div>
              <span className="text-sm font-semibold bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                100+ Integrations
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl lg:text-7xl font-bold text-[#0F172A] mb-6 leading-[1.1] tracking-tight"
            >
              Connects With{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                  Your Stack
                </span>
                {/* Underline decoration */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full"
                  style={{ originX: 0 }}
                />
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Seamless integration with <span className="font-bold text-[#2563EB]">100+ enterprise tools</span> you already use.
              <br />
              <span className="text-lg text-gray-500 mt-2 inline-block">
                No complicated setup. No code required. Just pure automation magic.
              </span>
            </motion.p>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-8 mt-10"
            >
              <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl border border-gray-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <div className="text-left">
                  <div className="text-2xl font-bold text-[#0F172A]">100+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Integrations</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl border border-gray-200 shadow-sm">
                <Zap className="w-5 h-5 text-[#2563EB]" />
                <div className="text-left">
                  <div className="text-2xl font-bold text-[#0F172A]">5 min</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Setup Time</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl border border-gray-200 shadow-sm">
                <Shield className="w-5 h-5 text-[#7C3AED]" />
                <div className="text-left">
                  <div className="text-2xl font-bold text-[#0F172A]">100%</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Secure</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Marquee Component */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <IntegrationMarquee integrations={integrations} />
          </motion.div>

          {/* Bottom CTA Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-center mt-16"
          >
            {/* Divider */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-gray-300"></div>
              <Star className="w-5 h-5 text-[#2563EB]" />
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-gray-300"></div>
            </div>

            <p className="text-lg text-gray-600 mb-8 font-medium">
              <span className="text-[#2563EB] font-bold">+ 100 more integrations</span> available including custom APIs and webhooks
            </p>
            
            {/* Integration categories */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {[
                "CRM & Sales",
                "Marketing",
                "E-commerce",
                "Analytics",
                "Communication",
                "Project Management",
                "Finance & Accounting",
                "Custom APIs",
              ].map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 + index * 0.05, duration: 0.3 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm hover:border-[#2563EB] hover:shadow-md transition-all cursor-default"
                >
                  <span className="text-sm font-medium text-gray-700 hover:text-[#2563EB] transition-colors">
                    {category}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.6 }}
              onClick={() => window.location.href = '/integrations'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-lg font-semibold rounded-xl shadow-xl shadow-[#2563EB]/30 hover:shadow-2xl hover:shadow-[#2563EB]/40 transition-all"
            >
              <span>View All Integrations</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            {/* Trust badge */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="mt-6 text-sm text-gray-500 flex items-center justify-center gap-2"
            >
              <Shield className="w-4 h-4 text-green-500" />
              <span>Enterprise-grade security with OAuth 2.0 and SOC 2 compliance</span>
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-bold text-[#0F172A] mb-4">
              Trusted by Growth Leaders
            </h2>
            <p className="text-xl text-gray-600">
              Join hundreds of businesses scaling with AI automation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Our Digital Scrum Master eliminated endless sprint check-ins. We get automatic updates on every ticket without ever asking.",
                author: "Sarah Chen",
                role: "CTO, DevFlow",
                metric: "15hrs saved",
              },
              {
                quote: "The CRM Coordinator keeps our Salesforce pristine. Every call, email, and meeting is logged automatically—100% accuracy.",
                author: "Michael Rodriguez",
                role: "VP Sales, GrowthStack",
                metric: "90% auto-logged",
              },
              {
                quote: "Our Pro Implementation Manager onboards new customers while we sleep. 40% faster time-to-value, zero manual work.",
                author: "Jessica Thompson",
                role: "Head of CS, CloudVault",
                metric: "40% faster",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-gray-200 hover:border-[#2563EB] hover:shadow-2xl transition-all flex flex-col"
              >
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
                <p className="text-gray-700 mb-6 leading-relaxed italic flex-grow">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-end justify-between pt-4 border-t border-gray-200">
                  <div className="flex-1">
                    <div className="font-bold text-[#0F172A] text-lg mb-0.5">{testimonial.author}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                  <div className="flex flex-col items-end justify-end ml-4">
                    <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED] leading-none mb-0.5">
                      {testimonial.metric}
                    </div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide">
                      Impact
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Detailed Case Studies Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#2563EB]/10 to-[#7C3AED]/10 rounded-full mb-4 border border-[#2563EB]/20">
              <Award className="w-4 h-4 text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#2563EB]">Success Stories</span>
            </div>
            <h2 className="text-5xl lg:text-7xl font-bold text-[#0F172A] mb-6">
              Real Clients, Real Results
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See exactly how we've helped businesses like yours scale with AI automation. 
              These aren't hypothetical case studies—these are detailed breakdowns of actual client implementations.
            </p>
          </motion.div>

          <DetailedCaseStudies />
        </div>
      </section>

      {/* NEW: ROI Calculator Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full mb-4 border border-green-200">
              <DollarSign className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-700">ROI Calculator</span>
            </div>
            <h2 className="text-5xl lg:text-7xl font-bold text-[#0F172A] mb-6">
              Calculate Your Potential ROI
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See exactly how much TaskNova can save and earn for your business. 
              Adjust the inputs to match your situation and watch the numbers.
            </p>
          </motion.div>

          <ROICalculator />
        </div>
      </section>

      {/* NEW: Industry Showcase Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <IndustryShowcase />
        </div>
      </section>

      {/* NEW: FAQ Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FAQSection />
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl lg:text-7xl font-bold mb-6"
          >
            Ready to Stop Chasing and Start Executing?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            Book a free execution audit and discover how Execution Automation Engines can transform your operations in 30 days.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onClick={() => setIsBookingOpen(true)}
            className="group px-12 py-6 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xl font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105 inline-flex items-center gap-3"
          >
            Book Your Free Audit Now
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </motion.button>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-gray-400"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
              <span>Free consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
              <span>Custom roadmap</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
              <span>No commitment</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navigation */}
      <Navigation onBookingClick={() => setIsBookingOpen(true)} />

      {/* Scroll to Top */}
      <ScrollToTop />
    </div>
  );
}