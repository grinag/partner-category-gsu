import { FileText, PenTool, BookOpen, FileOutput } from "lucide-react";

const deliverables = [
  {
    icon: PenTool,
    number: "01",
    title: "Заявление",
    description: "Не просто шаблон, а заявление под вашу конкретную комиссию с правильными реквизитами."
  },
  {
    icon: FileOutput,
    number: "02",
    title: "Аттестационный лист",
    description: "Заполненный по форме вашей региональной комиссии. Характеристика и трудовая деятельность."
  },
  {
    icon: FileText,
    number: "03",
    title: "Отчёт о деятельности",
    description: "Индивидуальный, с анализом показателей, таблицами и диаграммами по приказу 458н."
  },
  {
    icon: BookOpen,
    number: "04",
    title: "Инструкция",
    description: "Подробный гайд: куда подавать, как загружать, ссылка на тренажер и нюансы «внутренней кухни»."
  }
];

export function Deliverables() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
         <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Что вы получите на руки?
          </h2>
          <p className="text-lg text-slate-600">
            Мы готовим полный комплект из 4-х документов, необходимых для прохождения аттестации.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {deliverables.map((item, index) => (
            <div key={index} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-primary/30 hover:shadow-lg transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className="size-12 bg-white rounded-xl flex items-center justify-center text-slate-900 shadow-sm group-hover:text-primary transition-colors">
                  <item.icon className="size-6" />
                </div>
                <span className="text-4xl font-black text-slate-200/60 group-hover:text-primary/20 transition-colors">
                  {item.number}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
