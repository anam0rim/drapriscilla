import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, Smile } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Smile size={32} className="text-brand-blue" />,
      title: "Ambiente Acolhedor",
      description: "Nossa clínica foi pensada para ser um espaço tranquilo e divertido, onde a criança se sente à vontade desde o primeiro momento.",
      color: "bg-baby-blue-100"
    },
    {
      icon: <Heart size={32} className="text-brand-pink" />,
      title: "Atendimento com Calma",
      description: "Explicamos cada passo para a criança e para os pais, sem pressa e respeitando o tempo de cada um. Nada é forçado.",
      color: "bg-light-pink-100"
    },
    {
      icon: <Shield size={32} className="text-brand-green" />,
      title: "Criança Segura e Confiante",
      description: "O objetivo é que a criança se sinta ouvida, segura e confortável, construindo uma relação de confiança com o dentista para a vida toda.",
      color: "bg-mint-green-100"
    }
  ];

  return (
    <section className="py-20 bg-mint-green-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Como é o <span className="text-brand-green">atendimento?</span>
          </h2>
          <p className="section-subtitle">
            Nosso maior diferencial é o cuidado sem traumas. Queremos que a visita ao dentista seja uma experiência leve e até divertida!
          </p>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg text-center"
            >
              <div className={`w-20 h-20 rounded-full ${step.color} mx-auto flex items-center justify-center mb-6`}>
                {step.icon}
              </div>
              <h3 className="font-display text-2xl text-brand-heading mb-3">{step.title}</h3>
              <p className="text-brand-text">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;