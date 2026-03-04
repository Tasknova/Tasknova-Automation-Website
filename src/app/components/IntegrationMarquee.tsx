import { motion, useAnimation, AnimatePresence } from "motion/react";
import { ExternalLink, Sparkles, Play, Pause, Search, Filter, X, Info, Link as LinkIcon, Check } from "lucide-react";
import { useState, useEffect } from "react";

interface Integration {
  name: string;
  category: string;
  color: string;
  logo: JSX.Element;
  url: string;
  description?: string;
  features?: string[];
  setupTime?: string;
}

interface IntegrationMarqueeProps {
  integrations: Integration[];
}

export default function IntegrationMarquee({ integrations }: IntegrationMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  // Triple the integrations for super smooth seamless loop
  const duplicatedIntegrations = [...integrations, ...integrations, ...integrations];
  
  // Split integrations into two balanced rows
  const row1Integrations = duplicatedIntegrations.filter((_, index) => index % 2 === 0);
  const row2Integrations = duplicatedIntegrations.filter((_, index) => index % 2 === 1);

  // Handle copy URL
  const handleCopyUrl = async (url: string, name: string) => {
    try {
      // Try using the Clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        setCopiedUrl(name);
        setTimeout(() => setCopiedUrl(null), 2000);
      } else {
        // Fallback: Create a temporary textarea element
        const textarea = document.createElement('textarea');
        textarea.value = url;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          setCopiedUrl(name);
          setTimeout(() => setCopiedUrl(null), 2000);
        } catch (err) {
          console.log('Copy fallback failed');
        } finally {
          document.body.removeChild(textarea);
        }
      }
    } catch (err) {
      // Silently fail - clipboard API is blocked
      console.log('Clipboard API not available');
    }
  };

  return (
    <div className="relative">
      {/* Pause Button - Minimal and elegant */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setIsPaused(!isPaused)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute -top-16 right-0 z-20 flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-lg rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all group"
      >
        {isPaused ? (
          <>
            <Play className="w-4 h-4 text-[#2563EB]" />
            <span className="text-sm font-medium text-gray-700">Play</span>
          </>
        ) : (
          <>
            <Pause className="w-4 h-4 text-[#2563EB]" />
            <span className="text-sm font-medium text-gray-700">Pause</span>
          </>
        )}
      </motion.button>

      {/* Marquee Container */}
      <div className="relative overflow-hidden py-12">
        {/* Background grid pattern for depth */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px] opacity-30"></div>
        
        {/* Animated gradient background orbs */}
        <motion.div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#2563EB]/10 to-[#7C3AED]/10 rounded-full blur-3xl"
          animate={{
            scale: isPaused ? 1 : [1, 1.2, 1],
            x: isPaused ? 0 : [0, 50, 0],
            y: isPaused ? 0 : [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-[#7C3AED]/10 to-[#2563EB]/10 rounded-full blur-3xl"
          animate={{
            scale: isPaused ? 1 : [1.2, 1, 1.2],
            x: isPaused ? 0 : [0, -50, 0],
            y: isPaused ? 0 : [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Premium gradient fade overlays - wider and more detailed */}
        <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none"></div>

        <div className="relative z-10">
          {/* Row 1 - Scrolling Right to Left */}
          <motion.div
            className="flex gap-8 mb-8"
            animate={isPaused ? {} : {
              x: [0, -2000],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 50,
                ease: "linear",
              },
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {row1Integrations.map((integration, index) => (
              <IntegrationCard
                key={`row1-${index}`}
                integration={integration}
                index={index}
                onCopyUrl={handleCopyUrl}
                isCopied={copiedUrl === integration.name}
                onHover={setHoveredCard}
                isHovered={hoveredCard === integration.name}
                tooltipPosition="bottom"
              />
            ))}
          </motion.div>

          {/* Row 2 - Scrolling Left to Right */}
          <motion.div
            className="flex gap-8"
            animate={isPaused ? {} : {
              x: [-2000, 0],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 50,
                ease: "linear",
              },
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {row2Integrations.map((integration, index) => (
              <IntegrationCard
                key={`row2-${index}`}
                integration={integration}
                index={index}
                onCopyUrl={handleCopyUrl}
                isCopied={copiedUrl === integration.name}
                onHover={setHoveredCard}
                isHovered={hoveredCard === integration.name}
                tooltipPosition="top"
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom decorative gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#2563EB]/20 to-transparent"></div>
      </div>

      {/* Copy Success Toast */}
      <AnimatePresence>
        {copiedUrl && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-4 bg-green-500 text-white rounded-xl shadow-2xl"
          >
            <Check className="w-5 h-5" />
            <span className="font-medium">Copied {copiedUrl} URL!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface IntegrationCardProps {
  integration: Integration;
  index: number;
  onCopyUrl: (url: string, name: string) => void;
  isCopied: boolean;
  onHover: (name: string | null) => void;
  isHovered: boolean;
  tooltipPosition: "top" | "bottom";
}

function IntegrationCard({ integration, index, onCopyUrl, isCopied, onHover, isHovered, tooltipPosition }: IntegrationCardProps) {
  const [clickEffect, setClickEffect] = useState(false);

  const handleClick = () => {
    setClickEffect(true);
    setTimeout(() => setClickEffect(false), 300);
  };

  return (
    <div className="relative">
      {/* Main Card */}
      <motion.div
        className="relative group cursor-pointer flex-shrink-0"
        whileHover={{ 
          scale: 1.08, 
          y: -8,
          rotateY: 5,
        }}
        whileTap={{ scale: 0.98 }}
        style={{ transformStyle: "preserve-3d" }}
        animate={clickEffect ? {
          scale: [1, 0.95, 1.05, 1],
        } : {}}
        transition={{ duration: 0.3 }}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/0 to-[#7C3AED]/0 group-hover:from-[#2563EB]/20 group-hover:to-[#7C3AED]/20 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100"></div>
        
        {/* Main card container */}
        <div className="relative w-52 h-52 p-6 bg-white/90 backdrop-blur-sm rounded-2xl border-2 border-gray-200/80 group-hover:border-[#2563EB] group-hover:shadow-2xl group-hover:shadow-[#2563EB]/20 transition-all duration-500 flex flex-col items-center justify-center overflow-hidden">
          
          {/* Animated background gradient on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/0 via-[#7C3AED]/0 to-[#2563EB]/0 group-hover:from-[#2563EB]/5 group-hover:via-[#7C3AED]/5 group-hover:to-[#2563EB]/5 transition-all duration-500"></div>
          
          {/* Animated shine effect */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
            initial={{ x: "-100%", y: "-100%" }}
            whileHover={{
              x: "100%",
              y: "100%",
              transition: { duration: 0.6 }
            }}
            style={{
              background: "linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent)",
            }}
          />
          
          {/* Click ripple effect */}
          {clickEffect && (
            <motion.div
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 2, opacity: 0 }}
              className="absolute inset-0 bg-[#2563EB]/20 rounded-2xl"
            />
          )}
          
          {/* Top decorative element */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent group-hover:via-[#2563EB] transition-all duration-500"></div>
          
          {/* Logo container with animated background */}
          <motion.div 
            className="relative w-20 h-20 mb-4 flex items-center justify-center rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 group-hover:from-[#2563EB]/10 group-hover:to-[#7C3AED]/10 transition-all duration-500"
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.5 }}
          >
            {/* Sparkle effect on hover */}
            <motion.div
              className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Sparkles className="w-4 h-4 text-[#2563EB]" />
            </motion.div>
            
            <div className="w-16 h-16 flex items-center justify-center">
              {integration.logo}
            </div>

            {/* Pulse ring animation */}
            <motion.div
              className="absolute inset-0 border-2 border-[#2563EB] rounded-xl opacity-0 group-hover:opacity-100"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.div>
          
          {/* Name with better typography */}
          <h3 className="relative text-base font-bold text-[#0F172A] text-center mb-1 tracking-tight group-hover:text-[#2563EB] transition-colors duration-300">
            {integration.name}
          </h3>
          
          {/* Category label - always visible but subtle */}
          <div className="relative">
            <span className="text-xs font-medium text-gray-500 group-hover:text-[#2563EB] transition-colors duration-300">
              {integration.category}
            </span>
          </div>
          
          {/* Status indicator - shows integration is active */}
          <motion.div 
            className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
          >
            <div className="flex items-center gap-1.5 px-2 py-1 bg-green-50 rounded-full border border-green-200">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-green-500"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
              <span className="text-[10px] font-semibold text-green-700 uppercase tracking-wide">Live</span>
            </div>
          </motion.div>
          
          {/* Category Badge - Enhanced design */}
          <motion.div 
            className="absolute -top-3 -right-3 opacity-0 group-hover:opacity-100 transition-all duration-300"
            initial={{ scale: 0, rotate: -10 }}
            whileHover={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <div className="relative">
              {/* Badge glow */}
              <div className="absolute inset-0 bg-[#2563EB] blur-md opacity-50 rounded-full"></div>
              
              {/* Badge content */}
              <span className="relative block px-3 py-1.5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs font-bold rounded-full shadow-xl whitespace-nowrap border-2 border-white">
                {integration.category}
              </span>
            </div>
          </motion.div>

          {/* Bottom corner accent */}
          <div className="absolute bottom-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-[#2563EB]/10 to-transparent rounded-tl-full"></div>
          </div>

          {/* Interaction indicator */}
          <motion.div
            className="absolute top-2 left-2 opacity-0 group-hover:opacity-100"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]"></div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}