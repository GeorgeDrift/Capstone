
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  const whatsappNumber = '265885313313';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <footer className="bg-navy text-slate-300 pt-16 pb-8">
      <div className="w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-navy font-bold text-lg">C</span>
            </div>
            <span className="text-white font-bold text-xl">CAPSTONE</span>
          </div>
          <p className="text-sm leading-relaxed">
            Your trusted global partner for strategic procurement, sourcing, and logistics solutions. Bridging the gap between demand and global supply since 2008.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-6">Quick Links</h3>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white">Our Services</Link></li>
            <li><Link to="/industries" className="hover:text-white">Industries Served</Link></li>
            <li><Link to="/capabilities" className="hover:text-white">Global Capabilities</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-6">Services</h3>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-white">Global Sourcing</a></li>
            <li><a href="#" className="hover:text-white">PSP Solutions</a></li>
            <li><a href="#" className="hover:text-white">Strategic Procurement</a></li>
            <li><a href="#" className="hover:text-white">Freight Logistics</a></li>
            <li><a href="#" className="hover:text-white">End-to-End Supply Chain</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-6">Contact Info</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
              <span>Capstone Corporation Limited, P.O. Box 5845, Limbe</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-amber-500 shrink-0" />
              <span>+265 885 313 313</span>
            </li>
            <li className="flex items-center space-x-3">
              <MessageCircle className="w-5 h-5 text-green-500 shrink-0" />
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp: +265 885 313 313
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-amber-500 shrink-0" />
              <span>bhana.salmaan@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="w-full px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-xs text-center flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p>&copy; {new Date().getFullYear()} Capstone Corporation Limited. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
