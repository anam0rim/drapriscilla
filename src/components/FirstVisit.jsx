import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Camera, Outdent as Tooth } from 'lucide-react';

const FirstVisit = () => {
    const steps = [
        { icon: <Gift className="text-brand-pink" />, title: "Um Presente de Boas-Vindas", description: "Toda criança é recebida com uma pequena surpresa para começar a visita com um sorriso." },
        { icon: <Camera className="text-brand-blue" />, title: "Tour pelo Consultório Mágico", description: "Mostramos todos os nossos equipamentos divertidos para que a criança se familiarize com o ambiente." },
        { icon: <Tooth className="text-brand-lavender" />, title: "Conversa e Avaliação Lúdica", description: "Conversamos e examinamos os dentinhos de forma divertida, sem pressa e sem medo." },
    ];
    return (
        <section id="first-visit" className="py-20 md:py-28 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title text-left">A <span className="text-brand-blue">Primeira Consulta</span>: uma aventura inesquecível</h2>
                        <p className="mt-4 text-lg text-brand-text">
                            Sabemos que a primeira visita ao dentista é um grande passo! Por isso, criamos uma experiência acolhedora e divertida para que a criança e os pais se sintam completamente à vontade.
                        </p>
                        <div className="mt-8 space-y-6">
                            {steps.map((step, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
                                    viewport={{ once: true }}
                                    className="flex items-start space-x-4"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 bg-baby-blue-100 rounded-xl flex items-center justify-center">
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-brand-heading">{step.title}</h3>
                                        <p className="text-brand-text">{step.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                     <motion.div
                        initial={{ opacity: 0, x: 50, scale: 0.9 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="flex justify-center"
                    >
                        <img 
                            src="https://storage.googleapis.com/hostinger-horizons-assets-prod/debf7589-04ae-47fe-938d-def3835b919e/86065c6f3cc46cd379bdc0a0e62014eb.png"
                            alt="Criança feliz sentada na cadeira do dentista"
                            className="w-full max-w-md h-auto rounded-3xl shadow-xl object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default FirstVisit;