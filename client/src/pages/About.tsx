import { Card, CardContent } from "@/components/ui/card";
import { Check, Globe, Target, Award, Zap, ShieldCheck, Lightbulb, BarChart3, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const values = [
    { name: "Transparencia", icon: ShieldCheck, desc: "Claridad total en costos y procesos." },
    { name: "Eficiencia", icon: Zap, desc: "Optimización constante de la cadena de suministro." },
    { name: "Calidad", icon: Award, desc: "Estándares rigurosos en cada producto." },
    { name: "Innovación", icon: Lightbulb, desc: "Desarrollo continuo de nuevas soluciones." },
    { name: "Precisión operativa", icon: Target, desc: "Ejecución exacta en tiempos y formas." },
    { name: "Crecimiento conjunto", icon: TrendingUp, desc: "Tu éxito es nuestro éxito." },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-secondary py-20 border-b border-border">
        <div className="container">
          <h1 className="text-5xl font-bold mb-6 tracking-tight">Sobre BBY Corp</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Grupo especializado en abastecimiento, fabricación y desarrollo de marcas para el mercado latinoamericano.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Quiénes somos</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  BBY Corp es un grupo especializado en abastecimiento, fabricación y desarrollo de marcas para el mercado latinoamericano. Operamos desde Panamá con presencia directa en Asia, conectando fábricas confiables con distribuidores, cadenas y mayoristas en múltiples países.
                </p>
                <div className="p-6 bg-secondary/30 border-l-4 border-primary">
                  <p className="text-foreground font-medium italic">
                    "Nuestro compromiso es simple: traer capacidad real de fábrica a los mercados emergentes de LATAM con servicios profesionales, procesos eficientes y marcas listas para crecer."
                  </p>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] bg-slate-100 rounded-none overflow-hidden">
              <img 
                src="/images/office_meeting.jpg" 
                alt="BBY Corp Team" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6 p-8 border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Misión</h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                Impulsar el crecimiento de nuestros clientes mediante abastecimiento competitivo, fabricación confiable y un portafolio de marcas diseñado para el canal mayorista latinoamericano.
              </p>
            </div>
            
            <div className="space-y-6 p-8 border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Visión</h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                Convertirnos en el principal grupo de abastecimiento y desarrollo de marcas para Latinoamérica, combinando eficiencia asiática, logística regional y cercanía comercial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">Nuestros Valores</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={value.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 hover:border-primary/50 transition-colors rounded-none">
                  <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary">
                      <value.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold">{value.name}</h3>
                    <p className="text-muted-foreground">{value.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Operation */}
      <section className="py-20 bg-secondary/30 border-t border-border">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">Nuestra Operación Global</h2>
          
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-border z-0"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
              {/* Asia */}
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 bg-background border-2 border-primary rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-primary">ASIA</span>
                </div>
                <div className="bg-background p-8 border border-border shadow-sm w-full h-full">
                  <h3 className="text-xl font-bold mb-4">Fábricas & Desarrollo</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Negociación, desarrollo, control de calidad, certificaciones, producción y consolidación.
                  </p>
                </div>
              </div>

              {/* Panama */}
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 bg-background border-2 border-primary rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-primary">PANAMÁ</span>
                </div>
                <div className="bg-background p-8 border border-border shadow-sm w-full h-full">
                  <h3 className="text-xl font-bold mb-4">Hub Regional</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Centro logístico y comercial para LATAM con despacho rápido y stock inmediato de líneas seleccionadas.
                  </p>
                </div>
              </div>

              {/* LATAM */}
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 bg-background border-2 border-primary rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-primary">LATAM</span>
                </div>
                <div className="bg-background p-8 border border-border shadow-sm w-full h-full">
                  <h3 className="text-xl font-bold mb-4">Mercados</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Representación comercial, soporte mayorista y presencia en múltiples países.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
