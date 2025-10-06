import { Timeline } from "@/components/timeline"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Image from "next/image"
import { Quote } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="gradient-radial py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-[family-name:var(--font-space-grotesk)]">
            Джон Винсент Атанасов
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">Бащата на електронното изчисляване</p>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            Живот и наследство
          </h2>
          <Timeline />
        </div>
      </section>

      {/* How the ABC Computer Worked */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-graphite/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            Как работеше компютърът ABC
          </h2>
          <Tabs defaultValue="hardware" className="w-full">
            <TabsList className="grid w-full grid-cols-3 glass border-white/15 mb-8">
              <TabsTrigger value="hardware" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                Хардуер
              </TabsTrigger>
              <TabsTrigger value="logic" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                Логика
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                История
              </TabsTrigger>
            </TabsList>
            <TabsContent value="hardware">
              <Card className="glass border-white/15 p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4 font-[family-name:var(--font-space-grotesk)]">
                      Физически компоненти
                    </h3>
                    <ul className="space-y-4 text-white/80">
                      <li className="flex gap-3">
                        <span className="text-secondary">•</span>
                        <span>
                          <strong className="text-white">Вакуумни лампи:</strong> Използвани за електронно превключване и изчисления
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-secondary">•</span>
                        <span>
                          <strong className="text-white">Кондензаторен барабан:</strong> Въртящ се барабан за съхранение на памет
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-secondary">•</span>
                        <span>
                          <strong className="text-white">Бинарна система:</strong> Първият компютър, който използва двоични цифри (0 и 1)
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-secondary">•</span>
                        <span>
                          <strong className="text-white">Електронни превключватели:</strong> 300 вакуумни лампи за логически операции
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative h-[300px] rounded-xl overflow-hidden glass">
                    <Image
                      src="/vintage-vacuum-tubes-and-electronic-components-o.jpg"
                      alt="Компоненти на компютъра ABC"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </Card>
            </TabsContent>
            <TabsContent value="logic">
              <Card className="glass border-white/15 p-8">
                <h3 className="text-2xl font-bold text-white mb-6 font-[family-name:var(--font-space-grotesk)]">
                  Бинарна логическа система
                </h3>
                <div className="space-y-6 text-white/80">
                  <p className="leading-relaxed">
                    Компютърът ABC беше революционен в използването на двоична аритметика. За разлика от предишните механични калкулатори, които използваха десетични системи, Атанасов осъзна, че електронните вериги естествено работят в две състояния: включено или изключено.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="glass p-6 rounded-xl border-white/15">
                      <h4 className="text-lg font-bold text-white mb-3">Ключови иновации</h4>
                      <ul className="space-y-2 text-sm">
                        <li>✓ Бинарна система</li>
                        <li>✓ Електронно превключване</li>
                        <li>✓ Регеративна памет</li>
                        <li>✓ Паралелна обработка</li>
                      </ul>
                    </div>
                    <div className="glass p-6 rounded-xl border-white/15">
                      <h4 className="text-lg font-bold text-white mb-3">Възможности</h4>
                      <ul className="space-y-2 text-sm">
                        <li>✓ Решаване на линейни уравнения</li>
                        <li>✓ 29 едновременни уравнения</li>
                        <li>✓ Електронна скорост на изчисление</li>
                        <li>✓ Автоматизирана работа</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
            <TabsContent value="history">
              <Card className="glass border-white/15 p-8">
                <h3 className="text-2xl font-bold text-white mb-6 font-[family-name:var(--font-space-grotesk)]">
                  История на разработката
                </h3>
                <div className="space-y-6 text-white/80 leading-relaxed">
                  <p>
                    През 1937 г., докато работи в Държавния колеж на Айова, Джон Атанасов получава идеята за електронен компютър по време на дълго зимно пътуване. Разочарован от ограниченията на механичните калкулатори, той си представя машина, която може да решава системи от линейни уравнения електронно.
                  </p>
                  <p>
                    С помощта на дипломанта Клифърд Бери, Атанасов започва изграждането на компютъра ABC през 1939 г. Проектът е финансиран с грант от 650 долара от Държавния колеж на Айова. До 1942 г. те създават работещ прототип, но Втората световна война прекъсва развитието.
                  </p>
                  <p>
                    Значението на компютъра ABC не е напълно признато до 1973 г., когато федерален съд постановява, че Атанасов е изобретателят на първия електронен цифров компютър, предхождайки по-известния ENIAC с няколко години.
                  </p>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      {/* Quotes & Legacy */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            Цитати и наследство
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote:
                  "Опитвах се да реша проблем и просто продължавах да работя върху него. Не мислех за това да направя история.",
                context: "За изобретяването на компютъра ABC",
              },
              {
                quote:
                  "Идеята дойде при мен една вечер, докато шофирах. Изведнъж имах визия как да изградя електронен компютър.",
                context: "Описвайки своя еврейски момент през 1937 г.",
              },
              {
                quote:
                  "Бинарната аритметика беше ключът. Електронните вериги естествено работят в две състояния, което прави бинарната система перфектна.",
                context: "За избора на бинарна система вместо десетична",
              },
              {
                quote:
                  "Исках да създам машина, която да мисли по-бързо от всеки човек, за да решава проблеми, които преди това бяха невъзможни.",
                context: "Неговата визия за компютрите",
              },
            ].map((item, index) => (
              <Card key={index} className="glass glass-hover border-white/15 p-8">
                <Quote className="h-8 w-8 text-secondary mb-4" />
                <blockquote className="text-lg text-white mb-4 leading-relaxed italic">&quot;{item.quote}&quot;</blockquote>
                <p className="text-sm text-white/60">— {item.context}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Myths & Facts */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-graphite/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            Митове и факти
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="glass border-white/15 rounded-xl px-6">
              <AccordionTrigger className="text-white hover:text-secondary">
                Беше ли ENIAC първият електронен компютър?
              </AccordionTrigger>
              <AccordionContent className="text-white/80">
                Не. Въпреки че ENIAC (1945) е по-известен, компютърът ABC (1939-1942) беше първият електронен цифров компютър. Федерален съдебен процес през 1973 г. потвърди приоритета на Атанасов при изобретяването.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="glass border-white/15 rounded-xl px-6">
              <AccordionTrigger className="text-white hover:text-secondary">
                Патентова ли Атанасов своето изобретение?
              </AccordionTrigger>
              <AccordionContent className="text-white/80">
                За съжаление, не. Държавният колеж на Айова не подаде патентна заявка, а Втората световна война прекъсна проекта. Това доведе до десетилетия правни битки за патенти на компютри.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="glass border-white/15 rounded-xl px-6">
              <AccordionTrigger className="text-white hover:text-secondary">Атанасов беше ли българин?</AccordionTrigger>
              <AccordionContent className="text-white/80">
                Атанасов е роден в Съединените щати, но баща му, Иван Атанасов, е бил български имигрант. Джон поддържа силни връзки с българското си наследство през целия си живот.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="glass border-white/15 rounded-xl px-6">
              <AccordionTrigger className="text-white hover:text-secondary">
                Влияе ли компютърът ABC на модерните компютри?
              </AccordionTrigger>
              <AccordionContent className="text-white/80">
                Абсолютно. Компютърът ABC въведе фундаментални концепции, използвани и днес: бинарна аритметика, електронно превключване, регеративна памет и паралелна обработка. Тези иновации са основата на всички модерни компютри.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            Историческа галерия
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                src: "/john-atanasoff-working-at-desk-with-blueprints-194.jpg",
                caption: "Атанасов на работа, 1940-те",
              },
              {
                src: "/abc-computer-replica-showing-vacuum-tubes-and-cap.jpg",
                caption: "Реплика на компютъра ABC",
              },
              {
                src: "/iowa-state-university-laboratory-1940s-with-early.jpg",
                caption: "Лаборатория на Айова Стейт, 1940-те",
              },
            ].map((image, index) => (
              <Card key={index} className="glass glass-hover border-white/15 overflow-hidden group">
                <div className="relative h-64">
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-white/80 text-sm">{image.caption}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
