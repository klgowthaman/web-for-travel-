import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import GlassContainer from '../components/ui/GlassContainer';

const Counter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span className="font-mono">{count}</span>;
};

const About = () => {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1000], [0, 200]);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: yBg }}
        >
          <img 
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80" 
            alt="About Hero" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
        
        <div className="relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl lg:text-7xl font-bold text-white mb-4"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-slate-200 text-lg md:text-xl max-w-2xl mx-auto px-6"
          >
            Redefining luxury travel with unparalleled experiences across the globe.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 relative">
        <div className="absolute top-40 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
              The Art of Travel
            </h2>
            <div className="space-y-6 text-slate-700 text-lg leading-relaxed">
              <p>
                Founded on pure passion for the uncharted and the beautiful, LuminaTravel was created to bridge the gap between ordinary vacations and transformational journeys.
              </p>
              <p>
                We believe travel is an art form. Every itinerary is meticulously crafted, focusing not just on destinations, but on the visceral feelings of awe, comfort, and discovery. We partner with exclusive properties and local luminaries to ensure your experience transcends typical tourism.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <img 
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" 
              alt="Experience 1" 
              className="rounded-2xl w-full h-64 object-cover transform translate-y-8"
            />
            <img 
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80" 
              alt="Experience 2" 
              className="rounded-2xl w-full h-64 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats / Counters */}
      <section className="py-24 bg-slate-50 border-y border-slate-100 relative z-10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Years of Experience", count: 12, suffix: "+" },
              { label: "Curated Destinations", count: 150, suffix: "" },
              { label: "Satisfied Travelers", count: 8500, suffix: "+" },
              { label: "Luxury Partners", count: 200, suffix: "" }
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-6xl font-light text-accent mb-2">
                  <Counter end={stat.count} />{stat.suffix}
                </div>
                <p className="text-slate-700 font-medium tracking-wide uppercase text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Glass Panel */}
      <section className="py-32 relative">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1491904761614-4fa0f269a8b1?auto=format&fit=crop&w=1920&q=80" 
            alt="Mission bg" 
            className="w-full h-full object-cover object-center grayscale opacity-20"
          />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 lg:px-12 flex justify-center">
          <GlassContainer className="max-w-4xl text-center p-12 lg:p-20 border border-slate-200 backdrop-blur-xl bg-white/40 hover:box-glow transition-all duration-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 tracking-wide">Our Mission</h2>
            <p className="text-xl text-slate-700 font-light leading-relaxed">
              To ignite the spirit of wanderlust through flawlessly executed, sustainable, and intimately personalized voyages that leave our travelers inspired and the world respected.
            </p>
          </GlassContainer>
        </div>
      </section>

    </div>
  );
};

export default About;
