import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Calculator as CalculatorIcon } from "lucide-react";

export function Calculator() {
  const [salary, setSalary] = useState([40000]);
  const [category, setCategory] = useState<"second" | "first" | "highest">("highest");

  const rates = {
    second: 0.15,
    first: 0.20,
    highest: 0.30
  };

  const labels = {
    second: "Вторая (15%)",
    first: "Первая (20%)",
    highest: "Высшая (30%)"
  };

  const calculations = useMemo(() => {
    const base = salary[0];
    const rate = rates[category];
    const monthlyIncrease = base * rate;
    const yearlyIncrease = monthlyIncrease * 12;
    const fiveYearIncrease = yearlyIncrease * 5;
    
    return { monthlyIncrease, yearlyIncrease, fiveYearIncrease };
  }, [salary, category]);

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-slate-900 to-slate-900 -z-10" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6">
              <CalculatorIcon className="size-4" />
              <span>Калькулятор выгоды</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
              Посчитайте свою прибыль от категории
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Категория присваивается на 5 лет. Это не просто статус, это прямая финансовая выгода, которая окупает затраты на оформление многократно.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <p className="text-slate-400 text-sm mb-1">За 1 месяц</p>
                <p className="text-2xl font-bold text-green-400">+{calculations.monthlyIncrease.toLocaleString()} ₽</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <p className="text-slate-400 text-sm mb-1">За 1 год</p>
                <p className="text-2xl font-bold text-green-400">+{calculations.yearlyIncrease.toLocaleString()} ₽</p>
              </div>
              <div className="bg-slate-800 rounded-xl p-4 border border-primary/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                <p className="text-slate-400 text-sm mb-1 relative z-10">За 5 лет</p>
                <p className="text-3xl font-bold text-white relative z-10">+{calculations.fiveYearIncrease.toLocaleString()} ₽</p>
              </div>
            </div>
          </div>

          <Card className="bg-white text-slate-900 border-0 shadow-2xl">
            <CardContent className="p-8">
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-end mb-4">
                    <label className="font-bold text-lg">Ваш текущий оклад</label>
                    <span className="text-2xl font-bold text-primary">{salary[0].toLocaleString()} ₽</span>
                  </div>
                  <Slider
                    value={salary}
                    onValueChange={setSalary}
                    max={150000}
                    min={15000}
                    step={1000}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-2">
                    <span>15 000 ₽</span>
                    <span>150 000 ₽</span>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-lg block mb-4">Желаемая категория</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(Object.keys(rates) as Array<keyof typeof rates>).map((key) => (
                      <button
                        key={key}
                        onClick={() => setCategory(key)}
                        className={`p-3 rounded-xl text-sm font-bold transition-all border-2 ${
                          category === key
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-slate-100 hover:border-slate-200 text-slate-600"
                        }`}
                      >
                        {labels[key]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                   <div className="flex items-start gap-3">
                      <TrendingUp className="size-5 text-primary shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-600">
                        При окладе <span className="font-bold text-slate-900">{salary[0].toLocaleString()} ₽</span> и получении <span className="font-bold text-slate-900">{labels[category]}</span> категории, ваша зарплата увеличится на <span className="font-bold text-green-600">{calculations.monthlyIncrease.toLocaleString()} ₽</span> ежемесячно.
                      </p>
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}
