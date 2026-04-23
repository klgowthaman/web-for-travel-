import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiMapPin, FiStar } from 'react-icons/fi';
import GlassContainer from '../components/ui/GlassContainer';
import heroImg from '../assets/hero.png';

const Home = () => {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const heroY = useTransform(scrollY, [0, 1000], [0, 400]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  
  const floatingY1 = useTransform(scrollY, [0, 1000], [0, -150]);
  const floatingY2 = useTransform(scrollY, [0, 1000], [0, 200]);

  const destinations = [
    { title: "Swiss Alps", location: "Switzerland", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" },
    { title: "Santorini", location: "Greece", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80" },
    { title: "Kyoto", location: "Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80" },
    { title: "Maldives", location: "Indian Ocean", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <img 
            src={heroImg} 
            alt="Travel Hero" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 border-none bg-gradient-to-b from-black/20 via-black/10 to-white" />
        </motion.div>
        
        <div className="container relative z-10 mx-auto px-6 lg:px-12 flex flex-col items-center text-center mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="glass-strong px-6 py-2 rounded-full mb-6 inline-block"
          >
            <span className="text-white text-sm font-medium tracking-wide uppercase">Discover The Extraordinary</span>
          </motion.div>

          <motion.h1 
            className="text-white mb-6 leading-tight max-w-4xl text-glow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Travel Different <br /> <span className="font-light italic text-accent">Live Better</span>
          </motion.h1>

          <motion.p 
            className="text-white/90 text-lg md:text-xl max-w-2xl mb-10 drop-shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Curated premium travel experiences designed for those who seek the exceptional. 
            Immerse yourself in the world's most breathtaking destinations.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/packages" className="px-8 py-4 rounded-full bg-white text-slate-900 font-medium hover:bg-slate-100 transition shadow-xl transform hover:scale-105 active:scale-95 duration-300">
              Explore Packages
            </Link>
            <button className="px-8 py-4 rounded-full glass hover:glass-strong text-white font-medium transition shadow-lg flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 duration-300">
              <span>Watch Video</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full ml-1 clip-triangle" />
              </div>
            </button>
          </motion.div>
        </div>

        {/* Floating clouds/elements effect */}
        <motion.div style={{ y: floatingY1 }} className="absolute -left-20 top-1/4 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        <motion.div style={{ y: floatingY2 }} className="absolute -right-20 top-2/3 w-96 h-96 bg-accent-bg rounded-full blur-[120px] pointer-events-none" />
      </section>

      {/* 2. FEATURED DESTINATIONS */}
      <section className="py-24 relative z-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
                Trending Destinations
              </h2>
              <p className="text-slate-600 mt-2 max-w-lg">
                Explore the most sought-after locations for the upcoming season. Handpicked for ultimate luxury.
              </p>
            </div>
            <Link to="/packages" className="hidden md:flex items-center gap-2 text-slate-800 hover:text-accent transition group">
              <span>View All</span>
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, i) => (
              <motion.div 
                key={dest.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative h-[400px] glass-card overflow-hidden cursor-pointer hover:box-glow"
              >
                <img 
                  src={dest.img} 
                  alt={dest.title} 
                  className="w-full h-full object-cover transition-transform duration-100 group-hover:scale-110"
                />
                {/* Gradient overlay always present but deepens on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 group-hover:to-black/90 transition-all duration-100" />
                
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-accent/80 font-medium flex items-center gap-1 text-sm mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-100 delay-75">
                      <FiMapPin /> {dest.location}
                    </p>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{dest.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PARALLAX STORY SECTION */}
      <section className="relative py-32 mt-12 mb-12 flex items-center min-h-[70vh]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1920&q=80" 
            alt="Parallax background" 
            className="w-full h-full object-cover object-center bg-fixed transform scale-110"
          />
        </div>
        
        <div className="container relative z-20 mx-auto px-6 lg:px-12 flex justify-center">
          <GlassContainer className="max-w-3xl text-center backdrop-blur-2xl bg-white/70 border-slate-200/50 p-10 lg:p-16 hover:box-glow shadow-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-5xl font-serif font-bold text-slate-900 mb-6 uppercase tracking-tight leading-tight"
            >
              Stop scrolling, start living. Unlock your next <span className="text-accent italic uppercase">main character</span> era.
            </motion.h2>
          </GlassContainer>
        </div>
      </section>

      {/* 4. POPULAR PACKAGES PREVIEW (Glassmorphism Cards) */}
      <section className="py-24 relative z-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4"
            >
              Curated Escapes
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-700 max-w-xl mx-auto"
            >
              Exclusive packages perfectly balanced between adventure and supreme relaxation.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="glass-card rounded-3xl overflow-hidden hover:box-glow transition-all duration-100 border border-white/5"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={`https://images.unsplash.com/photo-${['1501785888041-af3ef285b470','1507525428034-b723cf961d3e','1528164344705-4754268799bc'][i]}?auto=format&fit=crop&w=800&q=80`} 
                    alt="Package" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 glass-strong px-3 py-1 rounded-full flex items-center gap-1 text-sm font-medium">
                    <FiStar className="text-yellow-400" /> 4.9
                  </div>
                </div>
                
                <div className="p-6 md:p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-accent text-sm font-medium mb-1 uppercase tracking-wider">
                        {['7 Days', '10 Days', '5 Days'][i]}
                      </p>
                      <h3 className="text-2xl font-bold text-slate-900">
                        {['Alpine Retreat', 'Tropical Paradise', 'Cultural Immersion'][i]}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="text-slate-700 text-sm mb-6 line-clamp-2">
                    Experience the finest accommodations, private tours, and exclusive access to hidden gems.
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                    <div>
                      <p className="text-slate-500 text-xs">Starting from</p>
                      <p className="text-slate-900 font-bold text-xl">${[4500, 6200, 3100][i]}</p>
                    </div>
                    <Link to="/packages/1" className="bg-slate-100 hover:bg-slate-200 text-slate-900 px-5 py-2 rounded-full text-sm font-medium transition backdrop-blur-md">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/packages" className="inline-flex mx-auto items-center gap-2 group text-slate-700 hover:text-slate-900 transition">
              <span className="border-b border-transparent group-hover:border-slate-900 transition-colors pb-1">See All 15+ Packages</span>
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
