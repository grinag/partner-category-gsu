import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-[#1a1f2e] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="size-10 rounded-lg bg-white text-[#1a1f2e] flex items-center justify-center font-bold text-xl">
                K
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-lg tracking-tight">Категория</span>
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Медработникам</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Помогаем медицинским специалистам официально получить квалификационную категорию. Полное сопровождение от сбора документов до получения удостоверения.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider">Меню</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Главная</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-primary transition-colors">О компании</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors">Услуги и цены</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-primary transition-colors">Вопросы и ответы</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider">Услуги</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Высшая категория</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Первая категория</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Вторая категория</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Срочное оформление</a></li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider">Контакты</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
                <span>г. Москва, ул. Ленина 1, офис 305</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="size-5 text-primary shrink-0" />
                <span>8 (800) 555-35-35</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="size-5 text-primary shrink-0" />
                <span>info@medcategory.ru</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Clock className="size-5 text-primary shrink-0" />
                <span>Пн-Пт: 9:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 Центр Медицинских Категорий. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white transition-colors">Договор оферты</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
