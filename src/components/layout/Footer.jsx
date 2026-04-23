import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative mt-24 bg-slate-50 border-t border-slate-100 pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="text-2xl font-heading font-bold text-slate-900 z-10 tracking-widest uppercase">
              Lumina<span className="font-light">Travel</span>
            </Link>
            <p className="text-slate-700 text-sm mt-4 text-balance">
              Experience the world in unparalleled luxury. Cinematic landscapes and curated packages tailored to you.
            </p>
          </div>

          <div>
            <h3 className="text-slate-900 font-medium mb-4">Explore</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li><Link to="/packages" className="hover:text-slate-900 transition">Packages</Link></li>
              <li><Link to="/about" className="hover:text-slate-900 transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900 transition">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-slate-900 font-medium mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li><Link to="/" className="hover:text-slate-900 transition">Privacy Policy</Link></li>
              <li><Link to="/" className="hover:text-slate-900 transition">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-slate-900 font-medium mb-4">Newsletter</h3>
            <div className="flex">
              <input type="email" placeholder="Your email" className="bg-white border border-slate-200 rounded-l-lg px-4 py-2 w-full text-sm text-slate-900 focus:outline-none focus:border-slate-400 transition" />
              <button className="bg-slate-900 hover:bg-slate-800 border-y border-r border-slate-900 rounded-r-lg px-4 py-2 text-white font-medium text-sm transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="text-center border-t border-slate-100 pt-8 mt-8">
          <p className="text-slate-500 text-xs text-balance">
            © {new Date().getFullYear()} LuminaTravel. Crafted with premium experiences in mind.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
