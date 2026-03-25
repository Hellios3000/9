'use client';
import { Layout, ShoppingCart, Globe, Rocket } from 'lucide-react';

const services = [
  {
    title: 'Landing Page',
    price: 'від $600',
    description: 'Односторінковий сайт з високою конверсією для продажу товару чи послуги.',
    icon: Rocket,
    features: ['Прототипування', 'Унікальний дизайн', 'Мобільна версія', 'Базова SEO-підготовка']
  },
  {
    title: 'Корпоративний сайт',
    price: 'від $1200',
    description: 'Багатосторінковий ресурс для презентації компанії та її можливостей.',
    icon: Globe,
    features: ['Каталог послуг', 'Інтеграція CRM', 'Блог / Новини', 'Розширена аналітика']
  },
  {
    title: 'Інтернет-магазин',
    price: 'від $2000',
    description: 'Повнофункціональний майданчик для онлайн-торгівлі з кошиком та оплатою.',
    icon: ShoppingCart,
    features: ['Система замовлень', 'Платіжні методи', 'Фільтри товарів', 'Синхронізація зі складом']
  },
  {
    title: 'UX/UI Редизайн',
    price: 'від $500',
    description: 'Оновлення зовнішнього вигляду та покращення зручності користування сайтом.',
    icon: Layout,
    features: ['Аудит сайту', 'Оновлення стилю', 'Покращення юзабіліті', 'Адаптація під мобайл']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-secondary sm:text-4xl">
            Послуги нашої <span className="text-primary">вебстудії</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Ми спеціалізуємося на створенні проектів будь-якої складності, використовуючи найсучасніші технології.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-2 group">
              <div className="w-14 h-14 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">{service.title}</h3>
              <div className="text-primary font-bold text-lg mb-4">{service.price}</div>
              <p className="text-gray-500 text-sm mb-6">{service.description}</p>
              <ul className="space-y-3 mb-8">
                {service.features.map((f, i) => (
                  <li key={i} className="text-xs text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}