import './globals.css';
import type { Metadata } from 'next';
import { websiteSchema, organizationSchema, faqSchema } from '../lib/schema';

export const metadata: Metadata = {
  title: 'Вебстудія - Розробка сайтів та Лендінг Пейдж | Київ, Україна',
  description: 'Професійна вебстудія. Створення високоефективних лендінгів, інтернет-магазинів та корпоративних сайтів під ключ. Збільшуємо продажі через дизайн.',
  keywords: 'вебстудія, розробка сайтів, створення сайтів київ, замовити лендінг, сайт під ключ ціна',
  alternates: {
    canonical: 'https://webstudio-demo.com.ua',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}