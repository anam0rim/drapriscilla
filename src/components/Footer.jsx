import React from 'react';
import { Sparkles, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = ({ onNavClick }) => {
    return (
        <footer className="bg-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
                    {/* About */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                             <Sparkles className="text-brand-pink" />
                            <span className="font-display text-xl text-brand-heading">Dra. Priscilla Lisboa</span>
                        </div>
                        <p className="text-brand-text text-sm">Cuidando de sorrisos com carinho e profissionalismo.</p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="font-bold text-brand-heading">Navegação</h4>
                        <ul className="space-y-2 text-sm">
                            <li><button onClick={() => onNavClick('about')} className="text-brand-text hover:text-brand-pink">Sobre</button></li>
                            <li><button onClick={() => onNavClick('treatments')} className="text-brand-text hover:text-brand-pink">Tratamentos</button></li>
                            <li><button onClick={() => onNavClick('first-visit')} className="text-brand-text hover:text-brand-pink">Primeira Consulta</button></li>
                            <li><button onClick={() => onNavClick('parent-tips')} className="text-brand-text hover:text-brand-pink">Dicas para Pais</button></li>
                        </ul>
                    </div>
                    
                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="font-bold text-brand-heading">Contato</h4>
                        <ul className="space-y-2 text-sm">
                            <a href='https://api.whatsapp.com/send/?phone=553172244450&text&type=phone_number&app_absent=0'><li className="flex items-center justify-center md:justify-start gap-2 text-brand-text"><Phone size={16} className="text-brand-green" /> (31) 97224-4450 </li></a>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div className="space-y-4">
                        <h4 className="font-bold text-brand-heading">Siga-nos</h4>
                        <div className="flex justify-center md:justify-start gap-4">
                            <a href="https://www.instagram.com/prith.odonto/" className="text-brand-pink hover:opacity-80"><Instagram size={24} /></a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 border-t border-baby-blue-100 pt-8 text-center text-sm text-gray-500">
                    <p>Copyright © 2025 Dra. Priscilla Lisboa. Todos os direitos reservados.</p>
                    <p>Feito por: Ana Amorim | @dev.amorim_</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;