import React from 'react';
import { motion } from 'framer-motion';
import { Award, Heart, Star } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Quem é a <span className="text-brand-pink">Dra. Priscilla Lisboa</span>?
          </h2>
          <p className="section-subtitle">
            Uma profissional apaixonada por sorrisos infantis e dedicada a um atendimento que une técnica, paciência e muito afeto.
          </p>
        </motion.div>
        <div className="mt-16 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
             <div className="absolute -top-4 -left-4 w-20 h-20 bg-brand-lavender/20 rounded-full animate-float-sm"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-yellow/20 rounded-full animate-float-sm animation-delay-3000"></div>
            <img 
              src="https://storage.googleapis.com/hostinger-horizons-assets-prod/debf7589-04ae-47fe-938d-def3835b919e/7dd7fe617051aff2beec51823ac46406.png"
              alt="Foto profissional da Dra. Priscilla Lisboa" 
              className="w-full max-w-sm h-auto rounded-3xl shadow-xl z-10 object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-brand-text">
              Com uma abordagem focada no atendimento humanizado, a Dra. Priscilla transforma a visita ao dentista em um momento de tranquilidade e confiança. Sua especialização em odontopediatria garante as melhores e mais atuais práticas para a saúde bucal dos pequenos.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-light-pink-100 rounded-xl flex items-center justify-center flex-shrink-0"><Heart className="text-brand-pink" /></div>
                <div>
                  <h3 className="font-bold text-brand-heading">Atendimento com Amor</h3>
                  <p className="text-brand-text text-sm">Cuidado especial para que a criança se sinta segura e acolhida.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-baby-blue-100 rounded-xl flex items-center justify-center flex-shrink-0"><Award className="text-brand-blue" /></div>
                <div>
                  <h3 className="font-bold text-brand-heading">Formação de Excelência</h3>
                  <p className="text-brand-text text-sm">Especialista em odontopediatria com anos de experiência.</p>
                </div>
              </div>
               <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-light-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0"><Star className="text-brand-yellow" /></div>
                <div>
                  <h3 className="font-bold text-brand-heading">Ambiente Lúdico</h3>
                  <p className="text-brand-text text-sm">Consultório pensado para o conforto e a diversão das crianças.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;