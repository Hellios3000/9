'use client';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLeadStore } from '../store/useLeadStore';

export default function Hero() {
  const { openModal } = useLeadStore();

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl tracking-tight font-extrabold text-secondary sm:text-5xl md:text-6xl">
                Вебстудія повного циклу: <span className="text-primary">Розробка сайтів</span>, що приносять прибуток
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
                Створюємо сучасні лендінги та корпоративні сайти, які перетворюють відвідувачів на клієнтів. Гарантуємо швидкість, SEO-оптимізацію та унікальний дизайн.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:justify-center lg:justify-start">
                <button
                  onClick={openModal}
                  className="flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-primary hover:bg-primary-dark md:py-4 md:text-lg md:px-10 transition-all shadow-lg hover:shadow-primary/30"
                >
                  Обговорити проект
                  <ArrowRight className="ml-2" size={20} />
                </button>
                <a
                  href="#portfolio"
                  className="flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-bold rounded-xl text-secondary bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-all"
                >
                  Дивитись роботи
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-4 sm:justify-center lg:justify-start">
                {['UX/UI Дизайн', 'WordPress / React', 'SEO Оптимізація'].map((item) => (
                  <div key={item} className="flex items-center text-sm font-medium text-gray-600">
                    <CheckCircle2 className="text-green-500 mr-2" size={18} />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative mx-auto w-full rounded-3xl shadow-2xl overflow-hidden"
            >
              <img
                className="w-full"
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426"
                alt="Веб розробка робочий процес"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}