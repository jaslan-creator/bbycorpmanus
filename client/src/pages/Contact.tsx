import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Mensaje enviado correctamente. Nos pondremos en contacto pronto.");
      // Reset form logic would go here
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-secondary py-20 border-b border-border">
        <div className="container">
          <h1 className="text-5xl font-bold mb-6 tracking-tight">Contacto</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Estamos listos para ayudarte a crecer. Cuéntanos qué necesitas y nuestro equipo te contactará.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold">Envíanos un mensaje</h2>
                <p className="text-muted-foreground">
                  Ayúdanos a planificar tu próximo proyecto de abastecimiento, marca o producción.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre</Label>
                    <Input id="name" placeholder="Tu nombre completo" required className="rounded-none" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Empresa</Label>
                    <Input id="company" placeholder="Nombre de tu empresa" required className="rounded-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="role">Cargo</Label>
                    <Input id="role" placeholder="Tu cargo" className="rounded-none" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">País</Label>
                    <Input id="country" placeholder="País de operación" required className="rounded-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="tu@email.com" required className="rounded-none" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono / WhatsApp</Label>
                    <Input id="phone" placeholder="+507 ..." className="rounded-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Categoría de interés</Label>
                  <Select>
                    <SelectTrigger className="rounded-none">
                      <SelectValue placeholder="Selecciona una categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="school">BBY School</SelectItem>
                      <SelectItem value="hobby">BBY Hobby</SelectItem>
                      <SelectItem value="home">BBY Home</SelectItem>
                      <SelectItem value="office">BBY Office</SelectItem>
                      <SelectItem value="tools">BBY Tools</SelectItem>
                      <SelectItem value="toys">BBY Toys</SelectItem>
                      <SelectItem value="bambary">Bambary</SelectItem>
                      <SelectItem value="oem">OEM / Private Label</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Cuéntanos más sobre tu proyecto o necesidades..." 
                    className="min-h-[150px] rounded-none" 
                    required 
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full sm:w-auto rounded-none font-bold uppercase tracking-wider"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                  {!isSubmitting && <Send className="ml-2 w-4 h-4" />}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-slate-900 text-white p-10 space-y-8 h-full">
                <h3 className="text-2xl font-bold border-b border-white/20 pb-4">Información de Contacto</h3>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/20 flex items-center justify-center shrink-0 border border-primary/50">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Ubicaciones</h4>
                      <p className="text-slate-300 mb-2">
                        <strong className="text-white">Panamá (Hub Logístico):</strong><br />
                        Parque Logístico, Ciudad de Panamá
                      </p>
                      <p className="text-slate-300">
                        <strong className="text-white">Asia (Operaciones):</strong><br />
                        Guangzhou / Ningbo / Shanghai
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/20 flex items-center justify-center shrink-0 border border-primary/50">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email</h4>
                      <a href="mailto:info@bbycorp.com" className="text-slate-300 hover:text-white transition-colors">
                        info@bbycorp.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/20 flex items-center justify-center shrink-0 border border-primary/50">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Teléfono</h4>
                      <p className="text-slate-300">
                        +507 1234-5678
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-white/20">
                  <p className="text-slate-400 text-sm italic">
                    "Conectamos fábricas confiables con distribuidores en múltiples países."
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
