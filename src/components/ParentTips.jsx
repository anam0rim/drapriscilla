import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Lightbulb, BookOpen } from 'lucide-react';

const ParentTips = () => {
    const faqData = [
        {
            question: "Quando devo levar meu filho ao dentista pela primeira vez?",
            answer: "A primeira visita deve acontecer quando o primeiro dentinho nascer, ou até o primeiro aniversário da criança. Isso ajuda na prevenção e na criação de um vínculo positivo com o dentista."
        },
        {
            question: "Como aliviar o desconforto dos dentes nascendo?",
            answer: "Mordedores resfriados (não congelados), massagens suaves na gengiva com uma dedeira de silicone e muito carinho podem ajudar. Evite medicamentos sem a orientação da dentista."
        },
        {
            question: "O uso da chupeta e mamadeira prejudica os dentes?",
            answer: "O uso prolongado pode interferir no desenvolvimento da arcada dentária e na posição dos dentes. Conversamos sobre as melhores estratégias para a remoção desses hábitos no tempo certo."
        },
        {
            question: "Qual a melhor pasta de dente para crianças?",
            answer: "Recomendamos pastas de dente com flúor (acima de 1000 ppm) desde o primeiro dentinho. A quantidade deve ser mínima, equivalente a um grão de arroz cru para bebês e um grão de ervilha para crianças maiores."
        },
    ];

    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFaq = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="parent-tips" className="py-20 md:py-28 bg-light-yellow-50">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <div className="flex justify-center items-center gap-3">
                        <Lightbulb className="text-brand-yellow" size={36} />
                        <h2 className="section-title">Dicas para os Pais</h2>
                    </div>
                    <p className="section-subtitle">Respostas para as dúvidas mais comuns para ajudar você a cuidar do sorriso do seu filho com segurança.</p>
                </motion.div>
                <div className="mt-16 max-w-3xl mx-auto space-y-4">
                    {faqData.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl shadow-md overflow-hidden"
                        >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full flex justify-between items-center p-6 text-left"
                            >
                                <span className="font-bold text-lg text-brand-heading">{faq.question}</span>
                                {activeIndex === index ? <Minus className="text-brand-blue" /> : <Plus className="text-brand-blue" />}
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6 text-brand-text">
                                            <p>{faq.answer}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ParentTips;