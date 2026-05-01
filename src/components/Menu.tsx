import React from 'react';
import { motion } from 'framer-motion';

const menuItems = [
  { name: 'normal Cafe Turco', desc: 'Puro café, sin azúcar.', price: '$50 MXN' },
  { name: 'con special Cafe Turco', desc: 'cofe con canela,cardomono,clavo,henhibre,nuez moscada.', price: '$50 MXN' },
  { name: 'Baklava', desc: 'Hojaldre crujiente con nuez y miel. El acompañante perfecto para café turco.', price: '$50 MXN' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-32 px-6 bg-brand-bg text-brand-text relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">El Menú</h2>
          <div className="w-16 h-1 bg-brand-accent mx-auto mb-6"></div>
          <p className="text-neutral-400 font-light">Simple, auténtico y directo a tus sentidos.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="glass p-8 md:p-12 rounded-2xl"
        >
          <div className="space-y-8">
            {menuItems.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-white/10 pb-6 hover:border-brand-accent/50 transition-colors duration-300"
              >
                <div>
                  <h3 className="text-2xl font-medium mb-1 group-hover:text-brand-accent transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-sm text-neutral-400 font-light">{item.desc}</p>
                </div>
                <div className="mt-2 sm:mt-0 text-xl font-light text-brand-accent">
                  {item.price}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-neutral-400 font-light"
          >
            Un café tiene un recuerdo que dura  <span className="text-brand-accent font-medium">40 </span> años.
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
