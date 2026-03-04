import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
  duration: string;
}

interface ProcessTimelineProps {
  steps: Step[];
}

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="relative">
      {/* Connection line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#2563EB] via-[#7C3AED] to-[#2563EB] opacity-20 hidden md:block"></div>

      <div className="space-y-12">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative flex items-start gap-6"
          >
            {/* Icon */}
            <div className="relative z-10 flex-shrink-0">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30">
                <step.icon className="w-8 h-8 text-white" />
              </div>
              {/* Step number */}
              <div className="absolute -top-2 -right-2 w-7 h-7 bg-white border-2 border-[#2563EB] rounded-full flex items-center justify-center text-xs font-bold text-[#2563EB]">
                {index + 1}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 pt-2">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-bold text-[#0F172A]">{step.title}</h3>
                <span className="text-sm font-medium text-[#7C3AED] bg-purple-50 px-3 py-1 rounded-full">
                  {step.duration}
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
