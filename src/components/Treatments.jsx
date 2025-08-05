import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Wind, Droplet, Sparkles, Smile } from 'lucide-react';

const Treatments = () => {
    const treatments = [
        { title: "Limpeza Infantil", description: "Removemos toda a plaquinha de forma divertida e indolor.", icon: <Sparkles className="text-white" />, color: "bg-brand-pink" },
        { title: "Aplicação de Flúor", description: "Um escudo protetor para deixar os dentes fortes contra as cáries.", icon: <ShieldCheck className="text-white" />, color: "bg-brand-blue" },
        { title: "Selantes Dentários", description: "Proteção extra para as superfícies dos dentes mais difíceis de limpar.", icon: <Droplet className="text-white" />, color: "bg-brand-green" },
        { title: "Tratamento de Cáries", description: "Cuidamos dos 'bichinhos' com técnicas modernas e sem sustos.", icon: <Smile className="text-white" />, color: "bg-brand-lavender" },
        { title: "Orientações de Escovação", description: "Ensinamos os pequenos e os pais a cuidarem do sorriso em casa.", icon: <Wind className="text-white" />, color: "bg-brand-yellow" },
    ];

    return (
        <section id="treatments" className="py-20 md:py-28 bg-mint-green-50">
            <div className="container mx-auto px-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                >
                    <h2 className="section-title">Nossos <span className="text-brand-green">Tratamentos Mágicos</span></h2>
                    <p className="section-subtitle">Cada tratamento é realizado com técnicas modernas e muito carinho, pensando sempre no conforto e bem-estar do seu filho.</p>
                </motion.div>

                <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {treatments.map((treatment, index) => (
                        <motion.div
                            key={treatment.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
                        >
                            <div className={`w-20 h-20 rounded-full ${treatment.color} flex items-center justify-center mb-6 shadow-md`}>
                                {React.cloneElement(treatment.icon, { size: 36 })}
                            </div>
                            <h3 className="font-display text-2xl text-brand-heading mb-3">{treatment.title}</h3>
                            <p className="text-brand-text">{treatment.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Treatments;