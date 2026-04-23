import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Packages', path: '/packages' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className={`text-2xl font-heading font-bold z-10 tracking-widest uppercase transition-all duration-300 ${scrolled ? 'text-slate-900' : (['/packages', '/contact'].includes(location.pathname) ? 'text-slate-900' : 'text-white')}`}>
          Lumina<span className="font-light">Travel</span>
        </Link>
        
        {/* Nav Links Container */}
        <div className={`hidden md:flex items-center space-x-1 px-2 py-1.5 rounded-full transition-all duration-300 glass shadow-lg backdrop-blur-md`}>
          {links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition duration-300 ${location.pathname === link.path ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-900/5'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link to="/packages" className="hidden md:inline-flex px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-medium transition hover:bg-slate-800 z-10 shadow-lg">
          Book Now
        </Link>

        {/* Mobile menu could be added here */}
      </div>
    </motion.nav>
  );
};

export default Navbar;
