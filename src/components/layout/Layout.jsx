import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from '../utils/ScrollToTop.jsx';

const Layout = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-hidden text-slate-900">
      <ScrollToTop />
      
      {/* Global Background (can be overriden or mixed by individual pages) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-tr from-white via-slate-50 to-white z-10" />
      </div>

      <Navbar />
      
      <main className="flex-grow z-10 relative mt-0">
        <Outlet />
      </main>
      
      <div className="z-10 w-full">
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
