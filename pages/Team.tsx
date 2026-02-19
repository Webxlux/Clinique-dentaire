import React from 'react';
import { ShieldCheck, Microscope, Users, Leaf, Phone } from 'lucide-react';

const doctors = [
  {
    name: "Dr. Jean Dupont",
    role: "Médecin-dentiste SSO — Implantologie",
    description: "Spécialiste en chirurgie orale avec plus de 15 ans d'expérience clinique à Genève.",
    expertise: "Expert en réhabilitation complexe et chirurgie assistée par ordinateur.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0BqBEsVYFfrWV8MQ-8gjpSYDa17siTjYSMD6LbREaWP9mwy3HKfAAFQLXHrClJxOYHm0mmm5N8QA0t8hrdB3jLuIIIk6auhnTNROG6JXJ1r9Y6zBk0pHLmCjskFxln3JOqwhZzhjS6r6GR8jrXyKaFcDOVT4WcpbT9hc1Vv8Hltxk3-SNqy-gXsLr_XZZHf38PMC1nJITysZLseq9twO8mExlwJHqH96Puuhjm5c06xiHC3o1MO3NhnHbLdFncqFR0GBX4KTfNgc"
  },
  {
    name: "Dr. Sarah Muller",
    role: "Médecin-dentiste SSO — Orthodontie",
    description: "Experte passionnée par l'esthétique du sourire et les soins pédiatriques bienveillants.",
    expertise: "Spécialiste en orthodontie invisible (Invisalign Diamond Provider).",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-ZhRFbnqkncFtljnFuYw75DkKjT1os95zNPYPhGjNa0fekKrMGBMIjVXk_qEhn3Db90T6UBK1B4N88D7vkbhO58vdvAJLLav-sU4mEQieXSQIynjcRdxn1fFjwjc88eONZUiQppoA14kMcPpHon4cFMEFS0K5jHDBfa-57X2FFGCFSc22ZHoKcSWmWDSwK4rIWEE2vXfofrPbe3bATcDCHn3dOIQlunwORkwQZUqj1r_ImXF__QdZY6oD8guT21e77dlsMdl6UyU"
  },
  {
    name: "Dr. Marc Perrin",
    role: "Médecin-dentiste SSO — Esthétique",
    description: "Dédié à la restauration fonctionnelle et naturelle du sourire par les facettes et la céramique.",
    expertise: "Diplômé en esthétique dentaire et prothèse fixe.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfxj7kmX9zJcIu_OrBDF7Dy4pOR1xl0hLIZ7a_6YFnuzMJ7Wjo1zG6zUzV1RiEG4ekUu1mO0G8zaczBvnVB_naaamEMIfVqYfgoZjSxLOn4ixxGCBlxwwAtaC1k62uVRroAgbvj5mSxMBIyKxtD4vk0K0Qfl9vQSVRPVFUN691xxq6nrX1C4wVtdsnI9sOweG7VzORYKixHxCIhb-aKOA2Xg3uLCi2VMc9GBky34osRIpZZUAhq33SpgrqMWOT-brnMXeLqHNTU5c"
  }
];

