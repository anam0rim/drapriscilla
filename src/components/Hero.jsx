import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Hero = ({ onScheduleClick }) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-28 overflow-hidden">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center md:text-left"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-brand-heading leading-tight">
            Um sorriso saudável começa com <span className="text-brand-pink">cuidado e carinho</span>
          </h1>
          <p className="mt-6 text-lg text-brand-text max-w-lg mx-auto md:mx-0">
            A Dra. Priscilla Lisboa oferece um atendimento odontopediátrico especializado, criando uma experiência positiva e divertida para as crianças.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href='https://api.whatsapp.com/send/?phone=553172244450&text&type=phone_number&app_absent=0'><Button
              onClick={onScheduleClick}
              size="lg"
              className="bg-brand-blue hover:bg-blue-400 text-white font-bold text-lg rounded-full shadow-pastel-blue hover:shadow-lg transition-all transform hover:scale-105 group"
            >
              Agende uma Consulta
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button></a>
            
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute -top-8 -left-8 w-24 h-24 bg-light-yellow-100 rounded-full animate-float-sm opacity-80"></div>
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-light-pink-100 rounded-full animate-float-sm animation-delay-3000 opacity-80"></div>
          <img 
            src="https://storage.googleapis.com/hostinger-horizons-assets-prod/debf7589-04ae-47fe-938d-def3835b919e/1fd80502a0ff1ad1a0b805771330d6e1.png"
            alt="Dentista sorridente interagindo com uma criança no consultório"
            className="relative w-full max-w-lg mx-auto h-auto rounded-3xl object-cover shadow-2xl z-10"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;