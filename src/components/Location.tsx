import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, CalendarDays } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <section id="location" className="py-32 px-6 bg-brand-bg relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-96 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Ubicación y Horarios</h2>
          <div className="w-16 h-1 bg-brand-accent mx-auto mb-6"></div>
          <p className="text-neutral-400 font-light">Encuéntranos en el corazón de CDMX.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8 items-center">
          {/* Info Card */}
          <div className="lg:col-span-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass p-8 md:p-10 rounded-2xl flex flex-col justify-center space-y-10"
            >
              <div className="flex items-start">
                <div className="bg-brand-accent/10 p-3 rounded-full mr-5 text-brand-accent shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">Dirección</h3>
                  <p className="text-neutral-400 font-light leading-relaxed text-sm">
                    Av. Juárez S/N, Centro Histórico de la Cdad. de México, CDMX
                  </p>
                  <a
                    href="https://maps.google.com/?q=19.435350,-99.146285"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-brand-accent text-sm font-medium hover:text-brand-accentHover transition-colors"
                  >
                    Cómo llegar &rarr;
                  </a>
                </div>
              </div>

              <div className="w-full h-px bg-white/5" />

              <div className="flex items-start">
                <div className="bg-brand-accent/10 p-3 rounded-full mr-5 text-brand-accent shrink-0">
                  <CalendarDays size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">Días</h3>
                  <p className="text-neutral-400 font-light">viernes – lunes</p>
                </div>
              </div>

              <div className="w-full h-px bg-white/5" />

              <div className="flex items-start">
                <div className="bg-brand-accent/10 p-3 rounded-full mr-5 text-brand-accent shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">Horario</h3>
                  <p className="text-neutral-400 font-light">10:00 – 23:00</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 rounded-2xl overflow-hidden border border-white/5 h-[450px] relative bg-brand-surface group"
          >
            <iframe
              title="Cappadocios Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3762.610660424683!2d-99.146285!3d19.43535!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI2JzA3LjMiTiA5OcKwMDgnNDYuNiJX!5e0!3m2!1sen!2str!4v1690000000000!5m2!1sen!2str"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(120%) sepia(20%)'
              }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 transition-opacity duration-500"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
