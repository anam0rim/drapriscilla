import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Treatments from '@/components/Treatments';
import FirstVisit from '@/components/FirstVisit';
import ParentTips from '@/components/ParentTips';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  const { toast } = useToast();

  const handleNotImplemented = (feature) => {
    toast({
      title: "🚧 Funcionalidade em desenvolvimento",
      description: `${feature} ainda não foi implementada, mas não se preocupe! Você pode solicitar isso no seu próximo prompt! 🚀`,
      duration: 4000,
    });
  };
  
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <>
      <Helmet>
        <title>Dra. Priscilla Lisboa - Odontopediatria com Carinho</title>
        <meta name="description" content="Odontopediatria em São Paulo. Cuidado especializado e acolhedor para bebês, crianças e adolescentes. Agende uma consulta e proporcione um sorriso saudável para seu filho!" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>💖</text></svg>" />
      </Helmet>
      
      <div className="bg-baby-blue-50 pattern-bg">
        <Header onNavClick={scrollToSection} onScheduleClick={() => handleNotImplemented('Agendamento')} />
        <main>
          <Hero onScheduleClick={() => handleNotImplemented('Agendamento')} />
          <About />
          <Treatments />
          <FirstVisit />
          <ParentTips />
          <Testimonials />
          <Contact onScheduleClick={() => handleNotImplemented('Agendamento')} />
        </main>
        <Footer onNavClick={scrollToSection} />
        <Toaster />
      </div>
    </>
  );
}

export default App;