import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  delay?: number;
  link?: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  gradient,
  delay = 0,
  link,
}: FeatureCardProps) {
  const CardContent = (
    <>
      {/* Glow effect on hover */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500`}></div>
      
      {/* Card */}
      <div className="relative h-full p-8 bg-white rounded-2xl border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300">
        {/* Icon */}
        <div className={`inline-flex w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
          <Icon className="w-7 h-7 text-white" />
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>

        {/* Hover arrow */}
        <div className="mt-6 flex items-center text-[#2563EB] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          Learn more
          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </>
  );

  if (link) {
    return (
      <Link to={link} className="block">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay, duration: 0.5 }}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
          className="group relative cursor-pointer"
        >
          {CardContent}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative"
    >
      {CardContent}
    </motion.div>
  );
}