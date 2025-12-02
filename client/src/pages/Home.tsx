import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Globe2, Package, Ship, Factory, Users } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const brands = [
    { name: "BBY School", logo: "/images/logo_bby_school.png", path: "/brands/school", desc: "Escolar & papelería" },
    { name: "BBY Hobby", logo: "/images/logo_bby_hobby.png", path: "/brands/hobby", desc: "Manualidades & DIY" },
    { name: "BBY Home", logo: "/images/logo_bby_home.png", path: "/brands/home", desc: "Hogar & organización" },
    { name: "BBY Office", logo: "/images/logo_bby_office.png", path: "/brands/office", desc: "Oficina B2B" },
    { name: "BBY Tools", logo: "/images/logo_bby_tools.png", path: "/brands/tools", desc: "Ferretería ligera" },
    { name: "BBY Toys", logo: "/images/logo_bby_toys.png", path: "/brands/toys", desc: "Juguetes educativos" },
    { name: "Bambary", logo: "/images/logo_bambary.png", path: "/brands/bambary", desc: "Marca premium" },
    { name: "BBY OEM", logo: "/images/logo_bby_corp.png", path: "/oem", desc: "Private Label" },
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero_logistics.jpg" 
            alt="Global Logistics Hub" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent" />
        </div>
        
        <div className="container relative z-10 pt-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-3xl space-y-8"
          >
            <div className="inline-block px-3 py-1 border border-white/20 bg-white/5 backdrop-blur-sm text-xs font-mono tracking-widest uppercase mb-4">
              Global Factories. Real Brands.
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              BBY Corp
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-2xl">
              Desarrollamos, fabricamos y distribuimos marcas para Latinoamérica, con capacidad en Asia, logística en Panamá y un portafolio multimarca listo para crecer tu negocio.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/contact">
                <Button size="lg" className="rounded-none text-base px-8 py-6 bg-primary hover:bg-primary/90 text-white border-none">
                  Inicia tu proyecto
                </Button>
              </Link>
              <Link href="/brands">
                <Button variant="outline" size="lg" className="rounded-none text-base px-8 py-6 border-white/30 text-white hover:bg-white/10 hover:text-white bg-transparent backdrop-blur-sm">
                  Conoce nuestras marcas
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-border" />
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="space-y-8"
            >
              <h2 className="text-4xl font-bold tracking-tight">Quiénes somos</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  BBY Corp es un grupo multinacional de abastecimiento, desarrollo de productos y fabricación con operación directa en Asia y base estratégica en Panamá.
                </p>
                <p>
                  Conectamos a distribuidores, cadenas y mayoristas de Latinoamérica con fábricas confiables, marcas listas para crecer y soluciones OEM/Private Label adaptadas a sus mercados.
                </p>
                <div className="pl-6 border-l-2 border-primary">
                  <p className="text-foreground font-medium text-xl italic">
                    "Nuestro enfoque es simple: más competitividad, más eficiencia y más capacidad para transformar tu cadena de suministro."
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] bg-secondary overflow-hidden"
            >
              <img 
                src="/images/global_connection.jpg" 
                alt="Global Connection Map" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Do Section - 3 Columns */}
      <section className="py-24 bg-secondary/30 border-y border-border">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Qué hacemos</h2>
            <p className="text-muted-foreground">Soluciones integrales para el comercio global</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1 */}
            <Card className="bg-background border-border/50 hover:border-primary/50 transition-colors duration-300 rounded-none h-full">
              <CardContent className="p-8 space-y-6">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Factory className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Fabricación & Sourcing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Acceso directo a fábricas auditadas en Asia. Negociación, desarrollo técnico, control de calidad y consolidación por puerto.
                </p>
                <div className="pt-4 border-t border-border/50">
                  <span className="text-sm font-mono text-primary font-medium">MOQ: 1 contenedor 20’’</span>
                </div>
              </CardContent>
            </Card>

            {/* Column 2 */}
            <Card className="bg-background border-border/50 hover:border-primary/50 transition-colors duration-300 rounded-none h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 -mr-8 -mt-8 rounded-full" />
              <CardContent className="p-8 space-y-6">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Marcas Propias Multicategoría</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Portafolio completo para distribuidores y cadenas: escolar, manualidades, hogar, oficina, ferretería ligera, juguetes educativos y línea premium.
                </p>
              </CardContent>
            </Card>

            {/* Column 3 */}
            <Card className="bg-background border-border/50 hover:border-primary/50 transition-colors duration-300 rounded-none h-full">
              <CardContent className="p-8 space-y-6">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Private Label (OEM/ODM)</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Creamos marcas completas para clientes B2B: branding, empaques, producción, QC y logística.
                </p>
                <div className="pt-4 border-t border-border/50">
                  <span className="text-sm font-mono text-primary font-medium">Tu marca, nuestra fábrica.</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Brands Section */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold mb-6">Nuestras marcas</h2>
              <p className="text-xl text-muted-foreground">
                Explora nuestras marcas desarrolladas para atender las principales categorías del retail latinoamericano.
              </p>
            </div>
            <Link href="/brands">
              <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white group">
                Ver todas las marcas <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {brands.map((brand) => (
              <motion.div key={brand.name} variants={fadeIn}>
                <Link href={brand.path}>
                  <div className="group block h-full cursor-pointer">
                    <Card className="h-full rounded-none border-border hover:border-primary transition-all duration-300 hover:shadow-lg overflow-hidden">
                      <CardContent className="p-6 flex flex-col items-center justify-center h-full gap-4 text-center">
                        <div className="h-24 w-full flex items-center justify-center p-2 bg-white">
                          <img 
                            src={brand.logo} 
                            alt={brand.name} 
                            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                          />
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{brand.name}</h4>
                          <p className="text-sm text-muted-foreground">{brand.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Model Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] bg-repeat opacity-10" />
        </div>
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold">Nuestro Modelo<br /><span className="text-primary">Asia → Panamá → LATAM</span></h2>
              <p className="text-xl text-slate-300 font-light">
                Operamos donde están las fábricas y donde está el mercado.
              </p>
              
              <div className="space-y-8 pt-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                    <Factory className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">En Asia</h3>
                    <p className="text-slate-400">Negociamos, producimos, inspeccionamos y consolidamos.</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                    <Ship className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">En Panamá</h3>
                    <p className="text-slate-400">Centralizamos logística, inventarios y despacho rápido.</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                    <Globe2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">En LATAM</h3>
                    <p className="text-slate-400">Acompañamos comercialmente a distribuidores y cadenas en múltiples países.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-none overflow-hidden border border-white/10">
              <img 
                src="/images/factory_production.jpg" 
                alt="Factory Production" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/5 backdrop-blur-md border border-white/10">
                <h4 className="text-lg font-bold mb-2">Control Total</h4>
                <p className="text-sm text-slate-300">Desde la línea de producción hasta tu bodega, mantenemos estándares rigurosos de calidad y eficiencia.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us & Clients */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Why Different */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Por qué trabajamos diferente</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Precios directos de fábrica",
                  "Control de calidad en origen",
                  "Productos con demanda real",
                  "Portafolio escalable por categoría",
                  "Private Label listo para lanzar",
                  "Stock inmediato según línea",
                  "Soporte comercial local",
                  "Operación multinivel"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 p-3 border border-border/50 hover:border-primary/30 transition-colors bg-secondary/20">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ideal Clients */}
            <div className="bg-secondary/30 p-10 border border-border">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Users className="w-6 h-6 text-primary" />
                Clientes ideales
              </h3>
              <p className="text-muted-foreground mb-6">Trabajamos estratégicamente con:</p>
              <div className="space-y-4">
                {[
                  "Distribuidores mayoristas",
                  "Cadenas retail",
                  "Supermercados",
                  "Importadores / wholesalers",
                  "Empresas que quieren su propia marca"
                ].map((client, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0">
                    <span className="font-medium">{client}</span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground/50" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/office_meeting.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="container relative z-10 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
            ¿Listo para abastecer tu negocio con más eficiencia?
          </h2>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="rounded-none text-lg px-10 py-8 font-bold uppercase tracking-wider shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
              Habla con nuestro equipo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
