import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { PrivacyPolicyModal } from "@/components/modals/PrivacyPolicyModal";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Введите ваше имя"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  email: z.string().email("Введите корректный email"),
  agreement: z.boolean().refine((val) => val === true, "Необходимо согласие на обработку данных"),
});

export function ContactForm() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      agreement: true,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setIsSubmitted(true);
    toast({
      title: "Заявка отправлена!",
      description: "Мы свяжемся с вами в ближайшее время.",
    });
  }

  return (
    <section id="contacts" className="py-24 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:20px_20px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Left Side: Info */}
          <div className="p-10 md:p-12 bg-slate-900 text-white md:w-2/5 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4">Нужна консультация?</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Оставьте заявку, и наш специалист перезвонит вам, чтобы ответить на все вопросы.
              </p>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Телефон</p>
                <p className="text-xl font-bold">8 (800) 550-40-48</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Email</p>
                <p className="text-lg font-medium">info@gsu-prof.ru</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Адрес</p>
                <p className="text-sm font-medium text-slate-300">г. Тюмень, ул. Мельникайте 112, стр. 3 БЦ «СОЛАРИС»</p>
              </div>
            </div>
          </div>

          {/* Right Side: Form or Success State */}
          <div className="p-10 md:p-12 md:w-3/5 bg-white flex items-center justify-center">
            {isSubmitted ? (
               <div className="flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
                  <div className="size-20 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-6">
                    <CheckCircle2 className="size-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Спасибо за заявку!</h3>
                  <p className="text-slate-600 mb-8">
                    Мы свяжемся с вами в ближайшее время для обсуждения деталей.
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setIsSubmitted(false);
                      form.reset();
                    }}
                  >
                    Отправить ещё одну заявку
                  </Button>
               </div>
            ) : (
              <div className="w-full">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ваше имя</FormLabel>
                          <FormControl>
                            <Input placeholder="Иван Иванов" className="h-12 bg-slate-50 border-slate-200" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Телефон</FormLabel>
                            <FormControl>
                              <Input placeholder="+7 (999) 000-00-00" className="h-12 bg-slate-50 border-slate-200" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="example@mail.ru" className="h-12 bg-slate-50 border-slate-200" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="agreement"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-sm text-slate-500 font-normal">
                              Я согласен на обработку персональных данных и принимаю условия{" "}
                              <PrivacyPolicyModal>
                                <span className="text-primary underline cursor-pointer hover:text-primary/80">
                                  политики конфиденциальности
                                </span>
                              </PrivacyPolicyModal>
                            </FormLabel>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    />

                    <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30">
                      Отправить заявку
                    </Button>
                  </form>
                </Form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
