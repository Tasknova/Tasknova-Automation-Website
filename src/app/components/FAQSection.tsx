import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQ[] = [
    {
      category: "Getting Started",
      question: "How long does it take to implement TaskNova's AI automation?",
      answer: "Most clients are fully operational within 30 days. Our process includes: Week 1 - Workflow analysis, Week 2 - Engine design, Week 3-4 - Build & deploy, Week 5+ - Launch & scale. Simple automation engines can go live in as little as 7 days, while complex multi-engine systems may take 45-60 days depending on scope."
    },
    {
      category: "Getting Started",
      question: "Do I need technical skills or coding knowledge?",
      answer: "Absolutely not. TaskNova is a done-for-you service. Our team of automation experts handles everything from strategy to implementation to ongoing optimization. You just provide the business requirements, and we build, test, and deploy the entire system for you. No code, no hassle."
    },
    {
      category: "Pricing",
      question: "How much does TaskNova cost?",
      answer: "Our pricing is customized based on your specific needs, team size, and complexity. Most clients invest between $3,000-$15,000 for the initial build, followed by $500-$3,000/month for ongoing management and optimization. We guarantee a minimum 5x ROI within 90 days, or we work for free until you achieve it."
    },
    {
      category: "Pricing",
      question: "Is there a minimum contract commitment?",
      answer: "We offer month-to-month agreements with no long-term lock-in. You can cancel anytime with 30 days notice. That said, 95% of our clients stay with us for 2+ years because the results speak for themselves. We earn your business every single month."
    },
    {
      category: "Integration",
      question: "Will TaskNova work with my existing tools and software?",
      answer: "Yes! We integrate with 100+ platforms including Salesforce, HubSpot, Stripe, Slack, Gmail, Shopify, QuickBooks, and more. If you use a tool with an API or webhook, we can connect it. For proprietary systems, we can build custom integrations using our enterprise connector framework."
    },
    {
      category: "Integration",
      question: "What if I don't use popular tools like Salesforce or HubSpot?",
      answer: "No problem. We specialize in custom integrations and can connect virtually any system—whether it's a niche industry platform, legacy software, or a custom-built solution. Our team has experience with hundreds of platforms across every vertical."
    },
    {
      category: "Security",
      question: "How secure is my data with TaskNova?",
      answer: "Security is our top priority. We're SOC 2 Type II certified, GDPR compliant, and use enterprise-grade encryption (AES-256) for all data. Your credentials are stored securely using OAuth 2.0, and we never have direct access to sensitive customer data. All integrations run through secure, audited connections."
    },
    {
      category: "Security",
      question: "Do you store our customer data?",
      answer: "We only store metadata needed for automation workflows (like timestamps, IDs, and workflow states). Sensitive customer data stays in your systems. We act as a secure bridge between your tools, processing data in real-time without persistent storage. You maintain 100% data ownership."
    },
    {
      category: "Support",
      question: "What kind of support do you provide?",
      answer: "Every client gets a dedicated Customer Success Manager, priority email support (response time <4 hours), and access to our automation experts. Enterprise clients get 24/7 phone support, quarterly strategy reviews, and a dedicated Slack channel. We also provide comprehensive training, documentation, and a client community."
    },
    {
      category: "Support",
      question: "What happens if something breaks or stops working?",
      answer: "We monitor all workflows 24/7 with real-time alerts. If something breaks, we typically detect and fix it before you even notice. Our SLA guarantees 99.9% uptime, and critical issues are resolved within 2 hours. We also provide automatic rollback capabilities and version control for all workflows."
    },
    {
      category: "Results",
      question: "What kind of results can I expect?",
      answer: "Based on 500+ client implementations: Digital Scrum Master saves 15+ hours/week in sprint tracking, CRM Coordinator achieves 98% data accuracy with zero manual logging, Pro Implementation Manager reduces onboarding time by 60%. Average 5-10x ROI within 90 days. Results vary by use case, but we guarantee measurable impact or you don't pay."
    },
    {
      category: "Results",
      question: "How do you measure ROI and success?",
      answer: "We track everything: time saved, leads generated, revenue impacted, error reduction, and process efficiency. You'll get a real-time dashboard showing all metrics, and we conduct monthly reviews to optimize performance. We're obsessed with data and continuous improvement."
    },
    {
      category: "Customization",
      question: "Can you build custom workflows specific to my business?",
      answer: "Absolutely. While we have proven templates for common use cases, every implementation is customized to your unique processes, tools, and goals. We don't do cookie-cutter solutions. Your business is unique, and your automation should be too."
    },
    {
      category: "Customization",
      question: "Can I make changes to workflows after they're built?",
      answer: "Yes! You can request changes anytime through your dedicated Customer Success Manager. Minor tweaks are included in your monthly plan. Major redesigns are scoped separately. We also offer training so your team can make simple updates independently if desired."
    },
    {
      category: "Scaling",
      question: "What happens as my business grows and scales?",
      answer: "Your automation grows with you. Our systems are built to handle 10x growth without breaking. As you add team members, locations, or products, we scale your workflows accordingly. Many clients start with one department and expand company-wide within 6-12 months."
    }
  ];

  const categories = Array.from(new Set(faqs.map(faq => faq.category)));

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#2563EB]/10 to-[#7C3AED]/10 rounded-full mb-4 border border-[#2563EB]/20">
          <HelpCircle className="w-4 h-4 text-[#2563EB]" />
          <span className="text-sm font-semibold text-[#2563EB]">Got Questions?</span>
        </div>
        <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-lg text-gray-600">
          Everything you need to know about TaskNova AI automation
        </p>
      </motion.div>

      {/* FAQ List */}
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl border-2 border-gray-200 hover:border-[#2563EB] transition-all duration-300 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1 pr-4">
                <span className="text-xs font-semibold text-[#2563EB] uppercase tracking-wide mb-1 block">
                  {faq.category}
                </span>
                <span className="text-lg font-semibold text-[#0F172A]">
                  {faq.question}
                </span>
              </div>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0"
              >
                <ChevronDown className="w-6 h-6 text-[#2563EB]" />
              </motion.div>
            </button>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 pt-2">
                    <div className="bg-gradient-to-r from-[#2563EB]/5 to-[#7C3AED]/5 rounded-xl p-5 border-l-4 border-[#2563EB]">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 text-center p-8 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-2xl text-white"
      >
        <h3 className="text-2xl font-bold mb-3">Still have questions?</h3>
        <p className="text-lg opacity-90 mb-6">
          Our automation experts are here to help. Book a free consultation.
        </p>
        <button className="px-8 py-4 bg-white text-[#2563EB] font-semibold rounded-xl hover:shadow-2xl transition-all">
          Schedule a Call
        </button>
      </motion.div>
    </div>
  );
}