const staff = [
  { name: "Elodie Bertrand", role: "Assistante Prophylaxie", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2M7bf-JWtS4kaujalu-mC7sB8-z3_9AodCZyPA-vzaq2Mlo_2ndYQSv_HXc8qOQkK8jFHpUu-vBC_j_h9Ax_SJ1-nu8VUiecynUHUfNvLTraEPQgmTx1SApKWLQK4BJx2EW_5aZkJ6R5exmVP940i3UXc4-oBvkNSnHBZhAxbvzpCdeCPUZLM6tQaO_thc-w3dKuBGEwZlUSWz_ctmdRlGbFL1nSxNCH1r0LF_v8xQVwwF_jxPuHF5uD5xFrXnr7pHL-ugfYWw4k" },
  { name: "Claire Durand", role: "Responsable Administrative", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDATlk2FZ3sIxk4YddqJpJBm3DffGk0mB5MjRM-C2BpWj13YJZp5ct5-oPkNpbohIbcO3UYRlabJYo6GnDwJgbFKiqmu-OoJuofJHUM1ppBpx2YaLRPiDFjmI59rt7rFIA82Of7AuW7hDSZaH_Y54yhIXVE74Qk85sa-zGq5SiPTQxr32vloURVAmd3-W_OlVMCbafJiJg6aAGXRFcI06t1DgoWSsnyxB4EZopHmPDtd10rZN0SsnnYg3-GwsRKaWgeT1V7lm53JbE" },
  { name: "Thomas Legrand", role: "Technicien Dentaire", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-VlEBmvSluZnMPhp6jxC9yddVXzv8tFqqxLI90pdEwBpQHUk8NibAaKbGhA5XSwoRxGjs1TUDnX0Njyc8xbgUj3YoqX_L719WowrOBRHCm9JxH2pZYY2WeVbWbyWxjN_WcBIG8jaiK3ciEHnf4XXWmwceu6bbu-07__MWhY3FAIBEPRCK4SxdssACFcpkML73lcuylZ7fmSVpoMkJy_GHmpH6ZxGmblZZpho5w_EkkgQN_uqdkgFM3o98m_k0nMwzj_0ylosqchE" },
  { name: "Sofia Martinez", role: "Assistante Dentaire", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_u2wOKYVXRkX2zb4Kik341wSiNxAowH-OPufMuHM36_bVneHyQmlN2V6Jb7evQ_m6Yoc9LMEhmDNhEMRlOgE3bWJ-lgLYt16AK70ff7zXR0ocpg9RtPcQlXUudOzmwEACz8nn3v76FzEvamuR9umHBAhi5sAirKI85wECcMRWVAqh8AsltLDnVpf8G9D85FNsNLvxzNgj0e6mjCiUttIPKobr8m-QCJUs-XXX1SIsHPEKCTeLZqTww87KwJFKuY9ojlU2S1MeesM" },
];

export const Team: React.FC = () => {
  return (
    <div className="flex flex-col group/design-root overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 px-6 medical-gradient">
        <div className="max-w-[1280px] mx-auto text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-[12px] font-bold tracking-widest text-primary uppercase bg-primary/10 rounded-full">Rencontrez nos experts</span>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-6">
            L'Excellence au service de <br/><span className="text-primary">votre plus beau sourire</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed font-medium">
            Située au cœur de Meyrin à Genève, notre équipe de spécialistes passionnés met son savoir-faire de pointe et sa bienveillance au service de votre santé bucco-dentaire.
          </p>
        </div>
      </section>

      {/* Philosophy / Intro Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIidJBaRIapJUQTyHRTPzGjzfAfJHc2zFq-gWxHHtk3KYBVqHeAZrFKMEfI8ikQDkn8MazD4Cvy1v8zyoyUv5jhayrg84JUh20MrZcCPCyPfZJ16CuuDhiQKVtFoyRm3MI8OdvcwHxz1kBqrXSU46a7UFYwRIUEupe_B3FeELHS2ydPSMbtSRS_irZrZwYCXNHmCErQjGZf7vEg93imi1PV2P5k3QLKIsmo57WpFxueNJDSXkx9SzGHZNaEzVlFr6f08EOM175JVk" 
                alt="Intérieur moderne et épuré d'un cabinet dentaire" 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-2xl hidden lg:block">
              <p className="text-white text-3xl font-black italic">15+</p>
              <p className="text-white/80 text-xs font-bold uppercase tracking-widest">Années d'Expérience</p>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Une approche humaine de la médecine dentaire</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              À la Clinique Dentaire Meyrin, nous croyons que chaque patient est unique. Notre philosophie repose sur l'écoute, la transparence et l'utilisation des technologies les plus avancées pour des soins durables et sans douleur.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-primary shrink-0" />
                <p className="text-sm font-bold text-gray-800">Soins Certifiés SSO</p>
              </div>
              <div className="flex items-start gap-3">
                <Microscope className="text-primary shrink-0" />
                <p className="text-sm font-bold text-gray-800">Technologie Digital 3D</p>
              </div>
              <div className="flex items-start gap-3">
                <Users className="text-primary shrink-0" />
                <p className="text-sm font-bold text-gray-800">Équipe Pluridisciplinaire</p>
              </div>
              <div className="flex items-start gap-3">
                <Leaf className="text-primary shrink-0" />
                <p className="text-sm font-bold text-gray-800">Approche Biocompatible</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-24 px-6 bg-background-light">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div className="max-w-xl">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Nos Médecins-Dentistes</h2>
              <p className="text-gray-600">Nos praticiens hautement qualifiés sont formés aux dernières avancées de la dentisterie moderne pour vous offrir les meilleurs résultats.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {doctors.map((doc, index) => (
              <div key={index} className="group">
                <div className="relative mb-6 overflow-hidden rounded-xl aspect-[3/4]">
                  <img 
                    src={doc.imageUrl} 
                    alt={doc.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105" 
                  />
                  <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="bg-white/95 backdrop-blur-md p-4 rounded-lg shadow-xl">
                      <p className="text-[10px] font-extrabold text-primary uppercase mb-1">Expertise</p>
                      <p className="text-xs text-gray-700 leading-tight">{doc.expertise}</p>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-primary transition-colors">{doc.name}</h3>
                <p className="text-primary font-bold text-sm mb-2">{doc.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{doc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Staff */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Assistantes & Administration</h2>
          <p className="text-gray-600 mb-12 max-w-xl">Le cœur opérationnel de notre clinique, garant de votre confort et du bon déroulement de votre parcours de soins.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {staff.map((member, index) => (
              <div key={index} className="space-y-4">
                <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 shadow-inner">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" 
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{member.name}</h4>
                  <p className="text-xs font-semibold text-primary uppercase">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
           <svg className="size-[400px]" fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
           </svg>
        </div>
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Prêt à retrouver votre plus beau sourire ?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">Notre équipe est prête à vous accueillir pour un bilan complet et personnalisé dans une ambiance sereine.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://onedoc.ch" target="_blank" rel="noreferrer" className="bg-white text-primary font-bold px-10 py-4 rounded-lg shadow-xl hover:bg-gray-100 transition-all">Prendre RDV en ligne</a>
            <a href="tel:+41227820000" className="border-2 border-white/30 text-white font-bold px-10 py-4 rounded-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              <Phone size={20} />
              +41 22 782 00 00
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};