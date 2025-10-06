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
            John Vincent Atanasoff
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">The Father of Electronic Computing</p>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            Life & Legacy Timeline
          </h2>
          <Timeline />
        </div>
      </section>

      {/* How the ABC Computer Worked */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-graphite/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            How the ABC Computer Worked
          </h2>
          <Tabs defaultValue="hardware" className="w-full">
            <TabsList className="grid w-full grid-cols-3 glass border-white/15 mb-8">
              <TabsTrigger value="hardware" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                Hardware
              </TabsTrigger>
              <TabsTrigger value="logic" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                Logic
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                History
              </TabsTrigger>
            </TabsList>
            <TabsContent value="hardware">
              <Card className="glass border-white/15 p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4 font-[family-name:var(--font-space-grotesk)]">
                      Physical Components
                    </h3>
                    <ul className="space-y-4 text-white/80">
                      <li className="flex gap-3">
                        <span className="text-secondary">•</span>
                        <span>
                          <strong className="text-white">Vacuum Tubes:</strong> Used for electronic switching and
                          computation
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-secondary">•</span>
                        <span>
                          <strong className="text-white">Capacitor Drum:</strong> Rotating drum for memory storage
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-secondary">•</span>
                        <span>
                          <strong className="text-white">Binary System:</strong> First computer to use binary digits (0s
                          and 1s)
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-secondary">•</span>
                        <span>
                          <strong className="text-white">Electronic Switches:</strong> 300 vacuum tubes for logic
                          operations
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative h-[300px] rounded-xl overflow-hidden glass">
                    <Image
                      src="/vintage-vacuum-tubes-and-electronic-components-o.jpg"
                      alt="ABC Computer components"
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
                  Binary Logic System
                </h3>
                <div className="space-y-6 text-white/80">
                  <p className="leading-relaxed">
                    The ABC Computer was revolutionary in its use of binary arithmetic. Unlike previous mechanical
                    calculators that used decimal systems, Atanasoff recognized that electronic circuits naturally
                    operate in two states: on or off.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="glass p-6 rounded-xl border-white/15">
                      <h4 className="text-lg font-bold text-white mb-3">Key Innovations</h4>
                      <ul className="space-y-2 text-sm">
                        <li>✓ Binary number system</li>
                        <li>✓ Electronic switching</li>
                        <li>✓ Regenerative memory</li>
                        <li>✓ Parallel processing</li>
                      </ul>
                    </div>
                    <div className="glass p-6 rounded-xl border-white/15">
                      <h4 className="text-lg font-bold text-white mb-3">Capabilities</h4>
                      <ul className="space-y-2 text-sm">
                        <li>✓ Solve linear equations</li>
                        <li>✓ 29 simultaneous equations</li>
                        <li>✓ Electronic calculation speed</li>
                        <li>✓ Automated operation</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
            <TabsContent value="history">
              <Card className="glass border-white/15 p-8">
                <h3 className="text-2xl font-bold text-white mb-6 font-[family-name:var(--font-space-grotesk)]">
                  Development History
                </h3>
                <div className="space-y-6 text-white/80 leading-relaxed">
                  <p>
                    In 1937, while working at Iowa State College, John Atanasoff conceived the idea for an electronic
                    computer during a long winter drive. Frustrated with the limitations of mechanical calculators, he
                    envisioned a machine that could solve systems of linear equations electronically.
                  </p>
                  <p>
                    With the help of graduate student Clifford Berry, Atanasoff began construction of the ABC Computer
                    in 1939. The project was funded by a $650 grant from Iowa State College. By 1942, they had built a
                    working prototype, though World War II interrupted further development.
                  </p>
                  <p>
                    The ABC Computer's significance wasn't fully recognized until 1973, when a federal court ruled that
                    Atanasoff was the inventor of the first electronic digital computer, predating the more famous ENIAC
                    by several years.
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
            Quotes & Legacy
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote:
                  "I was trying to solve a problem, and I just kept working at it. I didn't think about making history.",
                context: "On inventing the ABC Computer",
              },
              {
                quote:
                  "The idea came to me one evening when I was driving my car. I suddenly had the vision of how to build an electronic computer.",
                context: "Describing his eureka moment in 1937",
              },
              {
                quote:
                  "Binary arithmetic was the key. Electronic circuits naturally operate in two states, making binary the perfect system.",
                context: "On choosing binary over decimal",
              },
              {
                quote:
                  "I wanted to create a machine that could think faster than any human, to solve problems that were previously impossible.",
                context: "His vision for computing",
              },
            ].map((item, index) => (
              <Card key={index} className="glass glass-hover border-white/15 p-8">
                <Quote className="h-8 w-8 text-secondary mb-4" />
                <blockquote className="text-lg text-white mb-4 leading-relaxed italic">"{item.quote}"</blockquote>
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
            Myths & Facts
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="glass border-white/15 rounded-xl px-6">
              <AccordionTrigger className="text-white hover:text-secondary">
                Was ENIAC the first electronic computer?
              </AccordionTrigger>
              <AccordionContent className="text-white/80">
                No. While ENIAC (1945) is more famous, the ABC Computer (1939-1942) was the first electronic digital
                computer. A 1973 federal court ruling confirmed Atanasoff's priority in the invention.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="glass border-white/15 rounded-xl px-6">
              <AccordionTrigger className="text-white hover:text-secondary">
                Did Atanasoff patent his invention?
              </AccordionTrigger>
              <AccordionContent className="text-white/80">
                Unfortunately, no. Iowa State College failed to file a patent application, and World War II interrupted
                the project. This oversight led to decades of legal battles over computer patents.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="glass border-white/15 rounded-xl px-6">
              <AccordionTrigger className="text-white hover:text-secondary">Was Atanasoff Bulgarian?</AccordionTrigger>
              <AccordionContent className="text-white/80">
                Atanasoff was born in the United States, but his father, Ivan Atanasov, was a Bulgarian immigrant. John
                maintained strong connections to his Bulgarian heritage throughout his life.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="glass border-white/15 rounded-xl px-6">
              <AccordionTrigger className="text-white hover:text-secondary">
                Did the ABC Computer influence modern computers?
              </AccordionTrigger>
              <AccordionContent className="text-white/80">
                Absolutely. The ABC Computer introduced fundamental concepts still used today: binary arithmetic,
                electronic switching, regenerative memory, and parallel processing. These innovations form the
                foundation of all modern computers.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            Historical Gallery
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                src: "/john-atanasoff-working-at-desk-with-blueprints-194.jpg",
                caption: "Atanasoff at work, 1940s",
              },
              {
                src: "/abc-computer-replica-showing-vacuum-tubes-and-cap.jpg",
                caption: "ABC Computer replica",
              },
              {
                src: "/iowa-state-university-laboratory-1940s-with-early.jpg",
                caption: "Iowa State laboratory",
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
