import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Аудит документов",
    description: "Проверяем ваши документы на соответствие требованиям Минздрава. Оцениваем шансы на получение категории."
  },
  {
    number: "02",
    title: "Подготовка портфолио",
    description: "Составляем отчет о профессиональной деятельности за последние 3 года. Оформляем аттестационный лист."
  },
  {
    number: "03",
    title: "Подача в комиссию",
    description: "Направляем пакет документов в аттестационную комиссию. Контролируем процесс регистрации."
  },
  {
    number: "04",
    title: "Получение категории",
    description: "Вы успешно проходите тестирование и собеседование (с нашей подготовкой) и получаете приказ о присвоении."
  }
];

export function Steps() {
  return (
    <section id="steps" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Как мы работаем
          </h2>
          <p className="text-lg text-slate-600">
            Простой и понятный путь к повышению вашей квалификации. Берем на себя всю бюрократию.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -z-0" />

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="size-12 rounded-xl bg-primary text-white text-xl font-bold flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {step.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
