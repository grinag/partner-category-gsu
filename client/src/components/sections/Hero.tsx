import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ArrowRight } from "lucide-react";
import doctorHero from "@assets/generated_images/professional_female_doctor_smiling_in_a_bright_modern_clinic.png";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white py-12 lg:py-24">
      {/* Background Abstract Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent blur-3xl -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <Badge className="bg-blue-100 text-primary hover:bg-blue-100 px-4 py-1.5 text-sm font-semibold rounded-full">
              Официально и легально
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Получите категорию <span className="text-primary">легально</span> и без стресса
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-600 leading-relaxed">
              Мы берем на себя 90% всей рутины. Готовим полный пакет документов для получения квалификационной категории за 3-5 дней.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="h-14 px-8 rounded-full text-lg font-bold shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all"
                onClick={() => document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Бесплатная консультация
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="h-14 px-8 rounded-full text-lg font-bold border-2"
                onClick={() => document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Узнать стоимость
              </Button>
            </div>

            <div className="pt-8 flex items-center gap-8 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-primary" />
                <span>100% легально</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-primary" />
                <span>Оплата за результат</span>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 border-4 border-white">
              <img 
                src={doctorHero} 
                alt="Professional Doctor" 
                className="w-full h-auto object-cover"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur p-4 rounded-2xl shadow-lg flex items-center gap-4 max-w-[260px]">
                <div className="size-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
                  98%
                </div>
                <div>
                  <p className="font-bold text-slate-900">Успешных кейсов</p>
                  <p className="text-xs text-slate-500">Врачи получают категорию с первой попытки</p>
                </div>
              </div>
            </div>

            {/* Decorative Elements behind image */}
            <div className="absolute -top-8 -right-8 size-32 bg-yellow-400/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-8 -left-8 size-40 bg-primary/20 rounded-full blur-2xl -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
