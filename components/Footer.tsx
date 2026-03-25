'use client';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <span className="text-2xl font-bold text-primary">WEBSTUDIO<span className="text-white">.UA</span></span>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Створюємо діджитал-рішення для бізнесу з 2018 року. Понад 200 успішних проектів по всій Україні та Європі.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Швидкі посилання</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Головна</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Послуги</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Портфоліо</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Ціни</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Послуги</h4>
            <ul className="space-y-4 text-gray-400">
              <li>Розробка Лендінгів</li>
              <li>Інтернет-магазини</li>
              <li>Корпоративні сайти</li>
              <li>SEO Просування</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Контакти</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <Phone size={18} className="text-primary" />
                <a href="tel:+380990000000" className="hover:text-white transition-colors">+38 (099) 000 00 00</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={18} className="text-primary" />
                <a href="mailto:info@webstudio.ua" className="hover:text-white transition-colors">info@webstudio.ua</a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={18} className="text-primary mt-1" />
                <span>м. Київ, вул. Хрещатик, 1</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} WebStudio UA. Всі права захищені.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Політика конфіденційності</a>
            <a href="#" className="hover:text-white transition-colors">Публічна оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}