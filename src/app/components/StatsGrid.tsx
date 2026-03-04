import { motion } from "motion/react";
import AnimatedCounter from "./AnimatedCounter";
import { TrendingUp, Clock, Zap, Star } from "lucide-react";

interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
  icon?: string;
}

interface StatsGridProps {
  stats: Stat[];
}

const iconMap: { [key: string]: React.ElementType } = {
  trending: TrendingUp,
  clock: Clock,
  zap: Zap,
  star: Star,
};

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {stats.map((stat, index) => {
        const IconComponent = stat.icon ? iconMap[stat.icon] : null;
        
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative group"
          >
            {/* Animated gradient border glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#2563EB] rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 group-hover:animate-pulse"></div>
            
            {/* Main Card */}
            <div className="relative h-full p-8 bg-white rounded-2xl border border-gray-200 group-hover:border-transparent transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:shadow-[#2563EB]/20 group-hover:ring-2 group-hover:ring-[#2563EB]">
              
              {/* Top corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[#2563EB]/10 to-transparent rounded-br-2xl rounded-tl-full"></div>
              </div>

              {/* Icon (if provided) */}
              {IconComponent && (
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3, type: "spring", stiffness: 200 }}
                  className="absolute top-6 right-6 w-12 h-12 bg-gradient-to-br from-[#2563EB]/10 to-[#7C3AED]/10 rounded-xl flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <IconComponent className="w-6 h-6 text-[#2563EB]" />
                </motion.div>
              )}

              {/* Stat Value - Large and bold */}
              <div className="relative mb-4">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.2, duration: 0.5, type: "spring" }}
                  className="text-6xl lg:text-7xl font-black leading-none"
                >
                  <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent">
                    <AnimatedCounter
                      end={stat.value}
                      suffix={stat.suffix}
                      prefix={stat.prefix}
                    />
                  </span>
                </motion.div>

                {/* Underline decoration */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.4, duration: 0.6 }}
                  className="h-1 w-16 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full mt-3"
                  style={{ originX: 0 }}
                />
              </div>

              {/* Label - Medium weight */}
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.5, duration: 0.5 }}
                className="text-lg font-bold text-[#0F172A] uppercase tracking-wide mb-3 leading-tight"
              >
                {stat.label}
              </motion.h3>

              {/* Description - Regular weight */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.6, duration: 0.5 }}
                className="text-gray-600 text-sm leading-relaxed"
              >
                {stat.description}
              </motion.p>

              {/* Bottom decorative element */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent group-hover:via-[#2563EB] transition-all duration-500 rounded-b-2xl"></div>

              {/* Floating particles effect on hover */}
              <motion.div
                className="absolute top-4 left-4 w-2 h-2 bg-[#2563EB] rounded-full opacity-0 group-hover:opacity-100"
                animate={{
                  y: [0, -10, 0],
                  x: [0, 5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute bottom-8 right-8 w-1.5 h-1.5 bg-[#7C3AED] rounded-full opacity-0 group-hover:opacity-100"
                animate={{
                  y: [0, 8, 0],
                  x: [0, -5, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}