import { Users, Award, Clock, FileCheck } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "5000+",
    label: "Врачей получили категорию",
    description: "С нашей помощью за 5 лет работы"
  },
  {
    icon: FileCheck,
    value: "100%",
    label: "Гарантия результата",
    description: "Прописана в договоре"
  },
  {
    icon: Clock,
    value: "14 дней",
    label: "Средний срок",
    description: "Подготовки пакета документов"
  },
  {
    icon: Award,
    value: "3 категории",
    label: "Уровни квалификации",
    description: "Высшая, первая, вторая"
  }
];

export function Stats() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="mb-6 p-4 bg-blue-50 rounded-2xl group-hover:bg-primary/10 transition-colors">
                <stat.icon className="size-8 text-primary" />
              </div>
              <h3 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">
                {stat.value}
              </h3>
              <p className="text-lg font-bold text-slate-800 mb-1">
                {stat.label}
              </p>
              <p className="text-sm text-slate-500">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
