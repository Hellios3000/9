'use client';
import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: 'Які терміни розробки сайту?',
    a: 'Терміни залежать від типу проекту. Лендінг розробляється за 7-14 днів, корпоративний сайт - від 21 дня, інтернет-магазин - від 1 місяця.'
  },
  {
    q: 'Чи входить SEO-оптимізація у вартість?',
    a: 'Так, ми проводимо базову SEO-оптимізацію: налаштування мета-тегів, оптимізація швидкості завантаження та структури заголовків.'
  },
  {
    q: 'На яких CMS ви розробляєте сайти?',
    a: 'Ми працюємо з WordPress для швидкого старту, а також розробляємо кастомні рішення на React та Next.js для складних проектів.'
  },
  {
    q: 'Чи можу я сам редагувати контент?',
    a: 'Звичайно! Ми впроваджуємо зручну панель керування, щоб ви могли легко змінювати тексти, фото та ціни без допомоги програміста.'
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-center text-secondary mb-12">
          Часті питання
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-secondary">{faq.q}</span>
                {openIdx === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {openIdx === idx && (
                <div className="p-5 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}