import { motion } from "motion/react";

interface Integration {
  name: string;
  logo?: string;
  bgColor: string;
}

interface IntegrationLogosProps {
  integrations: Integration[];
  title?: string;
}

export default function IntegrationLogos({ integrations, title }: IntegrationLogosProps) {
  return (
    <div>
      {title && (
        <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
          {title}
        </h3>
      )}
      
      <div className="flex flex-wrap items-center justify-center gap-6">
        {integrations.map((integration, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            whileHover={{ scale: 1.1, y: -5 }}
            className={`${integration.bgColor} px-6 py-4 rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer`}
          >
            <span className="font-bold text-gray-700 whitespace-nowrap">
              {integration.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
