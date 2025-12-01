import { Check, X } from "lucide-react";

export function Comparison() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Почему выбирают нас?
          </h2>
          <p className="text-lg text-slate-600">
            Сравните наш подход с типичными предложениями на рынке
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm bg-white">
          <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200">
            <div className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider">
              Критерий
            </div>
            <div className="p-6 text-lg font-extrabold text-primary bg-primary/5 border-x border-primary/10">
              Наш подход
            </div>
            <div className="p-6 text-lg font-bold text-slate-700">
              Обычные исполнители
            </div>
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-3 border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
            <div className="p-6 font-semibold text-slate-900 flex items-center">
              Качество отчета
            </div>
            <div className="p-6 bg-primary/5 border-x border-primary/10 flex items-start gap-3">
              <Check className="size-5 text-green-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">
                Индивидуальный отчет на основе ваших реальных данных
              </span>
            </div>
            <div className="p-6 flex items-start gap-3 opacity-70">
              <X className="size-5 text-red-500 shrink-0 mt-0.5" />
              <span className="text-slate-600">
                Шаблонные тексты, одинаковые для всех
              </span>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-3 border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
            <div className="p-6 font-semibold text-slate-900 flex items-center">
              Кто готовит
            </div>
            <div className="p-6 bg-primary/5 border-x border-primary/10 flex items-start gap-3">
              <Check className="size-5 text-green-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">
                Реальные медработники вашей специальности
              </span>
            </div>
            <div className="p-6 flex items-start gap-3 opacity-70">
              <X className="size-5 text-red-500 shrink-0 mt-0.5" />
              <span className="text-slate-600">
                Копирайтеры без медицинского образования
              </span>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-3 border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
            <div className="p-6 font-semibold text-slate-900 flex items-center">
              Сроки
            </div>
            <div className="p-6 bg-primary/5 border-x border-primary/10 flex items-start gap-3">
              <Check className="size-5 text-green-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">Готовность за 3-5 дней</span>
            </div>
            <div className="p-6 flex items-start gap-3 opacity-70">
              <X className="size-5 text-red-500 shrink-0 mt-0.5" />
              <span className="text-slate-600">Недели и месяцы ожидания</span>
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-3 hover:bg-slate-50/50 transition-colors">
            <div className="p-6 font-semibold text-slate-900 flex items-center">
              Правки
            </div>
            <div className="p-6 bg-primary/5 border-x border-primary/10 flex items-start gap-3">
              <Check className="size-5 text-green-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">
                Бесплатно и неограниченно, день-в-день
              </span>
            </div>
            <div className="p-6 flex items-start gap-3 opacity-70">
              <X className="size-5 text-red-500 shrink-0 mt-0.5" />
              <span className="text-slate-600">Долго, со сложностями</span>
            </div>
          </div>
        </div>

        {/* Mobile view fallback (simple cards) */}
        <div className="mt-8 md:hidden space-y-6">
          <p className="text-center text-sm text-slate-500 italic">
            (Полная таблица сравнения доступна на больших экранах)
          </p>
        </div>
      </div>
    </section>
  );
}
