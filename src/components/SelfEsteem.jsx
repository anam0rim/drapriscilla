import React from 'react';
import { motion } from 'framer-motion';
import { Smile, Heart } from 'lucide-react';

const SelfEsteem = () => {
  return (
    <section className="py-20 bg-light-pink-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img  class="w-full h-auto rounded-2xl shadow-lg" alt="Criança se olhando no espelho e sorrindo com confiança" src="https://storage.googleapis.com/hostinger-horizons-assets-prod/debf7589-04ae-47fe-938d-def3835b919e/3fdf7c4335bcb186faecd69d53b62656.png" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center text-brand-pink mb-4">
              <Smile className="mr-3" size={32} />
              <h2 className="section-title text-left">
                Autoestima infantil e o <span className="text-brand-pink">sorriso</span>
              </h2>
            </div>
            <p className="mt-4 text-lg text-brand-text">
              Dentes quebrados, manchados ou tortos podem afetar a confiança e a forma como a criança se relaciona com os amigos. Um sorriso bonito vai além da estética, é sobre se sentir bem e feliz.
            </p>
            <div className="mt-6 bg-white p-6 rounded-xl shadow-md flex items-start space-x-4">
              <Heart className="text-brand-pink mt-1 flex-shrink-0" size={24} />
              <p className="text-lg text-brand-text">
                Cuidamos da estética do sorriso com a mesma responsabilidade e carinho, garantindo que seu filho se sinta orgulhoso de sorrir.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SelfEsteem;