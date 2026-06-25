import { motion } from 'motion/react';

export default function Mascot({ className = "", size = 120 }: { className?: string, size?: number }) {
  // We'll create a cute, expressive owl using SVG and Framer Motion
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      
      {/* Levitating Mascot */}
      <motion.div 
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]"
      >
        <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          
          {/* Wings */}
          <motion.g 
            animate={{ rotate: [-5, 5, -5], transformOrigin: '80px 100px' }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
          >
            <path d="M40 90 C 10 110, 20 160, 60 150 C 50 130, 60 110, 40 90 Z" fill="#3B82F6" />
          </motion.g>
          <motion.g 
            animate={{ rotate: [5, -5, 5], transformOrigin: '120px 100px' }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
          >
            <path d="M160 90 C 190 110, 180 160, 140 150 C 150 130, 140 110, 160 90 Z" fill="#3B82F6" />
          </motion.g>

          {/* Body */}
          <rect x="50" y="60" width="100" height="90" rx="45" fill="#60A5FA" />
          <rect x="60" y="90" width="80" height="50" rx="25" fill="#BFDBFE" />

          {/* Ears/Tufts */}
          <path d="M50 70 Q 40 30 70 50 Z" fill="#3B82F6" />
          <path d="M150 70 Q 160 30 130 50 Z" fill="#3B82F6" />

          {/* Eyes Base */}
          <circle cx="80" cy="85" r="22" fill="#FFFFFF" />
          <circle cx="120" cy="85" r="22" fill="#FFFFFF" />

          {/* Pupils */}
          <motion.g 
            animate={{ x: [-2, 2, -2], y: [0, -2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle cx="80" cy="85" r="10" fill="#1E3A8A" />
            <circle cx="120" cy="85" r="10" fill="#1E3A8A" />
            {/* Eye Gleam */}
            <circle cx="76" cy="81" r="3" fill="#FFFFFF" />
            <circle cx="116" cy="81" r="3" fill="#FFFFFF" />
          </motion.g>

          {/* Eyelids (Blinking) */}
          <motion.path 
            d="M 58 85 Q 80 85 102 85" 
            stroke="#60A5FA" strokeWidth="0" 
            animate={{ strokeWidth: [0, 44, 0], y: [0, 0, 0] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.05, 0.1] }}
          />
          <motion.path 
            d="M 98 85 Q 120 85 142 85" 
            stroke="#60A5FA" strokeWidth="0" 
            animate={{ strokeWidth: [0, 44, 0], y: [0, 0, 0] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.05, 0.1] }}
          />

          {/* Beak */}
          <path d="M95 95 L 105 95 L 100 110 Z" fill="#F59E0B" />

          {/* Antenna */}
          <path d="M100 60 L 100 30" stroke="#93C5FD" strokeWidth="4" strokeLinecap="round" />
          <motion.circle 
            animate={{ fill: ["#FBBF24", "#F59E0B", "#FBBF24"] }}
            transition={{ duration: 2, repeat: Infinity }}
            cx="100" cy="25" r="6" fill="#FBBF24" 
          />
          
          {/* Feet */}
          <path d="M 70 145 Q 75 160 85 150" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M 130 145 Q 125 160 115 150" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" fill="none" />

        </svg>
      </motion.div>
    </div>
  );
}
