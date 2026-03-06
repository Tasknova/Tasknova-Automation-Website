import { Target, Eye, Lightbulb, ArrowRight, Zap, Users, Rocket, Award, TrendingUp, Shield, Clock, CheckCircle2, Linkedin } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import BookingModal from "../components/BookingModal";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import atharvaBhattadImage from "../../assets/187b27fa14d54a9187f1f9f3297cb77141538bb1.png";
import adiVoraImage from "../../assets/ab4ec7d42274a4c2eef9ed1f28b612549a702f64.png";
import mihirMandviyaImage from "../../assets/0b588bf1555e901632662c01dc0f10f959c60983.png";
import aaravVarmaImage from "../../assets/cb1087e58a3db943adb3f24236ea3a4969ea9518.png";
import rajpalRathoreImage from "../../assets/f695f2103380a8450a6715ff78e24a6f188827fa.png";
import CareersForm from "../components/CareersForm";

export default function About() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const founderProfiles = [
    {
      name: "Aarav Varma",
      role: "Co-Founder & CEO",
      bio: "Aarav started TaskNova after seeing too many growing companies drown in manual work. He focuses on strategy and making sure every system we build actually moves the needle for clients.",
      expertise: ["AI Strategy", "Business Growth", "Systems Architecture"],
      linkedIn: "https://www.linkedin.com/in/aaravvarma/",
      image: aaravVarmaImage,
    },
    {
      name: "Mihir Mandviya",
      role: "Co-Founder & CTO",
      bio: "Mihir builds the AI systems that power everything we do. Before TaskNova, he spent years building automation infrastructure for scaling startups. Now he helps our clients do the same.",
      expertise: ["AI Engineering", "Automation Architecture", "Technical Leadership"],
      linkedIn: "https://www.linkedin.com/in/mihirmandviya/",
      image: mihirMandviyaImage,
    },
  ];

  const teamMembers = [
    {
      name: "Adi Vora",
      role: "CTO",
      linkedIn: "https://www.linkedin.com/in/adivora/",
      image: adiVoraImage,
    },
    {
      name: "Rajpal Rathore",
      role: "AI Automation Engineer",
      linkedIn: "https://www.linkedin.com/in/rajpal-rathore-4293151b6/",
      image: rajpalRathoreImage,
    },
    {
      name: "Atharva Bhattad",
      role: "Junior Product Manager",
      linkedIn: "https://www.linkedin.com/in/atharva-bhattad/",
      image: atharvaBhattadImage,
    },
  ];

  const timeline = [
    {
      year: "2022",
      title: "The Problem",
      description: "Our founders saw growth-stage businesses drowning in manual work. They were scaling revenue but operations couldn't keep up. Hiring wasn't the solution. Systems were.",
    },
    {
      year: "2023",
      title: "The Solution",
      description: "TaskNova was founded to build AI-powered infrastructure for businesses that want to scale without chaos. We started with 3 pilot clients and eliminated 100+ hours of manual work weekly.",
    },
    {
      year: "2024",
      title: "Category Leadership",
      description: "We've built AI systems for 50+ growth-stage businesses across agencies, SaaS, real estate, and consulting. Our clients scale faster, operate leaner, and grow profitably.",
    },
    {
      year: "2025",
      title: "The Future",
      description: "Every business will run on AI infrastructure. We're making that happen faster.",
    },
  ];

  const coreValues = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Results Over Activity",
      description: "We measure what matters. Revenue up, time saved, deals closed. Not hours logged or tasks completed.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Radical Transparency",
      description: "No black boxes. You understand exactly how your systems work, what they do, and why they're built that way. You own your infrastructure.",
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Speed of Execution",
      description: "Most automation projects take months. We deploy production-ready systems in weeks. Speed is a feature, not a luxury.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Founder-First Mindset",
      description: "We think like founders, not consultants. Your growth is our growth. We only succeed when you scale profitably.",
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation as Standard",
      description: "We use the newest AI tech as soon as it's stable. You get what works today, not what was popular last year.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Excellence in Craft",
      description: "Our systems work. They're built to last. We take pride in the quality.",
    },
  ];

  return (
    <div className="bg-white">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1e293b] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 py-24 lg:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <Zap className="w-4 h-4 text-[#2563EB]" />
              <span className="text-sm font-medium">About TaskNova</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              We Build AI Systems<br />That Scale Growth
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
              TaskNova is an AI systems architecture firm that builds intelligent automation infrastructure for growth-stage businesses. We eliminate manual work so you can scale without chaos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full mb-6">
                <Zap className="w-4 h-4 text-[#2563EB]" />
                <span className="text-sm font-semibold text-[#2563EB]">What We Do</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
                AI Systems That Help Companies Scale
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                We're not an automation agency. Think of us more as infrastructure engineers who happen to specialize in AI.
              </p>
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                Here's the problem most teams face. You're growing, but everything takes longer. Leads slip through. Data entry piles up. Your team spends half their time on admin.
              </p>
              <p className="text-xl text-gray-600 leading-relaxed">
                That's where we help. AI systems that handle the repetitive stuff. Your team focuses on what matters.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { metric: "50+", label: "Businesses Scaled" },
                { metric: "1000+", label: "Hours Saved Weekly" },
                { metric: "95%", label: "Client Retention" },
                { metric: "3x", label: "Avg. Growth Rate" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100"
                >
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED] mb-2">
                    {stat.metric}
                  </div>
                  <div className="text-sm font-medium text-gray-700">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Do It */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 rounded-full mb-6">
              <Rocket className="w-4 h-4 text-[#7C3AED]" />
              <span className="text-sm font-semibold text-[#7C3AED]">How We Do It</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
              Our Methodology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine AI expertise, systems thinking, and business strategy. Build infrastructure that actually scales.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Deep Business Analysis",
                description: "We start with your business, not the tech. We find where you're losing time and money, then figure out what to automate.",
              },
              {
                step: "02",
                title: "AI-Native Architecture",
                description: "AI systems from scratch. Not just connecting tools. Intelligent workflows that make decisions, learn patterns, get smarter.",
              },
              {
                step: "03",
                title: "Rapid Implementation",
                description: "Most automation takes months. We ship in weeks. You see results fast, then we keep building.",
              },
              {
                step: "04",
                title: "Continuous Improvement",
                description: "Your AI systems get better as they run. We monitor everything, fix what breaks, and improve what works.",
              },
              {
                step: "05",
                title: "Knowledge Transfer",
                description: "We don't create dependency. We train your team, document everything. You own your systems and can evolve them without us.",
              },
              {
                step: "06",
                title: "Strategic Partnership",
                description: "We're partners, not vendors. As you grow, we grow with you. We expand your infrastructure, add new capabilities, and solve new challenges.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-[#2563EB] hover:shadow-lg transition-all"
              >
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED] mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Do It */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 rounded-full mb-6">
            <Eye className="w-4 h-4 text-[#7C3AED]" />
            <span className="text-sm font-semibold text-[#7C3AED]">Why We Do It</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
            Our Belief
          </h2>
          <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
            AI isn't about replacing people. It's about letting people do better work.
          </p>
          <p className="text-xl text-gray-600 leading-relaxed">
            Too many smart people waste their days on repetitive tasks instead of using their actual skills. We build systems that free them to do real work. Strategy. Creativity. Building relationships.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Philosophy */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="inline-flex w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-2xl items-center justify-center mb-6 shadow-xl">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-4">
                Mission
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Build AI systems that let businesses focus on strategy, creativity, and growth. Make this tech accessible to every company trying to scale, not just enterprises.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="inline-flex w-16 h-16 bg-gradient-to-br from-[#7C3AED] to-[#2563EB] rounded-2xl items-center justify-center mb-6 shadow-xl">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-4">
                Vision
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Every growing business should have access to enterprise-level AI, not just Fortune 500s. Companies should compete on strategy, not who can afford the most people.
              </p>
            </motion.div>

            {/* Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="inline-flex w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-2xl items-center justify-center mb-6 shadow-xl">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-4">
                Philosophy
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Build systems, not projects. Think infrastructure, not services. Partner long-term, not just one project and done.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These values guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 hover:border-[#2563EB] hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-xl flex items-center justify-center text-white mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gradient-to-br from-[#0F172A] to-[#1e293b] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From problem to solution, our journey is a testament to our commitment to growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {timeline.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
              >
                <div className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
                  {event.year}
                </div>
                <h3 className="text-xl font-bold text-[#2563EB] mb-3">{event.title}</h3>
                <p className="text-gray-300 leading-relaxed">{event.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full mb-6">
              <Users className="w-4 h-4 text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#2563EB]">Meet the Founders</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
              The People Behind TaskNova
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built by entrepreneurs who understand the pain of scaling operations. We've been in your shoes, and we're building the systems we wish we had.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {founderProfiles.map((founder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group"
              >
                <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-gray-200 hover:border-[#2563EB] hover:shadow-2xl transition-all h-full flex flex-col">
                  {/* Profile Image */}
                  <div className="flex flex-col items-center mb-6">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                      <ImageWithFallback
                        src={founder.image}
                        alt={founder.name}
                        className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0F172A] mb-1">
                      {founder.name}
                    </h3>
                    <p className="text-lg text-[#2563EB] font-semibold mb-4">
                      {founder.role}
                    </p>
                    <a
                      href={founder.linkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A66C2] text-white rounded-lg hover:bg-[#004182] transition-colors group/linkedin"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span className="text-sm font-medium">Connect on LinkedIn</span>
                      <ArrowRight className="w-4 h-4 group-hover/linkedin:translate-x-1 transition-transform" />
                    </a>
                  </div>

                  {/* Bio */}
                  <p className="text-gray-700 leading-relaxed mb-6 text-center flex-grow">
                    {founder.bio}
                  </p>

                  {/* Expertise */}
                  <div className="border-t border-gray-200 pt-6 mt-auto">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 text-center">
                      Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {founder.expertise.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-gradient-to-r from-[#2563EB]/10 to-[#7C3AED]/10 text-[#2563EB] text-sm font-medium rounded-full border border-[#2563EB]/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Context */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 max-w-4xl mx-auto text-center"
          >
            <div className="p-8 bg-gradient-to-br from-[#0F172A] to-[#1e293b] rounded-2xl text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
              <div className="relative">
                <h3 className="text-2xl font-bold mb-4">Why We Started TaskNova</h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  We've both scaled businesses and experienced the pain of manual operations holding back growth. We knew there had to be a better way. TaskNova was born from our shared vision: to make enterprise-level AI infrastructure accessible to every ambitious business, not just Fortune 500 companies.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full mb-6">
              <Users className="w-4 h-4 text-[#2563EB]" />
              <span className="text-sm font-semibold text-[#2563EB]">Meet the Team</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
              The Team Driving TaskNova
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team is dedicated to building intelligent systems that drive growth and efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-gray-200 hover:border-[#2563EB] hover:shadow-2xl transition-all h-full flex flex-col">
                  {/* Profile Image */}
                  <div className="flex flex-col items-center mb-4">
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                      <ImageWithFallback
                        src={member.image}
                        alt={member.name}
                        className="relative w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-[#0F172A] mb-1 text-center">
                      {member.name}
                    </h3>
                    <p className="text-base text-[#2563EB] font-semibold mb-3 text-center">
                      {member.role}
                    </p>
                    <a
                      href={member.linkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-2 bg-[#0A66C2] text-white rounded-lg hover:bg-[#004182] transition-colors group/linkedin text-sm"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span className="font-medium">Connect</span>
                      <ArrowRight className="w-4 h-4 group-hover/linkedin:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Form Section */}
      <CareersForm />

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
            Ready to Build Your AI Infrastructure?
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Let's talk about how AI systems can help your business grow faster.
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