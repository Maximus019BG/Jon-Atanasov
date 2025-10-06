import { Cpu, Zap, Globe, Sparkles, Binary, Network } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function InnovationPage() {
  const innovations = [
    {
      icon: Binary,
      title: "Бинарни изчисления",
      description: "Пионер в използването на двоични числа за изчисления, основата на всички съвременни компютри.",
      impact: "Революционно",
      color: "text-primary",
    },
    {
      icon: Cpu,
      title: "Електронна обработка",
      description: "Първи използва вакуумни тръби за цифрови изчисления, заменяйки механичните калкулатори.",
      impact: "Трансформиращо",
      color: "text-accent",
    },
    {
      icon: Zap,
      title: "Регенеративна памет",
      description: "Изобретена е кондензаторна регенеративна памет, предшественик на съвременната RAM.",
      impact: "Фундаментално",
      color: "text-secondary",
    },
    {
      icon: Network,
      title: "Паралелна обработка",
      description: "Създадени системи, които могат да извършват множество изчисления едновременно.",
      impact: "Визионерско",
      color: "text-primary",
    },
  ]

  const futureApplications = [
    {
      category: "Изкуствен интелект",
      description: "Съвременните AI системи се основават на принципите на бинарните изчисления, установени от Атанасов.",
      examples: ["Машинно обучение", "Невронни мрежи", "Дълбоко обучение"],
    },
    {
      category: "Квантови изчисления",
      description: "Развиване върху основите на електронните изчисления за създаване на процесори от следващо поколение.",
      examples: ["Квантови алгоритми", "Суперпозиция", "Квантова заплетеност"],
    },
    {
      category: "Интернет на нещата",
      description: "Милиарди свързани устройства, захранвани от наследниците на компютъра ABC.",
      examples: ["Умни домове", "Носими устройства", "Индустриален IoT"],
    },
    {
      category: "Космически изследвания",
      description: "Компютърни системи, позволяващи на човечеството да изследва отвъд Земята.",
      examples: ["Марсови ровъри", "Сателитни мрежи", "Мисии за контрол"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="absolute inset-0 bg-[url('/abstract-digital-grid-pattern.jpg')] opacity-5" />
        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">Иновации и наследство</Badge>
            <h1 className="mb-6 font-heading text-5xl font-bold leading-tight text-balance md:text-6xl lg:text-7xl">
              От <span className="text-primary">вакуумни тръби</span> до{" "}
              <span className="text-accent">квантови битове</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty md:text-xl">
              Разберете как революционните иновации на Джон Атанасов положиха основите на всяко дигитално устройство,
              което използвате днес — и технологиите на утрешния ден.
            </p>
          </div>
        </div>
      </section>

      {/* Key Innovations */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">Революционни иновации</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
            Компютърът ABC въведе концепции, които ще станат фундаментални за всички изчисления
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {innovations.map((innovation, index) => (
            <Card key={index} className="glass-card group hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ${innovation.color} group-hover:scale-110 transition-transform`}
                >
                  <innovation.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{innovation.title}</CardTitle>
                <Badge variant="outline" className="w-fit">
                  {innovation.impact}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{innovation.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Timeline of Impact */}
      <section className="border-y border-border/40 bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">Десетилетия влияние</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
              Как работата на Атанасов е повлияла на изчисленията през времето
            </p>
          </div>

          <div className="mx-auto max-w-4xl space-y-8">
            {[
              {
                decade: "1940-те",
                title: "Основата",
                description: "Компютърът ABC демонстрира, че електронните цифрови изчисления са възможни",
              },
              {
                decade: "1950-те",
                title: "Комерсиални изчисления",
                description: "Първите търговски компютри, базирани на принципите на ABC",
              },
              {
                decade: "1960-те",
                title: "Интегрални схеми",
                description: "Започва миниатюризацията, което прави компютрите по-достъпни",
              },
              {
                decade: "1970-те",
                title: "Лични компютри",
                description: "Компютрите навлизат в домовете и малкия бизнес",
              },
              {
                decade: "1980-те-90-те",
                title: "Дигитална революция",
                description: "Интернетът и мобилните изчисления трансформират обществото",
              },
              {
                decade: "2000-настояще",
                title: "Навсякъде присъстващи компютри",
                description: "Милиарди устройства, захранвани от цифрови изчисления",
              },
              {
                decade: "Бъдеще",
                title: "Ера на квантовите изчисления и AI",
                description: "Следващото поколение се гради върху наследството на Атанасов",
              },
            ].map((era, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    {index + 1}
                  </div>
                  {index < 6 && <div className="w-0.5 flex-1 bg-gradient-to-b from-primary to-transparent mt-2" />}
                </div>
                <div className="flex-1 pb-8">
                  <Badge className="mb-2">{era.decade}</Badge>
                  <h3 className="mb-2 text-xl font-bold">{era.title}</h3>
                  <p className="text-muted-foreground">{era.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Applications */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mb-12 text-center">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Бъдещето</Badge>
          <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">Захранване на технологиите на утрешния ден</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
            Съвременни иновации, изградени върху фундаменталната работа на Атанасов
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {futureApplications.map((app, index) => (
            <Card key={index} className="glass-card hover:border-accent/50 transition-all duration-300">
              <CardHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-accent" />
                  <CardTitle className="text-xl">{app.category}</CardTitle>
                </div>
                <CardDescription className="text-base">{app.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {app.examples.map((example, i) => (
                    <Badge key={i} variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                      {example}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="border-t border-border/40 bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="glass-card mx-auto max-w-3xl border-primary/20">
            <CardHeader className="text-center">
              <Sparkles className="mx-auto mb-4 h-12 w-12 text-primary" />
              <CardTitle className="text-3xl font-bold">Вдъхновете следващото поколение</CardTitle>
              <CardDescription className="text-base">
                Споделете историята на Джон Атанасов и вдъхновете бъдещите иноватори да разширяват границите на възможното
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Включете се
              </a>
              <a
                href="/about"
                className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Научете повече
              </a>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
