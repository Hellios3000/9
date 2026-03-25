'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2 } from 'lucide-react';
import { useLeadStore } from '../store/useLeadStore';
import { cn } from '../lib/utils';

const schema = z.object({
  name: z.string().min(2, { message: "Ім'я занадто коротке" }),
  phone: z.string().regex(/^\+?[0-9\s]{10,15}$/, { message: "Невірний формат телефону" }),
  service: z.string(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function LeadForm() {
  const { isOpen, closeModal } = useLeadStore();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: 'Landing Page' }
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Lead submitted:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      closeModal();
      reset();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md p-8 relative shadow-2xl">
        <button
          onClick={closeModal}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        {isSuccess ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-2">Дякуємо!</h3>
            <p className="text-gray-500">Ми зателефонуємо вам найближчим часом.</p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-secondary mb-2">Замовити розрахунок</h2>
            <p className="text-gray-500 mb-6">Залиште контакти і наш менеджер зв’яжеться з вами протягом 15 хвилин.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Ваше ім'я</label>
                <input
                  {...register('name')}
                  className={cn(
                    "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all",
                    errors.name ? "border-red-500" : "border-gray-200"
                  )}
                  placeholder="Олександр"
                />
                {errors.name && <span className="text-xs text-red-500 mt-1">{errors.name.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Телефон</label>
                <input
                  {...register('phone')}
                  className={cn(
                    "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all",
                    errors.phone ? "border-red-500" : "border-gray-200"
                  )}
                  placeholder="+38 (0XX) XXX XX XX"
                />
                {errors.phone && <span className="text-xs text-red-500 mt-1">{errors.phone.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Тип сайту</label>
                <select
                  {...register('service')}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary outline-none bg-white transition-all"
                >
                  <option value="Landing Page">Лендінг Пейдж</option>
                  <option value="Corporate">Корпоративний сайт</option>
                  <option value="E-commerce">Інтернет-магазин</option>
                  <option value="Other">Інше</option>
                </select>
              </div>

              <button
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Надіслати запит'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}