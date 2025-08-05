import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

const Cavities = () => {
  return (
    <section className="py-20 bg-light-yellow-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Cáries e dores — <span className="text-brand-yellow">o que fazer?</span>
          </h2>
          <p className="section-subtitle">
            A dor de dente é um sinal de que algo não vai bem. Identificar os sintomas e agir rápido faz toda a diferença para o bem-estar do seu filho.
          </p>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-red-400"
          >
            <div className="flex items-center text-red-500 mb-4">
              <AlertTriangle className="mr-3" size={28} />
              <h3 className="font-display text-2xl">Sintomas Comuns</h3>
            </div>
            <ul className="space-y-2 list-disc list-inside text-brand-text">
              <li>Choro e irritabilidade sem motivo aparente.</li>
              <li>Recusa para comer, principalmente alimentos duros.</li>
              <li>Reclamação de dor ao mastigar ou beber algo gelado.</li>
              <li>Pode apresentar febre ou inchaço no rosto.</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-green-400"
          >
            <div className="flex items-center text-green-500 mb-4">
              <ShieldCheck className="mr-3" size={28} />
              <h3 className="font-display text-2xl">Nossa Solução</h3>
            </div>
            <ul className="space-y-2 list-disc list-inside text-brand-text">
              <li>Atendimento rápido para alívio imediato da dor.</li>
              <li>Tratamento da causa do problema com carinho.</li>
              <li>Acompanhamento preventivo para evitar novas cáries.</li>
              <li>Ambiente seguro e acolhedor para a criança.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Cavities;