import { AlertTriangle, ShieldCheck, Ban, Gavel } from "lucide-react";

export function WarningSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Почему «категория под ключ» больше не работает?
          </h2>
          <p className="text-lg text-slate-600">
            Государство взялось за эту тему всерьёз. Старые схемы покупки категории приводят к реальным проблемам.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="size-12 bg-red-100 rounded-full flex items-center justify-center mb-6 text-red-600">
              <AlertTriangle className="size-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">10-15% проблем</h3>
            <p className="text-slate-600 text-sm">
              Столько медработников, купивших категорию, уже столкнулись с аннулированием и проверками.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="size-12 bg-red-100 rounded-full flex items-center justify-center mb-6 text-red-600">
              <Gavel className="size-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Судебные риски</h3>
            <p className="text-slate-600 text-sm">
              Отстранения от работы и судебные разбирательства стали реальностью для тех, кто рискнул.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="size-12 bg-red-100 rounded-full flex items-center justify-center mb-6 text-red-600">
              <Ban className="size-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Компании исчезают</h3>
            <p className="text-slate-600 text-sm">
              Фирмы, делавшие "под ключ" массово, закрываются, оставляя клиентов с проблемами один на один.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="size-16 bg-primary shrink-0 rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <ShieldCheck className="size-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Наше решение — полностью легальный путь</h3>
            <p className="text-slate-700">
              Мы не "рисуем" категорию. Мы профессионально готовим идеальный пакет документов (90% всей работы), а процедуру аттестации вы проходите сами. Это единственный способ получить категорию официально и спать спокойно.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
