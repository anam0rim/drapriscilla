import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        { name: "Ana, mãe do Lucas", text: "A Dra. Priscilla é incrível! Meu filho tinha pavor de dentista e hoje ele vai feliz da vida. O carinho e a paciência dela fizeram toda a diferença.", avatar: "👩‍👦" },
        { name: "Marcos, pai da Sofia", text: "Atendimento impecável, desde a recepção até o consultório. Tudo é pensado para as crianças. Recomendo de olhos fechados!", avatar: "👨‍👧" },
        { name: "Juliana, mãe da Bia", text: "Profissionalismo e humanidade andam juntos aqui. A Dra. explicou tudo com clareza e cuidou da minha filha com um amor que nunca vi igual.", avatar: "👩‍👧" }
    ];

    return (
        <section id="testimonials" className="py-20 md:py-28 bg-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <h2 className="section-title">O que os pais <span className="text-brand-lavender">dizem sobre nós</span></h2>
                    <p className="section-subtitle">A confiança das famílias é a nossa maior recompensa.</p>
                </motion.div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            viewport={{ once: true }}
                            className="bg-lavender-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow relative"
                        >
                            <div className="absolute -top-5 -left-5 w-16 h-16 bg-lavender-100 rounded-full flex items-center justify-center text-3xl">
                                {testimonial.avatar}
                            </div>
                            <div className="flex mb-4 mt-8">
                                {[...Array(5)].map((_, i) => <Star key={i} className="text-brand-yellow" fill="#facc15" />)}
                            </div>
                            <p className="text-brand-text italic mb-4">"{testimonial.text}"</p>
                            <p className="font-bold text-brand-heading text-right">- {testimonial.name}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;