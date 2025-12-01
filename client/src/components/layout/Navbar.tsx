import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Услуги", href: "#services" },
    { name: "О нас", href: "#about" },
    { name: "Этапы", href: "#steps" },
    { name: "FAQ", href: "#faq" },
    { name: "Контакты", href: "#contacts" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo area */}
        <Link href="/" className="flex items-center gap-2">
          <div className="size-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg shadow-primary/20">
            K
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg tracking-tight">Категория</span>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Медработникам</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-sm font-bold">
            <Phone className="size-4 text-primary" />
            <span>8 (800) 555-35-35</span>
          </div>
          <Button className="hidden md:inline-flex rounded-full font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
            Заказать звонок
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-8 mt-10">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a 
                      key={link.name} 
                      href={link.href} 
                      className="text-lg font-semibold hover:text-primary transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
                <div className="flex flex-col gap-4 pt-8 border-t">
                  <div className="flex items-center gap-2 font-bold text-lg">
                    <Phone className="size-5 text-primary" />
                    <span>8 (800) 555-35-35</span>
                  </div>
                  <Button className="w-full rounded-full font-bold">
                    Заказать звонок
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
