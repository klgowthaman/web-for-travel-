import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import GlassContainer from '../components/ui/GlassContainer';

const PlaceDetails = () => {
  const { id } = useParams();

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="relative h-screen flex justify-center items-center sticky top-0 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1920&q=80" 
            alt="Kyoto" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-7xl lg:text-9xl font-bold text-white tracking-tighter"
          >
            Kyoto
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-2xl text-white font-light tracking-wide mt-4"
          >
            JAPAN
          </motion.p>
        </div>
      </section>

      <section className="relative z-20 py-32 bg-white border-t border-slate-100 rounded-t-[3rem] -mt-10">
        <div className="container mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">The Heart of Tradition</h2>
              <p className="text-slate-700 text-lg leading-relaxed mb-6">
                Step into a world where ancient traditions seamlessly blend with modern elegance. Kyoto, the former imperial capital, boasts hundreds of serene temples, immaculate Zen gardens, and vivid shrines tucked into bamboo groves.
              </p>
              <p className="text-slate-700 text-lg leading-relaxed">
                Experience the profound beauty of tea ceremonies and witness geishas elegantly moving through the historic Gion district at twilight.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden h-[500px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80" 
                alt="Kyoto Streets" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <div className="mb-24">
            <h3 className="text-3xl font-bold text-slate-900 mb-10 text-center">Top Attractions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['Fushimi Inari Shrine', 'Arashiyama Bamboo Grove', 'Kinkaku-ji (Golden Pavilion)'].map((place, i) => (
                <GlassContainer key={place} className="flex flex-col text-center items-center group cursor-pointer border-slate-100 bg-slate-50 hover:box-glow transition-all duration-100">
                  <div className="w-full h-48 rounded-xl overflow-hidden mb-6">
                    <img src={`https://images.unsplash.com/photo-${['1503899036067-e546112ed244', '1526613303681-36ba93e9ad59', '1493976040374-85c8e12f0c0e'][i]}?auto=format&fit=crop&w=500&q=80`} alt={place} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{place}</h4>
                  <p className="text-slate-700 text-sm leading-relaxed">Simply breathtaking scenery and deep historical significance.</p>
                </GlassContainer>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default PlaceDetails;
