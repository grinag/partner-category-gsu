import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@assets/logo-client15-без фона без полей_1764577170528.png";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ContactForm } from "@/components/sections/ContactForm";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Helper function for smooth scrolling
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu if open
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: "Услуги", href: "#services" }, // Assuming #services section exists or we map it to something relevant like steps/deliverables
    { name: "О нас", href: "#stats" },
    { name: "Этапы", href: "#steps" },
    { name: "FAQ", href: "#faq" },
    { name: "Контакты", href: "#contacts" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        {/* Logo area */}
        <Link href="/" className="flex items-center gap-2">
          <img 
            src={logo} 
            alt="Логотип ГСУ" 
            className="h-16 w-auto object-contain" 
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 text-sm font-bold">
            <Phone className="size-4 text-primary" />
            <a href="tel:88005504048" className="hover:text-primary transition-colors">
              8 (800) 550-40-48
            </a>
          </div>
          
          <div className="hidden md:block">
            <Button 
              className="rounded-full font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
              onClick={(e) => {
                 e.preventDefault();
                 document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Заказать звонок
            </Button>
          </div>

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
                      onClick={(e) => scrollToSection(e, link.href)}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
                <div className="flex flex-col gap-4 pt-8 border-t">
                  <div className="flex items-center gap-2 font-bold text-lg">
                    <Phone className="size-5 text-primary" />
                    <a href="tel:88005504048">8 (800) 550-40-48</a>
                  </div>
                  <Button 
                    className="w-full rounded-full font-bold"
                    onClick={() => {
                      setIsOpen(false);
                      document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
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
