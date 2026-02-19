import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <svg className="size-6" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="white" fillRule="evenodd"></path>
              </svg>
              <h2 className="text-white text-lg font-extrabold uppercase tracking-widest">Clinique Meyrin</h2>
            </div>
            <p className="text-white/60 leading-relaxed text-sm">
              Votre partenaire de confiance pour une santé bucco-dentaire optimale à Genève. Expertise médicale et confort patient.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-lg">Nos Services</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link to="/traitements" className="hover:text-white transition-colors">Hygiène & Prévention</Link></li>
              <li><Link to="/traitements" className="hover:text-white transition-colors">Implantologie</Link></li>
              <li><Link to="/traitements" className="hover:text-white transition-colors">Esthétique dentaire</Link></li>
              <li><Link to="/traitements" className="hover:text-white transition-colors">Orthodontie invisible</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-lg">Contact</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="text-white/40 size-5 shrink-0" />
                <span>Avenue de Feuillasse 24,<br />1217 Meyrin, Suisse</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-white/40 size-5 shrink-0" />
                <span>+41 22 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-white/40 size-5 shrink-0" />
                <span>contact@dentaire-meyrin.ch</span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-lg">Horaires</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li className="flex justify-between"><span>Lun - Ven</span> <span>08h00 - 19h00</span></li>
              <li className="flex justify-between"><span>Samedi</span> <span>09h00 - 14h00</span></li>
              <li className="flex justify-between"><span>Dimanche</span> <span>Urgences uniquement</span></li>
            </ul>
            <div className="h-24 w-full bg-white/5 rounded-lg overflow-hidden relative">
              <div 
                className="absolute inset-0 bg-primary/20 flex items-center justify-center grayscale bg-cover bg-center"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAqGnI2Vksr_KkdaiF6ULKnP9r_O_we8EubQic6Vhx6YyNeaaiDd-mV_hJeFK7PENvod1glOW_YdFf5NQAcx9HLTOeWB_S140kiCjwUT1pFXBgPup4sJC0FmYNKoVNT8kTS6wCHItbj7YKuBfXMpytObMC8ll-kWyQn9po_o8oEUCEGcOQID50c8nQ4r9AWFktHlFdI_-0c5yJ9HIqkR6ZRMbnzxRi7IJlCTMOTv4noPjDcrLfyHuaQDjIgxCyhyxBlUGV4FSxFy7I")` }}
              >
                <MapPin className="text-white text-2xl" />
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 uppercase tracking-widest font-semibold">
          <p>© 2024 Clinique Dentaire Meyrin. Tous droits réservés.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Mentions légales</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};