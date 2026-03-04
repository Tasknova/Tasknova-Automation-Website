import { useState } from "react";
import { motion } from "motion/react";
import { X, Check } from "lucide-react";

interface ComparisonSliderProps {
  before: {
    title: string;
    items: string[];
  };
  after: {
    title: string;
    items: string[];
  };
}

export default function ComparisonSlider({ before, after }: ComparisonSliderProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Before */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
          isHovered ? "border-red-300 bg-red-50/50" : "border-gray-200 bg-white"
        }`}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
            <X className="w-6 h-6 text-red-600" />
          </div>
          <h3 className="text-2xl font-bold text-[#0F172A]">{before.title}</h3>
        </div>
        <ul className="space-y-3">
          {before.items.map((item, index) => (
            <li key={index} className="flex items-start gap-3 text-gray-600">
              <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* After */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="p-8 rounded-2xl border-2 border-[#2563EB] bg-gradient-to-br from-blue-50 to-purple-50 relative overflow-hidden"
      >
        {/* Shine effect */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-white/40 to-transparent rounded-full blur-3xl"></div>
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Check className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#0F172A]">{after.title}</h3>
          </div>
          <ul className="space-y-3">
            {after.items.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-700">
                <Check className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
