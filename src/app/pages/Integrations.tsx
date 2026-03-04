import { motion } from "motion/react";
import { ArrowLeft, Search, Filter, Workflow, Zap, Brain, Users, Target, MessageSquare, Mail, Database, FileText, CreditCard, Table, ListChecks, Kanban, Calendar, Send, Phone, ClipboardList, Calculator, ShoppingCart, CheckSquare, Layout as LayoutIcon, ExternalLink, Clock, Tag } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

interface Integration {
  name: string;
  category: string;
  color: string;
  logo: JSX.Element;
  url: string;
  description: string;
  setupTime: string;
}

export default function Integrations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const integrations: Integration[] = [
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
      logo: <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "#FF3D57" }}><LayoutIcon className="w-6 h-6" /></div>, 
      url: "https://monday.com",
      description: "Work operating system with customizable workflows and visual project tracking.",
      setupTime: "6 min"
    },
  ];

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(integrations.map(i => i.category)))];

  // Filter integrations
  const filteredIntegrations = integrations.filter(integration => {
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         integration.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || integration.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#F1F5F9] to-white">
      {/* Header Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"></div>
        
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-[#2563EB]/20 to-[#7C3AED]/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <div className="container mx-auto px-6 relative z-10">
          {/* Back Button */}
          <Link to="/">
            <motion.button
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-gray-700 hover:text-[#2563EB] transition-colors mb-8"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </motion.button>
          </Link>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-6">
              All <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">Integrations</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12">
              Connect with {integrations.length}+ powerful tools and platforms to build your perfect automation workflow
            </p>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search integrations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-[#2563EB] focus:outline-none transition-colors"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="appearance-none pl-12 pr-10 py-4 border-2 border-gray-200 rounded-xl focus:border-[#2563EB] focus:outline-none transition-colors bg-white cursor-pointer min-w-[200px]"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results Count */}
      <div className="container mx-auto px-6 mb-8">
        <p className="text-gray-600">
          Showing <span className="font-semibold text-[#2563EB]">{filteredIntegrations.length}</span> {filteredIntegrations.length === 1 ? 'integration' : 'integrations'}
        </p>
      </div>

      {/* Integrations Grid */}
      <section className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredIntegrations.map((integration, index) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl border-2 border-gray-200 hover:border-[#2563EB] transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#2563EB]/20"
            >
              {/* Card Content */}
              <div className="p-6">
                {/* Logo and Category */}
                <div className="flex items-start justify-between mb-4">
                  <div className="relative">
                    {integration.logo}
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/0 to-[#7C3AED]/0 group-hover:from-[#2563EB]/20 group-hover:to-[#7C3AED]/20 rounded-lg blur-xl transition-all duration-500"></div>
                  </div>
                  <span className="px-3 py-1 bg-gray-100 group-hover:bg-gradient-to-r group-hover:from-[#2563EB] group-hover:to-[#7C3AED] text-gray-700 group-hover:text-white text-xs font-semibold rounded-full transition-all duration-300">
                    {integration.category}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-[#0F172A] mb-2 group-hover:text-[#2563EB] transition-colors">
                  {integration.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {integration.description}
                </p>

                {/* Setup Time */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <Clock className="w-4 h-4" />
                  <span>Setup: {integration.setupTime}</span>
                </div>

                {/* View Integration Button */}
                <a
                  href={integration.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-gray-100 group-hover:bg-gradient-to-r group-hover:from-[#2563EB] group-hover:to-[#7C3AED] text-gray-700 group-hover:text-white font-semibold rounded-lg transition-all duration-300"
                >
                  <span>Learn More</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Top Border Gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent group-hover:via-[#2563EB] transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredIntegrations.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No integrations found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </section>
    </div>
  );
}