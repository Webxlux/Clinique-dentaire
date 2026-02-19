import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["éclatant", "unique", "précieux", "radieux", "sain"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <section className="relative w-full bg-background-light">
      <div className="max-w-[1440px] mx-auto lg:p-6">
        <div 
            className="relative min-h-[600px] flex flex-col items-start justify-center rounded-none lg:rounded-2xl overflow-hidden px-6 lg:px-20 py-20 bg-cover bg-center shadow-xl"
            style={{
                backgroundImage: `linear-gradient(to right, rgba(0, 31, 61, 0.85) 0%, rgba(0, 31, 61, 0.2) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCO9lv-YX1y1i9qesaxrXc4VdQgomD32mEPwgc-8o9FH0uqy46HakovGTRRIGl7gEfM8nUveMcj6csXVU4f72INz0gpKoZQTH9aElgwt_OFn8Mfr8gOlmGmvqJ6olN4ctYP0WuWRiRDdb5HBzdgryCdfkMAFM_vO1viHiyGsIfKAtjEH1XAFcud7L3YnOgPN9v0HyMYyvZdloTL0gxSOLYI9Wv61WYpZ_5ZQJMqAQI8NvzKFqiloB6tmQkqG4QwlR8t_UuLADX6Os4")`
            }}
        >
          <div className="max-w-[700px] space-y-6 relative z-10">
            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md text-white/90 text-xs font-bold tracking-widest uppercase rounded">
                Genève - Meyrin
            </span>
            
            <h1 className="text-white text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
              L'Excellence au service de <br/>
              <span className="relative flex w-full overflow-hidden pb-2 md:pb-4 pt-1">
                 votre sourire
                <span className="relative flex whitespace-nowrap ml-3 md:ml-4 text-white/80">
                  {titles.map((title, index) => (
                    <motion.span
                      key={index}
                      className="absolute font-bold"
                      initial={{ opacity: 0, y: 40 }}
                      transition={{ type: "spring", stiffness: 50, damping: 20 }}
                      animate={
                        titleNumber === index
                          ? { y: 0, opacity: 1 }
                          : { y: titleNumber > index ? -40 : 40, opacity: 0 }
                      }
                    >
                      {title}
                    </motion.span>
                  ))}
                  <span className="invisible font-bold">éclatant</span>
                </span>
              </span>
            </h1>

            <p className="text-white/90 text-lg lg:text-xl font-normal leading-relaxed max-w-lg">
                Excellence, douceur et innovation technologique. Une prise en charge personnalisée au cœur de Genève pour sublimer votre sourire.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/traitements" className="bg-white text-primary text-base font-bold h-14 px-8 rounded-lg hover:bg-white/90 transition-all flex items-center gap-2">
                    La clinique
                    <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/traitements" className="border border-white/30 text-white backdrop-blur-sm text-base font-bold h-14 px-8 rounded-lg hover:bg-white/10 transition-all flex items-center justify-center">
                    Nos Spécialités
                </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Hero };