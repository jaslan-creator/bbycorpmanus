import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Factory, PackageCheck, Tag, Truck, CheckCircle2 } from "lucide-react";

export default function Services() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-secondary py-20 border-b border-border">
        <div className="container">
          <h1 className="text-5xl font-bold mb-6 tracking-tight">Nuestros Servicios</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Soluciones integrales de abastecimiento y fabricación diseñadas para potenciar tu negocio en Latinoamérica.
          </p>
        </div>
      </section>

      {/* Sourcing & Manufacturing */}
      <section className="py-24 bg-background border-b border-border">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary">
                  <Factory className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Sourcing & Fabricación</h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Accedemos a fábricas auditadas en China y Asia, negociamos volúmenes, estandarizamos calidad y gestionamos todo el proceso productivo.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Selección de fábrica",
                  "Negociación y costos",
                  "Desarrollo técnico",
                  "Muestras y aprobaciones",
                  "Producción",
                  "QC durante y al final",
                  "Consolidación",
                  "Documentación completa"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative h-[400px] bg-secondary overflow-hidden border border-border">
              <img 
                src="/images/factory_production.jpg" 
                alt="Manufacturing Process" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Private Label */}
      <section className="py-24 bg-secondary/30 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">
            <div className="order-2 lg:order-1 relative h-[400px] bg-background overflow-hidden border border-border">
              <img 
                src="/images/office_meeting.jpg" 
                alt="Brand Development" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="order-1 lg:order-2 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary">
                  <PackageCheck className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Private Label (OEM/ODM)</h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Creamos tu marca desde cero. Nos encargamos de todo el proceso para que tú solo te preocupes por vender.
              </p>
              
              <Card className="bg-background border-border rounded-none">
                <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {[
                    "Naming",
                    "Branding y empaques",
                    "Desarrollo de producto",
                    "Certificaciones",
                    "Producción",
                    "Control de calidad",
                    "Logística al país destino"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
              
              <div className="inline-block px-4 py-2 bg-primary text-primary-foreground text-sm font-mono font-bold">
                MOQ: 1x20’ por puerto
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* White Label & Distribution */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* White Label */}
            <Card className="h-full border-border hover:border-primary transition-colors rounded-none overflow-hidden group">
              <div className="h-2 bg-primary w-0 group-hover:w-full transition-all duration-500" />
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-secondary flex items-center justify-center text-primary mb-4">
                  <Tag className="w-6 h-6" />
                </div>
                <CardTitle className="text-2xl font-bold">White Label</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Catálogos BBY listos para personalizar en logo, color o empaque.
                </p>
                <p className="text-foreground font-medium">
                  Ideal para distribuir rápido y con bajo costo de desarrollo.
                </p>
              </CardContent>
            </Card>

            {/* Distribution */}
            <Card className="h-full border-border hover:border-primary transition-colors rounded-none overflow-hidden group">
              <div className="h-2 bg-primary w-0 group-hover:w-full transition-all duration-500" />
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-secondary flex items-center justify-center text-primary mb-4">
                  <Truck className="w-6 h-6" />
                </div>
                <CardTitle className="text-2xl font-bold">Distribución desde Panamá</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Para clientes que necesitan rotación rápida o surtido inmediato, contamos con stock en Panamá bajo selectas líneas.
                </p>
                <p className="text-foreground font-medium">
                  Agilidad logística y reducción de tiempos de entrega.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
