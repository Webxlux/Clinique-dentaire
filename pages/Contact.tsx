import React from 'react';
import { MapPin, TramFront, ParkingCircle, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-background-light">
      {/* Hero Header */}
      <section className="relative h-[320px] w-full flex items-end overflow-hidden bg-navy">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent"></div>
        <div className="relative max-w-[1280px] mx-auto w-full px-6 md:px-20 pb-12">
            <h2 className="text-white text-5xl md:text-6xl font-black leading-tight tracking-tight">Contact & Accès</h2>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 md:px-20 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Contact Form */}
        <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="space-y-4">
                <h3 className="text-gray-900 text-3xl font-black tracking-tight flex items-center gap-3">
                    Nous sommes à votre écoute
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                    Une question, une urgence ou une demande de renseignements ? Notre équipe administrative se fera un plaisir de vous répondre dans les meilleurs délais.
                </p>
            </div>
            <form className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-gray-900 text-xs font-bold uppercase tracking-wider">Nom & Prénom</label>
                        <input className="w-full h-14 bg-background-light border border-gray-200 rounded-lg px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-gray-900 placeholder:text-gray-400" placeholder="Jean Dupont" type="text" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-gray-900 text-xs font-bold uppercase tracking-wider">Email Professionnel</label>
                        <input className="w-full h-14 bg-background-light border border-gray-200 rounded-lg px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-gray-900 placeholder:text-gray-400" placeholder="jean@exemple.com" type="email" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-gray-900 text-xs font-bold uppercase tracking-wider">Votre Message</label>
                    <textarea className="w-full bg-background-light border border-gray-200 rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-gray-900 placeholder:text-gray-400 resize-none" placeholder="Comment pouvons-nous vous aider ?" rows={5}></textarea>
                </div>
                <button className="w-full md:w-auto px-10 h-14 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary/20">
                    Envoyer mon message
                    <Send size={18} />
                </button>
            </form>
        </div>

        {/* Info & Map */}
        <div className="lg:col-span-5 flex flex-col gap-10">
            {/* Details */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm flex flex-col gap-8">
                <h4 className="text-gray-900 text-xl font-bold border-b border-gray-50 pb-4">Comment nous trouver</h4>
                
                <div className="flex gap-5">
                    <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                        <TramFront size={24} />
                    </div>
                    <div>
                        <h5 className="text-gray-900 font-bold text-sm uppercase tracking-wide mb-1">Transports Publics</h5>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Lignes <span className="font-bold text-gray-700">14 & 18</span><br />
                            Arrêt <span className="font-bold text-gray-700">"Meyrin-Village"</span><br />
                            À seulement 2 minutes à pied de la clinique.
                        </p>
                    </div>
                </div>

                <div className="flex gap-5">
                    <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                        <ParkingCircle size={24} />
                    </div>
                    <div>
                        <h5 className="text-gray-900 font-bold text-sm uppercase tracking-wide mb-1">Stationnement</h5>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Places bleues (disque) à proximité immédiate.<br />
                            Parking public couvert à 200m.
                        </p>
                    </div>
                </div>

                <div className="flex gap-5 pt-4 border-t border-gray-50">
                    <div className="size-12 rounded-lg bg-navy/5 flex items-center justify-center flex-shrink-0 text-navy">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <h5 className="text-gray-900 font-bold text-sm uppercase tracking-wide mb-1">Adresse</h5>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Chemin de la Gravière 2,<br />
                            1217 Meyrin, Genève
                        </p>
                    </div>
                </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-[300px] rounded-2xl overflow-hidden shadow-lg border-4 border-white relative group">
                <img 
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1748&auto=format&fit=crop" 
                    alt="Map Location" 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500"
                />
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="size-12 bg-primary rounded-full border-4 border-white shadow-xl flex items-center justify-center text-white animate-bounce">
                        <MapPin size={24} fill="currentColor" />
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};