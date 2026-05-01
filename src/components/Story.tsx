import React from 'react';
import { motion } from 'framer-motion';

const Story: React.FC = () => {
  return (
    <section id="story" className="py-32 px-6 bg-brand-surface text-brand-text relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Tradición de siglos en cada taza.</h2>
          <div className="w-16 h-1 bg-brand-accent mx-auto mb-10"></div>
          
          <p className="text-xl leading-relaxed text-neutral-300 font-light mb-8">
            El café turco no es solo una bebida, es un ritual. Preparado lentamente sobre arena caliente (kumda kahve), 
            permite una extracción perfecta que resalta los aromas más profundos del grano.
          </p>
          
          <p className="text-xl leading-relaxed text-neutral-300 font-light">
            En Cappadocios, traemos esta herencia directamente a las calles de Ciudad de México. 
            Sin máquinas, sin prisas. Solo agua, café fino, y el calor del desierto.
          </p>
        </motion.div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
};

export default Story;
