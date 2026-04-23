import { motion } from 'framer-motion';

export const GlassContainer = ({ children, className = '', ...props }) => {
  return (
    <motion.div
      className={`glass-strong rounded-2xl p-6 relative overflow-hidden transition-all duration-100 ${className}`}
      transition={{ duration: 0.1 }}
      {...props}
    >
      {/* Optional subtle glow overlay inside */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-2xl"></div>
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassContainer;
