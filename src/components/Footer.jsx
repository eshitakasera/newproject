import React from 'react';
import { Link } from 'react-router-dom';
import { Bot } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-tecdia-dark border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-tecdia-cyan flex items-center justify-center">
              <Bot size={20} className="text-tecdia-dark" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Tecdia SmartFix
            </span>
          </Link>
          <p className="text-white/50 max-w-sm mb-6 leading-relaxed">
            The next generation of AI-powered assistance. Empowering creativity and productivity with advanced language intelligence.
          </p>
          <div className="flex gap-4">
            {/* Social icons temporarily removed for compatibility */}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Product</h4>
          <ul className="space-y-4 text-white/50">
            <li><a href="#" className="hover:text-tecdia-cyan transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-tecdia-cyan transition-colors">Integrations</a></li>
            <li><a href="#" className="hover:text-tecdia-cyan transition-colors">Enterprise</a></li>
            <li><a href="#" className="hover:text-tecdia-cyan transition-colors">Pricing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Company</h4>
          <ul className="space-y-4 text-white/50">
            <li><a href="#" className="hover:text-tecdia-cyan transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-tecdia-cyan transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-tecdia-cyan transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-tecdia-cyan transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-sm">
        <p>© {new Date().getFullYear()} Tecdia SmartFix. All rights reserved.</p>
        <p>Made with ❤️ for the future of AI.</p>
      </div>
    </footer>
  );
};

export default Footer;
