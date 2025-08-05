import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const WhyCare = () => {
  const points = [
    { text: "Ajudam na mastigação correta dos alimentos.", color: "text-brand-blue" },
    { text: "São essenciais para o desenvolvimento da fala.", color: "text-brand-pink" },
    { text: "Guardam o espaço para os dentes permanentes.", color: "text-brand-yellow" },
    { text: "Cáries não tratadas causam dor e infecções graves.", color: "text-brand-green" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Por que cuidar do <span className="text-brand-pink">dente de leite?</span>
          </h2>
          <p className="section-subtitle">
            Muitos pais pensam que o dente de leite não é importante, mas ele tem funções essenciais e precisa de muito carinho e atenção!
          </p>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img  class="w-full h-auto rounded-2xl shadow-lg" alt="Criança sorrindo mostrando os dentes saudáveis" src="https://images.unsplash.com/photo-1588940308286-df46a8778877" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {points.map((point, index) => (
              <div key={index} className="flex items-start space-x-4">
                <CheckCircle className={`${point.color} mt-1 flex-shrink-0`} size={24} />
                <p className="text-lg text-brand-text">{point.text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyCare;