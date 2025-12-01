import { CheckCircle2, FileText, UserCheck, BarChart3, PenTool, Layout, FileType, ScrollText, BrainCircuit, Laptop } from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Аудит документов и стажа",
    description: "Досконально проверяем ваши документы на соответствие требованиям для желаемой категории."
  },
  {
    icon: FileText,
    title: "Уникальный отчет",
    description: "Пишем индивидуальный отчет на основе ваших реальных данных, а не шаблонные фразы."
  },
  {
    icon: FileType,
    title: "Сложные случаи",
    description: "Готовим дополнительные отчеты, если у вас было несколько мест работы в отчетный период."
  },
  {
    icon: Layout,
    title: "Идеальное оформление",
    description: "Соблюдаем все требования по шрифтам, отступам и полям согласно стандартам."
  },
  {
    icon: BarChart3,
    title: "Аналитика и графики",
    description: "Включаем в отчет полную аналитику вашей деятельности с таблицами и диаграммами."
  },
  {
    icon: ScrollText,
    title: "Приказ 458н",
    description: "Полное соответствие приказу от 31.08.2023 и требованиям конкретной комиссии."
  },
  {
    icon: PenTool,
    title: "Заявление за вас",
    description: "Берем на себя заполнение всех необходимых заявлений со всеми реквизитами."
  },
  {
    icon: FileText,
    title: "Аттестационный лист",
    description: "Правильно оформляем аттестационный лист по всем бюрократическим правилам."
  },
  {
    icon: BrainCircuit,
    title: "Алгоритм подготовки",
    description: "Даем понятную инструкцию, как подготовиться к самой процедуре аттестации."
  },
  {
    icon: Laptop,
    title: "Тренажер тестирования",
    description: "Предоставляем доступ к тренажеру для пробного прохождения тестов."
  }
];

export function DetailedFeatures() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Берем на себя 90% рутины
          </h2>
          <p className="text-lg text-slate-600">
            Вам не нужно читать приказы и разбираться в оформлении. Мы делаем всю бумажную работу.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-4 group">
              <div className="shrink-0 size-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <feature.icon className="size-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2 text-lg">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
          
          {/* Bonus Block */}
          <div className="md:col-span-2 lg:col-span-2 bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-6 flex items-start gap-4 border border-primary/20">
             <div className="shrink-0 size-12 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <CheckCircle2 className="size-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2 text-lg">Бонус: Бесплатные правки без ограничений</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  Если руководитель скажет что-то исправить — мы вносим изменения бесплатно и неограниченное количество раз. До полного утверждения.
                </p>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
