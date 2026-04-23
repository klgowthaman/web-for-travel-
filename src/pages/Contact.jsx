import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import GlassContainer from '../components/ui/GlassContainer';

const Contact = () => {
  return (
    <div className="min-h-screen pt-24 relative overflow-hidden">
      {/* Background Image full page */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1920&q=80" 
          alt="Contact bg" 
          className="w-full h-full object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm" />
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-12 py-12 lg:py-24">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-slate-900 tracking-tight mb-4"
          >
            Get In Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-700 max-w-2xl mx-auto"
          >
            Our dedicated travel concierges are available 24/7 to begin crafting your next extraordinary journey.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start justify-center max-w-6xl mx-auto">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full lg:w-1/3 flex flex-col gap-6"
          >
            <GlassContainer className="p-8 flex items-start gap-4 border-slate-200 bg-white/60 hover:box-glow transition-all duration-100">
              <div className="w-12 h-12 rounded-full glass-dark flex items-center justify-center shrink-0">
                <FiMapPin className="text-xl text-slate-900" />
              </div>
              <div>
                <h3 className="text-slate-900 font-medium mb-1 tracking-wide">Global Headquarters</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  100 Avenue des Champs-Élysées<br/>
                  75008 Paris, France
                </p>
              </div>
            </GlassContainer>

            <GlassContainer className="p-8 flex items-start gap-4 border-slate-200 bg-white/60 hover:box-glow transition-all duration-100">
              <div className="w-12 h-12 rounded-full glass-dark flex items-center justify-center shrink-0">
                <FiPhone className="text-xl text-slate-900" />
              </div>
              <div>
                <h3 className="text-slate-900 font-medium mb-1 tracking-wide">Contact</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  +33 1 23 45 67 89<br/>
                  +1 (212) 555-0198
                </p>
              </div>
            </GlassContainer>

            <GlassContainer className="p-8 flex items-start gap-4 border-slate-200 bg-white/60 hover:box-glow transition-all duration-100">
              <div className="w-12 h-12 rounded-full glass-dark flex items-center justify-center shrink-0">
                <FiMail className="text-xl text-slate-900" />
              </div>
              <div>
                <h3 className="text-slate-900 font-medium mb-1 tracking-wide">Email Enquiries</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  concierge@luminatravel.com<br/>
                  press@luminatravel.com
                </p>
              </div>
            </GlassContainer>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, lg: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="w-full lg:w-2/3"
          >
            <GlassContainer className="p-8 lg:p-12 border-slate-200 bg-white/60 hover:box-glow transition-all duration-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">Send a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <input type="text" id="name" className="block w-full px-4 py-3 text-slate-900 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition peer" placeholder=" " />
                    <label htmlFor="name" className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-accent peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2">Your Name</label>
                  </div>
                  <div className="relative group">
                    <input type="email" id="email" className="block w-full px-4 py-3 text-slate-900 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition peer" placeholder=" " />
                    <label htmlFor="email" className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-accent peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2">Your Email</label>
                  </div>
                </div>

                <div className="relative group border-none">
                  <select id="topic" className="block w-full px-4 py-3 text-slate-900 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition">
                    <option className="bg-white">Custom Itinerary</option>
                    <option className="bg-white">Group Booking</option>
                    <option className="bg-white">Corporate Retreat</option>
                    <option className="bg-white">Other Enquiries</option>
                  </select>
                </div>

                <div className="relative group">
                  <textarea id="message" rows="5" className="block w-full px-4 py-3 text-slate-900 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition peer resize-none" placeholder=" "></textarea>
                  <label htmlFor="message" className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-accent peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:top-0 peer-focus:scale-75 peer-focus:-translate-y-4 left-2">Tell us about your next adventure</label>
                </div>

                <button type="button" className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-accent to-purple-600 hover:from-accent hover:to-purple-500 text-white font-medium transition shadow-[0_0_15px_rgba(170,59,255,0.4)] transform hover:-translate-y-1 active:translate-y-0 duration-100">
                  <span>Send Message</span>
                  <FiSend />
                </button>
              </form>
            </GlassContainer>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
