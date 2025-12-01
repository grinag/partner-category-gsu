import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Нужно ли мне приезжать лично?",
    answer: "Нет, в большинстве случаев личное присутствие не требуется. Мы работаем дистанционно со специалистами со всей России. Обмен документами происходит по электронной почте или курьерской службой."
  },
  {
    question: "Какие гарантии вы даете?",
    answer: "Мы гарантируем правильность оформления документов согласно действующему законодательству. В случае отказа по нашей вине (чего еще не случалось), мы вернем деньги или переделаем работу бесплатно. Это прописано в договоре."
  },
  {
    question: "Сколько времени занимает процесс?",
    answer: "Подготовка документов с нашей стороны занимает от 3 до 14 дней, в зависимости от полноты предоставленных вами данных. Рассмотрение документов комиссией обычно занимает от 1 до 3 месяцев согласно регламенту Минздрава."
  },
  {
    question: "Работаете ли вы со средним медперсоналом?",
    answer: "Да, мы помогаем в получении категорий как врачам всех специальностей, так и среднему медицинскому персоналу (медсестры, фельдшеры, акушеры)."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              Часто задаваемые вопросы
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Мы собрали ответы на самые популярные вопросы наших клиентов. Если вы не нашли ответ на свой вопрос, свяжитесь с нами.
            </p>
            <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100">
              <h3 className="font-bold text-xl mb-2">Остались вопросы?</h3>
              <p className="text-slate-600 mb-6">Наши специалисты проконсультируют вас бесплатно.</p>
              <button 
                className="text-primary font-bold flex items-center gap-2 hover:underline"
                onClick={() => window.open('https://wa.me/79220011552', '_blank')}
              >
                Задать вопрос менеджеру →
              </button>
            </div>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b-slate-100">
                <AccordionTrigger className="text-lg font-bold text-slate-900 hover:text-primary text-left py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
