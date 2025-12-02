import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, MapPin, Phone, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: "Inicio", path: "/" },
    { name: "Sobre BBY Corp", path: "/about" },
    { name: "Servicios", path: "/services" },
    { name: "Nuestras Marcas", path: "/brands" },
    { name: "OEM / Private Label", path: "/oem" },
    { name: "Contacto", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Header */}
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-border/10",
          isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
        )} style={{height: '100px'}}
      >
        <div className="container flex items-center justify-between h-full">
          <Link href="/">
            <div className="flex items-center gap-2 z-50 relative cursor-pointer">
              <img 
                src="/images/logo_bby_corp.png" 
                alt="BBY Corp" 
                className="h-10 w-auto object-contain" 
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <div 
                  className={cn(
                    "text-sm font-medium uppercase tracking-wide transition-colors hover:text-primary cursor-pointer",
                    location === item.path ? "text-primary font-bold" : "text-muted-foreground"
                  )}
                >
                  {item.name}
                </div>
              </Link>
            ))}
            <Link href="/contact">
              <Button size="sm" className="rounded-none font-bold uppercase tracking-wider">
                Inicia tu proyecto
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] p-0">
                <div className="flex flex-col h-full bg-background">
                  <div className="p-6 border-b">
                    <img 
                      src="/images/logo_bby_corp.png" 
                      alt="BBY Corp" 
                      className="h-8 w-auto object-contain" 
                    />
                  </div>
                  <nav className="flex-1 flex flex-col p-6 gap-4 overflow-y-auto">
                    {navItems.map((item) => (
                      <Link key={item.path} href={item.path}>
                        <div 
                          className={cn(
                            "text-lg font-medium py-2 border-b border-border/50 transition-colors hover:text-primary cursor-pointer",
                            location === item.path ? "text-primary" : "text-foreground"
                          )}
                        >
                          {item.name}
                        </div>
                      </Link>
                    ))}
                    <div className="mt-8">
                      <Link href="/contact">
                        <Button className="w-full rounded-none font-bold uppercase tracking-wider">
                          Inicia tu proyecto
                        </Button>
                      </Link>
                    </div>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-[80px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground border-t border-border">
        <div className="container py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="space-y-6">
              <img 
                src="/images/logo_bby_corp.png" 
                alt="BBY Corp" 
                className="w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all" style={{width: '100px', height: '100px'}} 
              />
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Grupo multinacional de abastecimiento, fabricación y desarrollo de marcas para LATAM. Conectamos Asia con Latinoamérica a través de Panamá.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-lg font-bold uppercase tracking-wider">Menú Rápido</h4>
              <ul className="space-y-3">
                {navItems.slice(0, 4).map((item) => (
                  <li key={item.path}>
                    <Link href={item.path}>
                      <div className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">
                        {item.name}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-lg font-bold uppercase tracking-wider">Servicios</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/services">
                    <div className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Sourcing & Fabricación</div>
                  </Link>
                </li>
                <li>
                  <Link href="/oem">
                    <div className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Private Label (OEM/ODM)</div>
                  </Link>
                </li>
                <li>
                  <Link href="/services">
                    <div className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">White Label</div>
                  </Link>
                </li>
                <li>
                  <Link href="/services">
                    <div className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Distribución Regional</div>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-6">
              <h4 className="text-lg font-bold uppercase tracking-wider">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm">
                    Hub Logístico: Panamá<br />
                    Operaciones: Asia (China)
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary shrink-0" />
                  <a href="mailto:info@bbycorp.com" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    info@bbycorp.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-muted-foreground text-sm">
                    +507 1234-5678
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border/50 py-6 bg-background/50">
          <div className="container flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} BBY Corp. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-primary transition-colors">Términos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
