import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
    Ambulance, 
    Calendar, 
    MapPin, 
    ArrowRight, 
    Microscope, 
    Heart, 
    TramFront, 
    Star,
    CalendarCheck,
    Phone
} from 'lucide-react';
import { Hero } from '../components/ui/animated-hero';
import { Button } from '../components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const actionBlocksRef = useRef<HTMLDivElement>(null);
  const whyUsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for Quick Action Blocks
      if (actionBlocksRef.current) {
        gsap.from(actionBlocksRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: actionBlocksRef.current,
            start: "top 95%",
          },
          clearProps: "all"
        });
      }

      // Scroll reveal for "Why Choose Us" section
      if (whyUsRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: whyUsRef.current,
            start: "top 80%",
          }
        });

        tl.from(".why-title", { x: -30, opacity: 0, duration: 0.6 })
          .from(".why-item", { x: -20, opacity: 0, stagger: 0.15, duration: 0.5 }, "-=0.3")
          .from(".why-image", { scale: 0.95, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
          .from(".why-testimonial", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4");
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col overflow-x-hidden">
      <Hero />

      {/* Quick Action Blocks */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 -mt-16 lg:-mt-20 relative z-10">
        <div ref={actionBlocksRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Urgences */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-primary/5 flex flex-col gap-6 hover:translate-y-[-10px] hover:shadow-red-500/20 transition-all duration-300 group cursor-pointer active:scale-[0.98]">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all duration-500 shadow-inner group-hover:rotate-6">
              <Ambulance className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-primary group-hover:text-red-600 transition-colors">Urgences</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                Douleurs aiguës ou accidents ? Nous vous recevons en priorité le jour même pour vous soulager.
              </p>
            </div>
            <a href="tel:+41221234567" className="mt-auto text-red-600 font-black uppercase text-sm tracking-widest flex items-center gap-3 group/btn">
              <span className="border-b-2 border-transparent group-hover/btn:border-red-600 transition-all">Appeler maintenant</span>
              <Phone className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Prendre RDV */}
          <div className="bg-primary p-8 rounded-2xl shadow-xl flex flex-col gap-6 hover:translate-y-[-10px] hover:shadow-primary-vibrant/40 transition-all duration-300 group cursor-pointer active:scale-[0.98] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
            <div className="w-16 h-16 bg-white/10 text-white rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-500 shadow-lg group-hover:-rotate-6">
              <Calendar className="w-9 h-9" />
            </div>
            <div className="space-y-2 relative z-10">
              <h3 className="text-2xl font-black text-white">Prendre RDV</h3>
              <p className="text-white/70 leading-relaxed font-medium">
                Gérez votre santé dentaire en quelques clics. Accédez à nos disponibilités en temps réel sur OneDoc.
              </p>
            </div>
            <a href="https://onedoc.ch" target="_blank" rel="noreferrer" className="mt-auto flex items-center justify-center bg-white text-primary font-black uppercase text-sm tracking-widest h-14 rounded-xl hover:bg-primary-vibrant hover:text-white transition-all shadow-xl active:scale-95 z-10">
              Réserver en ligne
            </a>
          </div>

          {/* Nous trouver */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-primary/5 flex flex-col gap-6 hover:translate-y-[-10px] hover:shadow-primary-vibrant/20 transition-all duration-300 group cursor-pointer active:scale-[0.98]">
            <div className="w-16 h-16 bg-blue-50 text-primary-vibrant rounded-2xl flex items-center justify-center group-hover:bg-primary-vibrant group-hover:text-white transition-all duration-500 shadow-inner group-hover:rotate-6">
              <MapPin className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-primary group-hover:text-primary-vibrant transition-colors">Nous trouver</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                Situé au centre de Meyrin, facilement accessible par le tram 18 et parking gratuit à disposition.
              </p>
            </div>
            <Link to="/contact" className="mt-auto text-primary-vibrant font-black uppercase text-sm tracking-widest flex items-center gap-3 group/btn">
              <span className="border-b-2 border-transparent group-hover/btn:border-primary-vibrant transition-all">Itinéraire Google</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section ref={whyUsRef} className="py-24 bg-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="space-y-4 why-title">
                <div className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-xs font-black uppercase tracking-widest rounded-full shadow-sm">L'Expertise Meyrin</div>
                <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-primary leading-tight">Pourquoi choisir notre clinique ?</h2>
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                  Nous mettons tout en œuvre pour vous offrir une expérience de soins premium, sereine et technologiquement avancée au centre de Genève.
                </p>
              </div>
              
              <div className="space-y-8">
                <div className="flex gap-6 group why-item">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-primary/30 group-hover:scale-110">
                    <Microscope className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black mb-1 text-primary">Technologie moderne</h4>
                    <p className="text-slate-500 font-medium">Radiologie 3D, empreintes numériques et soins sous microscope pour une précision absolue.</p>
                  </div>
                </div>
                
                <div className="flex gap-6 group why-item">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-primary/30 group-hover:scale-110">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black mb-1 text-primary">Approche bienveillante</h4>
                    <p className="text-slate-500 font-medium">Un accueil chaleureux et des protocoles sans douleur, idéaux pour les patients anxieux.</p>
                  </div>
                </div>

                <div className="flex gap-6 group why-item">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-primary/30 group-hover:scale-110">
                    <TramFront className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black mb-1 text-primary">Accessibilité totale</h4>
                    <p className="text-slate-500 font-medium">Accès direct par le tram 14/18 et places de stationnement réservées à notre patientèle.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative">
              <div className="why-image aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl relative group border-8 border-white">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTRfkktxrbC54aG0nNz2zJ7uJuzUdojTr21EoL1LhNEoA5gnseT8AVswMRRgcK1tVEkBMg4hM6BlZL_X4SM2-5RtkRSAEGODnlOcNFhAkxTo5Bkn_rBrlSyGJTJ5GOw3M0K4JNqnXMqQxhL_RVBXNYXdU7YWAoIOpmHX5-sYXSHqxzg3LmEj4lTEc0Ed6qUi0fOufDgyFWpQfKoGPZ3lHV4C0KDYedBBChzDNEmqmqAWQ2EvRh1c-_3oaZ1TOCqcL6yL7qAgyV2rU" 
                    alt="Technologie Dentaire" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
              </div>
              <div className="why-testimonial absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-2xl max-w-xs border border-primary/5 hidden md:block hover:-translate-y-2 transition-transform cursor-default">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex text-yellow-500">
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <span className="font-black text-2xl text-primary">4.9/5</span>
                </div>
                <p className="text-base text-slate-500 italic leading-relaxed font-medium">"Une équipe à l'écoute et une clinique magnifique. Je n'ai plus peur d'aller chez le dentiste !"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA Section */}
      <section className="bg-background-light py-32">
        <div className="max-w-[1000px] mx-auto px-6 text-center space-y-12">
          <div className="inline-flex items-center gap-2 bg-primary-vibrant text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-vibrant animate-bounce">
            <CalendarCheck className="w-4 h-4" />
            Réservez maintenant
          </div>
          <h2 className="text-4xl lg:text-7xl font-black tracking-tight text-primary leading-tight">Prêt à retrouver votre plus <span className="text-primary-vibrant">beau sourire ?</span></h2>
          <p className="text-slate-600 text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Que ce soit pour un contrôle annuel, un blanchiment ou un soin complexe, nos spécialistes vous accueillent avec bienveillance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <Button size="xl" variant="vibrant" asChild className="h-20 text-lg shadow-vibrant hover:scale-105 active:scale-95">
                <a href="https://onedoc.ch" target="_blank" rel="noreferrer" className="flex items-center gap-4">
                    <Calendar className="w-7 h-7" />
                    Prendre RDV en ligne
                </a>
            </Button>
            <Button size="xl" variant="outline" asChild className="h-20 text-lg hover:scale-105 active:scale-95">
                <a href="tel:+41221234567" className="flex items-center gap-4">
                    <Phone className="w-7 h-7" />
                    022 123 45 67
                </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};