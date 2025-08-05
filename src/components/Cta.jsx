import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Instagram as Whatsapp } from 'lucide-react';

const Cta = ({ onWhatsAppClick }) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-baby-blue-100 p-10 md:p-16 rounded-3xl shadow-lg"
        >
          <h2 className="font-display text-3xl md:text-4xl text-brand-heading">
            Não espere o sofrimento piorar.
          </h2>
          <p className="mt-4 text-lg text-brand-text max-w-2xl mx-auto">
            Se o seu filho está com dor, precisa de aparelho ou tem algum problema no dente, clique no botão abaixo e fale diretamente com a Dra. Priscilla no WhatsApp.
          </p>
          <Button
            onClick={onWhatsAppClick}
            className="mt-8 bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-10 py-6 rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            <Whatsapp className="mr-3" />
            Quero agendar minha avaliação
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Cta;