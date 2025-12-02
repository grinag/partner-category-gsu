import { Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const logo = "/assets/logo.png";

  return (
    <footer className="bg-[#1a1f2e] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <img
                src={logo}
                alt="Логотип ГСУ"
                className="h-16 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Помогаем медицинским специалистам официально получить
              квалификационную категорию. Полное сопровождение от сбора
              документов до получения удостоверения.
            </p>

            <div className="flex gap-4 mt-4">
              <Button
                variant="outline"
                size="sm"
                className="bg-transparent text-white border-white/20 hover:bg-green-600 hover:text-white hover:border-green-600 gap-2"
                onClick={() =>
                  window.open("https://wa.me/79220011552", "_blank")
                }
              >
                WhatsApp
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-transparent text-white border-white/20 hover:bg-blue-500 hover:text-white hover:border-blue-500 gap-2"
                onClick={() => window.open("https://t.me/dpo_gsu", "_blank")}
              >
                Telegram
              </Button>
            </div>
          </div>

          {/* Contacts */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider">
              Контакты
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
                <span>г. Тюмень, ул. Мельникайте 112, стр. 3 БЦ «СОЛАРИС»</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="size-5 text-primary shrink-0" />
                <a
                  href="tel:88005504048"
                  className="hover:text-white transition-colors"
                >
                  8 (800) 550-40-48
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="size-5 text-primary shrink-0" />
                <a
                  href="mailto:info@gsu-prof.ru"
                  className="hover:text-white transition-colors"
                >
                  info@gsu-prof.ru
                </a>
              </li>
            </ul>
          </div>

          {/* Menu (Simplified) */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider">Меню</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Главная
                </a>
              </li>
              <li>
                <a
                  href="#stats"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  О нас
                </a>
              </li>
              <li>
                <a
                  href="#steps"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Этапы работы
                </a>
              </li>
              <li>
                <a
                  href="#contacts"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Контакты
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>Все права защищены 2025©</p>
        </div>
      </div>
    </footer>
  );
}
