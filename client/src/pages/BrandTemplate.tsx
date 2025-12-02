import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Helmet } from "react-helmet";

interface BrandPageProps {
  brand: {
    name: string;
    logo: string;
    metaTitle: string;
    metaDesc: string;
    h1: string;
    h2: string[];
    copy: string;
    color?: string;
  };
}

export default function BrandTemplate({ brand }: BrandPageProps) {
  return (
    <div className="flex flex-col w-full">
      <Helmet>
        <title>{brand.metaTitle}</title>
        <meta name="description" content={brand.metaDesc} />
      </Helmet>

      {/* Brand Hero */}
      <section className="bg-secondary py-20 border-b border-border">
        <div className="container">
          <div className="mb-8">
            <Link href="/brands">
              <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary group">
                <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Volver a Marcas
              </Button>
            </Link>
          </div>
          
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3 bg-white p-8 border border-border shadow-sm flex items-center justify-center h-64">
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="max-h-full max-w-full object-contain" 
              />
            </div>
            <div className="w-full md:w-2/3 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{brand.h1}</h1>
              <div className="flex flex-wrap gap-3">
                {brand.h2.map((subtitle, i) => (
                  <div key={i} className="flex items-center gap-2 bg-background border border-border px-4 py-2 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    {subtitle}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-background">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-p:text-muted-foreground prose-p:leading-relaxed">
            {brand.copy.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          
          <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row gap-6 items-center justify-between bg-secondary/30 p-8">
            <div>
              <h3 className="text-xl font-bold mb-2">¿Interesado en {brand.name}?</h3>
              <p className="text-muted-foreground">Solicita el catálogo completo o cotización.</p>
            </div>
            <Link href="/contact">
              <Button size="lg" className="rounded-none font-bold uppercase tracking-wider">
                Contactar Ventas
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
