import React from 'react';
import { motion } from 'framer-motion';

const Braces = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h2 className="section-title text-left">
              Dentes tortos? <br />
              <span className="text-brand-blue">Aparelho infantil</span> pode ajudar.
            </h2>
            <p className="mt-4 text-lg text-brand-text">
              Problemas como mordida desalinhada ou dentes fora do lugar podem ser corrigidos de forma mais simples quando tratados na infância. O aparelho ortodôntico precoce guia o crescimento da boca e previne problemas futuros.
            </p>
            <p className="mt-4 text-lg text-brand-text font-semibold">
              Aqui, o tratamento é feito com calma, respeitando o crescimento da criança e com resultados que duram a vida toda.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <img  class="w-full h-auto rounded-2xl shadow-lg" alt="Criança sorrindo usando aparelho ortodôntico colorido" src="https://images.unsplash.com/photo-1661221464271-4059b5f7f538" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Braces;