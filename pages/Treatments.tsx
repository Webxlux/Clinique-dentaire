import React, { useLayoutEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Drill, 
  Smile, 
  Activity, 
  Phone, 
  Droplets, 
  Layers, 
  Scissors, 
  Microscope,
  Stethoscope
} from 'lucide-react';
import { Service } from '../types';
import { Button } from '../components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services: Service[] = [
  {
    id: 1,
    title: "Traitement des caries",
    description: "Soins conservateurs et restaurations esthétiques pour préserver l'intégrité et la force de vos dents naturelles.",
    iconName: "Drill"
  },
  {
    id: 2,
    title: "Traitement endodontique",
    description: "Désinfection et soin des racines sous haute précision pour sauver les dents gravement atteintes.",
    iconName: "Microscope"
  },
  {
    id: 3,
    title: "Traitement des gencives et soins d'hygiène",
    description: "Détartrage, soins parodontaux et prophylaxie pour des gencives saines et une haleine fraîche durable.",
    iconName: "Droplets"
  },
  {
    id: 4,
    title: "Prothèse dentaire fixe et amovible",
    description: "Solutions de couronnes, ponts ou appareils amovibles conçus sur mesure pour une fonctionnalité optimale.",
    iconName: "Layers"
  },
  {
    id: 5,
    title: "Implants dentaires",
    description: "Restauration fixe et définitive pour remplacer les dents manquantes avec un confort identique aux dents naturelles.",
    iconName: "Activity"
  },
  {
    id: 6,
    title: "Extraction des dents de sagesse",
    description: "Extractions chirurgicales précises réalisées avec douceur pour prévenir les complications futures.",
    iconName: "Scissors"
  },
  {
    id: 7,
    title: "Traitements esthétiques",
    description: "Harmonisation globale de votre sourire pour un résultat équilibré, naturel et éclatant.",
    iconName: "Smile"
  },
  {
    id: 8,
    title: "Facettes et blanchiment dentaire",
    description: "Transformez votre sourire avec nos techniques de blanchiment professionnel et facettes en céramique haute qualité.",
    iconName: "Sparkles"
  }
];

const getIcon = (name: string) => {
    switch(name) {
        case "Drill": return <Drill size={32} />;
        case "Microscope": return <Microscope size={32} />;
        case "Droplets": return <Droplets size={32} />;
        case "Layers": return <Layers size={32} />;
        case "Activity": return <Activity size={32} />;
        case "Scissors": return <Scissors size={32} />;
        case "Smile": return <Smile size={32} />;
        case "Sparkles": return <Sparkles size={32} />;
        default: return <Stethoscope size={32} />;
    }
}

export const Treatments: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "all"
        });
      }

      // Grid Cards Animation
      if (gridRef.current) {
        gsap.from(gridRef.current.children, {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 90%",
          },
          clearProps: "all"
        });
      }

      // Emergency Banner Animation
      gsap.from(".emergency-banner", {
        scale: 0.98,
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".emergency-banner",
          start: "top 95%",
        },
        clearProps: "all"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-background-light min-h-screen">
      {/* Increased pt-32 to account for 96px navbar */}
      <section className="bg-white pt-32 pb-24 px-6 md:px-20">
        <div ref={headerRef} className="max-w-[1280px] mx-auto text-center md:text-left mb-20">
            <span className="text-primary-vibrant font-black tracking-widest text-xs uppercase block mb-6 px-4 py-1.5 bg-accent inline-block rounded-full">Excellence Clinique</span>
            <h1 className="text-5xl md:text-8xl font-black text-primary leading-none tracking-tighter mb-8">Nos Soins</h1>
            <p className="text-gray-600 text-xl max-w-2xl font-medium leading-relaxed">
                Notre clinique propose une gamme complète de soins dentaires spécialisés, alliant rigueur suisse et technologies de pointe pour votre santé bucco-dentaire.
            </p>
        </div>

        <div ref={gridRef} className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
                <div key={service.id} className="group flex flex-col gap-6 rounded-3xl border border-gray-100 bg-white p-8 transition-all duration-500 hover:shadow-vibrant hover:-translate-y-2 cursor-pointer active:scale-[0.98] overflow-hidden relative min-h-[280px]">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-125 duration-700"></div>
                    <div className="bg-primary/5 size-14 rounded-2xl flex items-center justify-center text-primary-vibrant transition-all duration-300 group-hover:bg-primary-vibrant group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary-vibrant/40">
                        {getIcon(service.iconName)}
                    </div>
                    <div className="flex flex-col gap-3 relative z-10 h-full">
                        <h3 className="text-primary text-xl font-black group-hover:text-primary-vibrant transition-colors leading-tight min-h-[3.5rem] flex items-start">{service.title}</h3>
                        <p className="text-gray-500 text-sm font-medium leading-relaxed">
                            {service.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* Emergency Banner Section */}
      <div className="max-w-[1280px] mx-auto px-6 pb-24">
        <div className="emergency-banner flex flex-col md:flex-row items-center justify-between gap-10 rounded-[2rem] border-4 border-primary-vibrant/20 bg-white p-10 md:p-16 shadow-2xl shadow-primary-vibrant/10 relative overflow-hidden group">
            <div className="absolute -left-20 -top-20 size-64 bg-primary-vibrant/5 rounded-full transition-transform group-hover:scale-125 duration-1000"></div>
            <div className="flex flex-col gap-5 max-w-xl text-center md:text-left relative z-10">
                <div className="flex items-center justify-center md:justify-start gap-3 text-primary-vibrant">
                    <Activity size={24} className="animate-pulse" />
                    <span className="font-black uppercase tracking-[0.2em] text-sm">Prise en charge rapide</span>
                </div>
                <h2 className="text-primary text-4xl md:text-5xl font-black leading-tight tracking-tight">Une urgence dentaire ?</h2>
                <p className="text-gray-600 text-xl font-medium leading-relaxed">
                    Douleurs, accidents ou imprévus : notre équipe à Meyrin vous accueille en priorité pour vous soulager immédiatement.
                </p>
            </div>
            <div className="flex flex-col gap-4 min-w-[300px] relative z-10">
                <Button size="xl" variant="vibrant" asChild className="text-xl h-20 shadow-vibrant">
                    <a href="tel:+41227820000" className="flex items-center justify-center gap-4">
                        <Phone size={28} />
                        <span>+41 22 782 00 00</span>
                    </a>
                </Button>
                <p className="text-center text-slate-400 text-sm font-black uppercase tracking-widest">Réponse rapide garantie</p>
            </div>
        </div>
      </div>
    </div>
  );
};