'use client';
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import { motion } from 'framer-motion';
import { Star, Zap, Users, BarChart } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />

      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[ 
              { val: '200+', label: 'Проектів' }, 
              { val: '5 років', label: 'Досвіду' },
              { val: '98%', label: 'Задоволених клієнтів' },
              { val: '24/7', label: 'Підтримка' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-primary mb-1">{stat.val}</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Services />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6">Чому обирають нашу <span className="text-primary">вебстудію?</span></h2>
              <div className="space-y-6">
                <FeatureItem 
                  icon={<Zap className="text-yellow-500" />} 
                  title="Швидкість завантаження" 
                  desc="Наші сайти отримують 90+ балів у Google PageSpeed. Це критично для SEO та конверсії."
                />
                <FeatureItem 
                  icon={<Star className="text-orange-500" />} 
                  title="Унікальний Дизайн" 
                  desc="Ніяких шаблонів. Кожен піксель малюється під ваші потреби та цільову аудиторію."
                />
                <FeatureItem 
                  icon={<BarChart className="text-blue-500" />} 
                  title="Маркетинговий підхід" 
                  desc="Ми не просто малюємо картинки, ми створюємо інструмент для продажу ваших послуг."
                />
              </div>
            </div>
            <div className="flex-1 bg-gray-100 rounded-3xl p-8 lg:p-12">
              <div className="bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=100&h=100" alt="client" />
                  </div>
                  <div>
                    <div className="font-bold">Михайло Костенко</div>
                    <div className="text-xs text-gray-500 italic">Засновник EcoFood</div>
                  </div>
                </div>
                <p className="text-gray-600 italic">\"Замовляли розробку інтернет-магазину. Результат перевершив очікування. Продажі зросли на 40% вже в перший місяць після запуску. Рекомендую!\"</p>
                <div className="flex text-yellow-400 mt-4">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ />

      <Footer />
      <LeadForm />
    </main>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 p-2 bg-gray-50 rounded-lg">{icon}</div>
      <div>
        <h4 className="font-bold text-lg mb-1">{title}</h4>
        <p className="text-gray-500">{desc}</p>
      </div>
    </div>
  );
}