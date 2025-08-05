import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';

const Contact = ({ onScheduleClick }) => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-baby-blue-100/70">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Vamos cuidar desse <span className="text-brand-blue">sorriso juntos?</span>
          </h2>
          <p className="section-subtitle">
            Entre em contato para agendar uma consulta ou tirar suas dúvidas. Estamos prontos para receber sua família!
          </p>
        </motion.div>
        <div className="mt-16 grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
          >
            <div className="flex items-center gap-4">
              <MapPin className="text-brand-blue" size={24} />
              <p className="text-brand-text">Rua Fictícia, 123 - Bairro Encantado, São Paulo - SP</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-brand-green" size={24} />
              <p className="text-brand-text">(31) 97224-4450</p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-brand-pink" size={24} />
              <p className="text-brand-text">contato@drapriscillalisboa.com.br</p>
            </div>
            <div className="flex items-center gap-4">
              <Clock className="text-brand-lavender" size={24} />
              <p className="text-brand-text">Seg a Sex: 9h - 18h | Sáb: 9h - 13h</p>
            </div>
            <div className="flex gap-4 pt-4">
              <a href='https://www.instagram.com/prith.odonto/'>
                <Button size="icon" variant="outline" className="rounded-full border-brand-pink text-brand-pink hover:bg-brand-pink hover:text-white">
                  <Instagram />
                </Button>
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center bg-white p-8 rounded-2xl shadow-lg"
          >
            <h3 className="font-display text-2xl text-brand-heading mb-4">Agendamento Fácil</h3>
            <p className="text-brand-text mb-6">
              Clique no botão abaixo para agendar sua consulta de forma rápida e prática.
            </p>
            <Button
              onClick={onScheduleClick}
              size="lg"
              className="w-full bg-brand-yellow hover:bg-yellow-400 text-brand-heading font-bold text-lg rounded-full shadow-pastel-yellow hover:shadow-lg transition-all transform hover:scale-105"
            >
              Agendar Agora
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;