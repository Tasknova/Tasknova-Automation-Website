import { ImageWithFallback } from "./figma/ImageWithFallback";
import tasknovaLogo from "../../assets/tasknova-logo.png";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowRight, Zap, Target, CheckCircle2, Clock, ExternalLink, Heart, Sparkles, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface FooterProps {
  onBookingClick: () => void;
}

export default function Footer({ onBookingClick }: FooterProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail("");
    }, 3000);
  };

  const footerLinks = {
    Services: [
      { name: "Digital Scrum Master", href: "/ai-lead-engine" },
      { name: "CRM Coordinator", href: "/smart-crm" },
      { name: "Cross Team Coordination Engine", href: "/workflow-orchestration" },
      { name: "Pro Implementation Manager", href: "/revenue-operations" },
      { name: "Custom Integrations", href: "#" },
    ],
    "AI Agents": [
      { name: "Sales Agent", href: "#" },
      { name: "Support Agent", href: "#" },
      { name: "Marketing Agent", href: "#" },
      { name: "Data Agent", href: "#" },
      { name: "Custom Agents", href: "#" },
    ],
    Company: [
      { name: "About Us", href: "#" },
      { name: "Case Studies", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Contact", href: "#" },
    ],
    Resources: [
      { name: "Documentation", href: "#" },
      { name: "Templates", href: "#" },
      { name: "Tutorials", href: "#" },
      { name: "Community", href: "#" },
      { name: "Support", href: "#" },
    ],
  };

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com", color: "hover:text-[#3b5998]" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com", color: "hover:text-[#1DA1F2]" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com", color: "hover:text-[#0A66C2]" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com", color: "hover:text-[#E1306C]" },
    { name: "Email", icon: Mail, href: "mailto:hello@tasknova.ai", color: "hover:text-[#EA4335]" },
    { name: "Phone", icon: Phone, href: "tel:+15551234567", color: "hover:text-[#2563EB]" },
    { name: "MapPin", icon: MapPin, href: "https://maps.google.com", color: "hover:text-[#FF5722]" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 p-8 lg:p-12 bg-gradient-to-r from-[#2563EB]/10 to-[#7C3AED]/10 backdrop-blur-sm rounded-3xl border border-white/10"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                Stay Ahead of the AI Curve
              </h3>
              <p className="text-gray-400 text-lg">
                Get weekly insights, automation tips, and exclusive templates delivered to your inbox.
              </p>
            </div>
            <div>
              <form onSubmit={handleSubscribe} className="flex gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white placeholder-gray-400"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold rounded-xl hover:shadow-2xl transition-all flex items-center gap-2"
                >
                  {isSubscribed ? (
                    <>
                      <span>Subscribed!</span>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center justify-center"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                      </motion.div>
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
              <p className="text-sm text-gray-500 mt-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-gray-400" /> No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 mb-16">
          {/* Company Info */}
          <div className="col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="mb-4">
                <ImageWithFallback
                  src={tasknovaLogo}
                  alt="TaskNova Logo"
                  height={36}
                  className="h-9 w-auto mb-4"
                />
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                AI-powered automation infrastructure for growth-stage businesses. 
                Build intelligent systems that scale your revenue on autopilot.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-3 group cursor-pointer hover:text-[#2563EB] transition-colors">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer hover:text-[#2563EB] transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer hover:text-[#2563EB] transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>hello@tasknova.ai</span>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer hover:text-[#2563EB] transition-colors">
                  <Clock className="w-4 h-4" />
                  <span>Mon-Fri: 9AM - 6PM PST</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h4 className="font-bold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-gray-400 hover:text-[#2563EB] transition-all inline-flex items-center gap-2 group"
                    >
                      <span>{link.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm flex items-center gap-2"
            >
              © 2026 TaskNova. Made with <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> in San Francisco
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all ${social.color}`}
                  title={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-6 text-sm text-gray-400"
            >
              <a href="#" className="hover:text-[#2563EB] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#2563EB] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#2563EB] transition-colors">Cookies</a>
            </motion.div>
          </div>
        </div>

        {/* Floating CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold mb-2">Ready to Transform Your Business?</h3>
          <p className="text-white/80 mb-4">Book a free audit and see what AI can do for you</p>
          <motion.button
            onClick={onBookingClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-[#2563EB] font-semibold rounded-xl hover:shadow-2xl transition-all inline-flex items-center gap-2"
          >
            Book Free Audit
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}