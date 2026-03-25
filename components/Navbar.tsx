'use client';
import React from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLeadStore } from '../store/useLeadStore';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { openModal } = useLeadStore();

  const navLinks = [
    { name: 'Послуги', href: '#services' },
    { name: 'Портфоліо', href: '#portfolio' },
    { name: 'Ціни', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-primary">WEBSTUDIO<span className="text-secondary">.UA</span></span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-secondary hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={openModal}
                className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-primary-dark transition-all flex items-center gap-2"
              >
                <PhoneCall size={16} />
                Консультація
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-secondary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-secondary hover:bg-gray-50"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => { openModal(); setIsOpen(false); }}
              className="w-full mt-2 bg-primary text-white px-6 py-3 rounded-md text-base font-semibold"
            >
              Замовити дзвінок
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}