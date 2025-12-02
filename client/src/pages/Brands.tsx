import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Brands() {
  const brands = [
    { 
      name: "BBY School", 
      logo: "/images/logo_bby_school.png", 
      path: "/brands/school", 
      desc: "Portafolio completo de artículos escolares y papelería para distribuidores, librerías y cadenas retail." 
    },
    { 
      name: "BBY Hobby", 
      logo: "/images/logo_bby_hobby.png", 
      path: "/brands/hobby", 
      desc: "Materiales de manualidades y DIY con variedad y excelente rotación." 
    },
    { 
      name: "BBY Home", 
      logo: "/images/logo_bby_home.png", 
      path: "/brands/home", 
      desc: "Productos prácticos de hogar, cocina y organización para supermercados y distribuidores." 
    },
    { 
      name: "BBY Office", 
      logo: "/images/logo_bby_office.png", 
      path: "/brands/office", 
      desc: "Suministros de oficina e institucional para empresas y distribuidores." 
    },
    { 
      name: "BBY Tools", 
      logo: "/images/logo_bby_tools.png", 
      path: "/brands/tools", 
      desc: "Herramientas livianas y DIY para ferreterías y distribuidores multipropósito." 
    },
    { 
      name: "BBY Toys", 
      logo: "/images/logo_bby_toys.png", 
      path: "/brands/toys", 
      desc: "Juguetes educativos, creativos y seguros para cadenas y tiendas infantiles." 
    },
    { 
      name: "Bambary", 
      logo: "/images/logo_bambary.png", 
      path: "/brands/bambary", 
      desc: "Marca premium de papelería y manualidades del grupo BBY Corp." 
    },
    { 
      name: "BBY OEM", 
      logo: "/images/logo_bby_corp.png", 
      path: "/oem", 
      desc: "Unidad de Private Label para desarrollo de marcas propias." 
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10" />
        <div className="container relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Nuestras Marcas</h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl font-light">
            Un portafolio multicategoría diseñado para el canal mayorista latinoamericano.
          </p>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {brands.map((brand) => (
              <Link key={brand.name} href={brand.path}>
                <div className="group h-full block cursor-pointer">
                  <Card className="h-full border-border hover:border-primary transition-all duration-300 hover:shadow-lg rounded-none overflow-hidden flex flex-col">
                    <div className="h-48 bg-white flex items-center justify-center p-8 border-b border-border/50">
                      <img 
                        src={brand.logo} 
                        alt={brand.name} 
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110" 
                      />
                    </div>
                    <CardContent className="p-8 flex-1 flex flex-col justify-between bg-background">
                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{brand.name}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {brand.desc}
                        </p>
                      </div>
                      <div className="pt-8 mt-auto">
                        <Button variant="link" className="p-0 h-auto font-bold text-primary group-hover:text-primary/80">
                          Ver más <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
