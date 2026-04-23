import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { FiClock, FiMapPin, FiStar, FiCheck, FiChevronRight } from 'react-icons/fi';
import GlassContainer from '../components/ui/GlassContainer';

const timeline = [
  { day: 1, title: "Arrival & Welcome", desc: "VIP airport transfer to your luxury resort. Evening sunset cruise with dinner." },
  { day: 2, title: "Cultural Immersion", desc: "Private guided tour of historical landmarks followed by a masterclass with a local artisan." },
  { day: 3, title: "Nature & Leisure", desc: "Helicopter tour over the scenic landscapes, then relax at the private beach club." },
  { day: 4, title: "Departure", desc: "Farewell breakfast and private transfer back to the airport." },
];

const PackageDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="w-full relative bg-white text-slate-900">
      {/* 1. Hero Banner */}
      <section className="relative h-[70vh] flex items-end">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80" 
            alt="Destination" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 lg:px-12 pb-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="glass px-3 py-1 rounded-full text-xs font-medium text-white flex gap-1 items-center">
                <FiMapPin className="text-accent" /> Switzerland
              </span>
              <span className="glass px-3 py-1 rounded-full text-xs font-medium text-yellow-400 flex gap-1 items-center">
                <FiStar /> 5.0 Rating
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6">
              Swiss Alps Explorer
            </h1>
            
            <div className="flex flex-wrap gap-6 text-slate-600">
              <span className="flex items-center gap-2"><FiClock className="text-accent"/> 10 Days</span>
              <span className="flex items-center gap-2 font-medium"><strong className="text-slate-900 text-2xl font-bold">$6,200</strong> / person</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Sticky Glass Navigation */}
      <div className="sticky top-20 z-40 w-full transition-all duration-300 border-y border-slate-100 bg-white/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center h-16">
          <div className="flex gap-8 overflow-x-auto hide-scrollbar">
            {['Overview', 'Itinerary', 'Gallery'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap transition-colors duration-300 font-medium ${activeTab === tab ? 'text-accent border-b-2 border-accent' : 'text-slate-400 hover:text-slate-900'}`}
                style={{ lineHeight: '62px' }}
              >
                {tab}
              </button>
            ))}
          </div>
          <button className="hidden md:inline-flex px-6 py-2 rounded-full bg-accent hover:bg-purple-600 text-white text-sm font-medium transition shadow-[0_0_15px_rgba(170,59,255,0.4)]">
            Book Now
          </button>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-16">
          
          <AnimatePresence mode="wait">
            {activeTab === 'Overview' && (
              <motion.div 
                key="Overview" 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -20 }}
                className="space-y-12"
              >
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Experience the Pinnacle of Luxury</h2>
                  <p className="text-slate-700 leading-relaxed text-lg mb-6">
                    Journey through the majestic Swiss Alps in unparalleled style. This curated experience offers private helicopter transfers, Michelin-starred dining, and stays at the most exclusive alpine chalets. Perfect for thrill-seekers who refuse to compromise on supreme comfort.
                  </p>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    Immerse yourself in endless panoramic views and bespoke winter adventures crafted explicitly for you.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <GlassContainer className="bg-slate-50 border-slate-100 p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Inclusions</h3>
                    <ul className="space-y-3">
                      {['Luxury 5-star Accommodation', 'All Private Transfers', 'Daily Gourmet Breakfast', 'Guided Excursions', 'Helicopter Tour'].map(inc => (
                        <li key={inc} className="flex items-center gap-3 text-slate-700">
                          <FiCheck className="text-green-500 shrink-0" /> {inc}
                        </li>
                      ))}
                    </ul>
                  </GlassContainer>
                  
                  <GlassContainer className="bg-slate-50 border-slate-100 p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Exclusions</h3>
                    <ul className="space-y-3">
                      {['International Flights', 'Travel Insurance', 'Personal Expenses', 'Spa Treatments'].map(exc => (
                        <li key={exc} className="flex items-center gap-3 text-slate-400">
                          <div className="w-4 h-4 shrink-0 rounded-full border border-slate-300 flex items-center justify-center text-[10px]">&times;</div> {exc}
                        </li>
                      ))}
                    </ul>
                  </GlassContainer>
                </div>
              </motion.div>
            )}

            {activeTab === 'Itinerary' && (
              <motion.div 
                key="Itinerary" 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -20 }}
              >
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Day by Day Experience</h2>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:ml-[31px] md:before:-translate-x-px before:w-0.5 before:h-full before:bg-slate-100">
                  {timeline.map((item, i) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      key={item.day} 
                      className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-accent text-white font-bold text-xs shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ml-0 md:ml-0 z-10">
                        {item.day}
                      </div>
                      
                      <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] p-6 rounded-2xl bg-white border border-slate-100 transition duration-300 hover:border-accent md:ml-0 ml-6 shadow-sm">
                        <h3 className="font-bold text-slate-900 text-lg mb-1">{item.title}</h3>
                        <p className="text-slate-700 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Gallery' && (
              <motion.div 
                key="Gallery" 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  '1506929562872-bb421503ef21',
                  '1491904761614-4fa0f269a8b1',
                  '1473625247510-8ceb1760e433',
                  '1506929562872-bb421503ef21'
                ].map(img => (
                  <div key={img} className="rounded-2xl overflow-hidden h-64 relative group cursor-pointer">
                    <img 
                      src={`https://images.unsplash.com/photo-${img}?auto=format&fit=crop&w=800&q=80`} 
                      alt="Gallery" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar / Floating Book Button (Mobile) */}
        <div className="lg:col-span-1">
          <div className="sticky top-32">
            <GlassContainer className="p-8 border border-slate-100 rounded-3xl backdrop-blur-xl bg-slate-50">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Book This Journey</h3>
              <p className="text-slate-600 mb-6 text-sm">Secure your spot with a flexible deposit.</p>
              
              <div className="flex justify-between items-center mb-6 py-4 border-y border-slate-200">
                <span className="text-lg text-slate-600">Total</span>
                <span className="text-3xl font-bold text-slate-900">$6,200</span>
              </div>
              
              <button className="w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-lg hover:shadow-xl transition transform hover:-translate-y-1 mb-4 flex justify-center items-center gap-2">
                Continue Booking <FiChevronRight />
              </button>
              
              <p className="text-center text-xs text-slate-500">Free cancellation up to 30 days before departure.</p>
            </GlassContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PackageDetails;
