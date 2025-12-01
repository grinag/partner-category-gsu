import { ArrowRight, MessageSquare, FileText, FileEdit, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: MessageSquare,
    title: "Оставляете заявку",
    description: "Заполняете форму или пишете нам в WhatsApp/Telegram",
    color: "border-blue-500 text-blue-500"
  },
  {
    number: "2",
    icon: FileText,
    title: "Передаёте документы",
    description: "Отправляете информацию о себе и необходимые документы",
    color: "border-teal-500 text-teal-500"
  },
  {
    number: "3",
    icon: FileEdit,
    title: "Мы готовим пакет",
    description: "За 3-5 дней готовим полный пакет документов для аттестации",
    color: "border-purple-500 text-purple-500"
  },
  {
    number: "4",
    icon: CheckCircle2,
    title: "Получаете результат",
    description: "Получаете готовые документы и проходите аттестацию",
    color: "border-orange-500 text-orange-500"
  }
];

export function Steps() {
  return (
    <section id="steps" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
           <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-primary text-sm font-bold mb-6">
            Как это работает
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Простой процесс в <span className="text-primary">4 шага</span>
          </h2>
          <p className="text-lg text-slate-600">
            От заявки до готового пакета документов — всё понятно и прозрачно
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 rounded-full -z-0 opacity-20" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group relative z-10">
                <div className={`size-24 rounded-full bg-white border-4 ${step.color} flex items-center justify-center mb-8 shadow-xl shadow-slate-100 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="flex flex-col items-center">
                    <step.icon className={`size-8 ${step.color} mb-1`} />
                    <span className="text-lg font-bold text-slate-400">{step.number}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm max-w-[250px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
