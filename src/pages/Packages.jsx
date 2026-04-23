import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiClock, FiMapPin, FiStar, FiFilter } from 'react-icons/fi';
import GlassContainer from '../components/ui/GlassContainer';

const Packages = () => {
  const categories = [
    "All", "Luxury", "Adventure", "Honeymoon", "Family", "Weekend", "International"
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const packagesData = [
    { id: 1, title: "Santorini Oia Suites", destination: "Greece", duration: "7 Days", price: "$4,500", rating: 4.9, img: "https://images.unsplash.com/photo-1533105079780-92b9be482077", category: "Luxury" },
    { id: 2, title: "Swiss Alps Explorer", destination: "Switzerland", duration: "10 Days", price: "$6,200", rating: 5.0, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb", category: "Adventure" },
    { id: 3, title: "Maldives Watervilla", destination: "Maldives", duration: "6 Days", price: "$5,100", rating: 4.8, img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8", category: "Honeymoon" },
    { id: 4, title: "Kyoto Sakura Tour", destination: "Japan", duration: "8 Days", price: "$3,800", rating: 4.7, img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e", category: "International" },
    { id: 5, title: "Bali Family Villa", destination: "Indonesia", duration: "10 Days", price: "$4,000", rating: 4.6, img: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f", category: "Family" },
    { id: 6, title: " Amalfi Coast Weekend", destination: "Italy", duration: "3 Days", price: "$1,500", rating: 4.9, img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1", category: "Weekend" }
  ].map(p => ({ ...p, img: p.img + '?auto=format&fit=crop&w=800&q=80' }));

  const filteredPackages = activeCategory === "All" 
    ? packagesData 
    : packagesData.filter(p => p.category === activeCategory);

  return (
    <div className="w-full min-h-screen bg-white pt-28 pb-24 relative overflow-hidden text-slate-900">
      {/* Background Elements */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-4"
          >
            Explore <span className="font-light italic text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-600">Journeys</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-700 text-lg max-w-2xl mx-auto"
          >
            Discover our handpicked collection of luxurious packages tailored for the most discerning travelers.
          </motion.p>
        </div>

        {/* Categories (Pills) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-accent text-white shadow-[0_0_15px_rgba(170,59,255,0.4)]' 
                  : 'glass-strong text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Package Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
          <AnimatePresence>
            {filteredPackages.map((pkg) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={pkg.id}
                className="group relative h-[480px] rounded-3xl overflow-hidden glass-card border border-white/10 hover:border-accent/50 hover:box-glow transition-all duration-100"
              >
                {/* Background Image that zooms on hover */}
                <div className="absolute inset-0">
                  <img 
                    src={pkg.img} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover transition-transform duration-100 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-opacity duration-100 group-hover:opacity-90" />
                </div>
                
                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full">
                  <div className="mt-auto transform translate-y-16 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                    <div className="flex justify-between items-start mb-2">
                      <div className="glass px-3 py-1 rounded-full flex items-center gap-1 text-xs font-medium backdrop-blur-md">
                        <FiMapPin className="text-accent" /> {pkg.destination}
                      </div>
                      <div className="glass px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium backdrop-blur-md text-yellow-400">
                        <FiStar /> {pkg.rating}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-glow transition duration-100">{pkg.title}</h3>
                    
                    <div className="flex items-center gap-4 text-sm text-slate-300 mb-6">
                      <span className="flex flex-row items-center gap-1.5"><FiClock className="text-accent" /> {pkg.duration}</span>
                      <span className="flex flex-row items-center gap-1.5 border-l border-white/20 pl-4">{pkg.category}</span>
                    </div>

                    {/* Bottom Action Area (Fades in) */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-100 delay-75 flex items-center justify-between border-t border-white/10 pt-4">
                      <div>
                        <p className="text-slate-400 text-xs">Starting Price</p>
                        <p className="text-xl font-bold text-white">{pkg.price}</p>
                      </div>
                      <Link to={`/packages/${pkg.id}`} className="px-5 py-2.5 rounded-full bg-white text-slate-900 text-sm font-medium hover:bg-slate-200 transition shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        Explore Details
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
};

export default Packages;
