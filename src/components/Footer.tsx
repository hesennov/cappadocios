import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-black py-16 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
        
        {/* Brand */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-0 text-center md:text-left"
        >
          <h2 className="font-serif text-2xl font-bold tracking-widest uppercase text-white mb-2">
            Cappadocios
          </h2>
          <p className="text-neutral-500 text-sm font-light">
            © {new Date().getFullYear()} Todos los derechos reservados.
          </p>
        </motion.div>

        {/* Social & Contact */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center space-x-6"
        >
          <a 
            href="https://www.instagram.com/cappadocios/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-brand-accent transition-colors p-2 hover:bg-white/5 rounded-full"
            aria-label="Instagram"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </a>

          <a 
            href="https://www.tiktok.com/@cappadocios" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-brand-accent transition-colors p-2 hover:bg-white/5 rounded-full"
            aria-label="TikTok"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
            </svg>
          </a>
          
          <a 
            href="https://wa.me/5215520167170" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-neutral-400 hover:text-[#25D366] transition-colors p-2 hover:bg-white/5 rounded-full"
            aria-label="WhatsApp"
          >
            <MessageCircle size={24} />
          </a>
        </motion.div>
        
      </div>
    </footer>
  );
};

export default Footer;
