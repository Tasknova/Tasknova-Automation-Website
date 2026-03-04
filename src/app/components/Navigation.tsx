import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { 
  Target, 
  Brain, 
  Zap, 
  DollarSign, 
  Briefcase, 
  Headphones, 
  Megaphone, 
  BarChart3,
  GitBranch,
  Users,
  Layers
} from "lucide-react";
import tasknovaLogo from "../../assets/tasknova-logo.png";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollProgress(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    {
      name: "Services",
      dropdown: [
        { name: "Digital Scrum Master", description: "Stop spending 10 hours per week chasing sprint updates", icon: Target, href: "/ai-lead-engine" },
        { name: "CRM Coordinator", description: "Your CRM should not depend on your reps remembering to update it", icon: Briefcase, href: "/smart-crm" },
        { name: "Cross Team Coordination Engine", description: "When frontend waits for backend and nobody knows why", icon: GitBranch, href: "/workflow-orchestration" },
        { name: "Pro Implementation Manager", description: "Your onboarding team spends 40% of time chasing customers", icon: Users, href: "/revenue-operations" },
      ],
    },
    {
      name: "AI Agents",
      dropdown: [
        { name: "Sales Agent", description: "24/7 lead qualification & outreach", icon: Briefcase },
        { name: "Support Agent", description: "Instant customer support", icon: Headphones },
        { name: "Marketing Agent", description: "Content & campaign automation", icon: Megaphone },
        { name: "Data Agent", description: "Analytics & insights", icon: BarChart3 },
      ],
    },
    { name: "Industries", href: "#industries" },
    { name: "Templates", href: "#templates" },
    { name: "About", href: "#about" },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#2563EB] origin-left z-50"
        style={{ scaleX: scrollProgress }}
      />

      {/* Main Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrollProgress > 0.05
            ? "bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-200"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="/"
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ImageWithFallback
                src={tasknovaLogo}
                alt="TaskNova Logo"
                height={32}
                className="h-8 w-auto"
              />
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {item.dropdown ? (
                    <>
                      <button
                        className={`flex items-center gap-1 font-medium transition-colors hover:text-[#2563EB] ${
                          scrollProgress > 0.05 ? "text-gray-700" : "text-gray-300"
                        }`}
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${
                          activeDropdown === item.name ? "rotate-180" : ""
                        }`} />
                      </button>

                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {activeDropdown === item.name && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 mt-4 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
                          >
                            <div className="p-2">
                              {item.dropdown.map((subItem, index) => (
                                <motion.a
                                  key={subItem.name}
                                  href={subItem.href}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.05 }}
                                  whileHover={{ backgroundColor: "rgb(241, 245, 249)" }}
                                  className="flex items-start gap-3 p-4 rounded-xl transition-colors group"
                                >
                                  <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB]/10 to-[#7C3AED]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <subItem.icon className="w-5 h-5 text-[#2563EB]" />
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                      <h4 className="font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                                        {subItem.name}
                                      </h4>
                                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all" />
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">{subItem.description}</p>
                                  </div>
                                </motion.a>
                              ))}
                            </div>
                            <div className="bg-gradient-to-r from-[#2563EB]/5 to-[#7C3AED]/5 p-4 border-t border-gray-200">
                              <button className="text-sm font-semibold text-[#2563EB] hover:text-[#7C3AED] transition-colors flex items-center gap-1">
                                View All {item.name}
                                <ChevronDown className="w-3 h-3 -rotate-90" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className={`font-medium transition-colors hover:text-[#2563EB] ${
                        scrollProgress > 0.05 ? "text-gray-700" : "text-gray-300"
                      }`}
                    >
                      {item.name}
                    </a>
                  )}
                </div>
              ))}

              <motion.button
                onClick={() => console.log("Book Demo")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                Book Demo
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-xl ${
                scrollProgress > 0.05 ? "text-[#0F172A]" : "text-white"
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-200 overflow-hidden"
            >
              <div className="p-6 space-y-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                          className="w-full flex items-center justify-between font-semibold text-[#0F172A] py-2"
                        >
                          {item.name}
                          <ChevronDown className={`w-4 h-4 transition-transform ${
                            activeDropdown === item.name ? "rotate-180" : ""
                          }`} />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="pl-4 space-y-2 mt-2 overflow-hidden"
                            >
                              {item.dropdown.map((subItem) => (
                                <a
                                  key={subItem.name}
                                  href="#"
                                  className="flex items-center gap-2 py-2 text-gray-600 hover:text-[#2563EB] transition-colors"
                                >
                                  <subItem.icon className="w-4 h-4" />
                                  <span>{subItem.name}</span>
                                </a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        className="block font-semibold text-[#0F172A] py-2 hover:text-[#2563EB] transition-colors"
                      >
                        {item.name}
                      </a>
                    )}
                  </motion.div>
                ))}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  onClick={() => console.log("Book Demo")}
                  className="w-full px-6 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  Book Demo
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}