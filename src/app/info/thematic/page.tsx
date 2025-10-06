import Link from "next/link"
import { ArrowRight, Cpu, GraduationCap, Building2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center gradient-radial overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm text-white/90">Celebrating Innovation Since 1903</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-[family-name:var(--font-space-grotesk)]">
              The Spark of a{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                New Beginning
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed max-w-3xl">
              John Atanasoff — the Bulgarian-born physicist who laid the foundations of electronic computation. From the
              ABC Computer to modern AI — see how one idea changed everything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white glow-primary transition-all hover:scale-105"
              >
                <Link href="/about">
                  Explore the Timeline
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="glass border-white/20 text-white hover:bg-white/10 hover:border-white/40 bg-transparent"
              >
                <Link href="/innovation">Future of Technology</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-20 hidden lg:block">
          <Image src="/abstract-circuit-board-pattern-with-glowing-blue-c.jpg" alt="Circuit pattern" fill className="object-contain" />
        </div>
      </section>

      {/* Who is John Atanasoff Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-2xl overflow-hidden glass">
              <Image src="/portrait-of-john-atanasoff-in-1940s-laboratory-wit.jpg" alt="John Atanasoff" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-[family-name:var(--font-space-grotesk)]">
                Who is John Atanasoff?
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-6">
                An American physicist and mathematician of Bulgarian descent, John Vincent Atanasoff is credited with
                inventing the concepts behind the first electronic digital computer — the Atanasoff–Berry Computer
                (ABC), introducing binary logic and electronic computation.
              </p>
              <p className="text-lg text-white/80 leading-relaxed mb-8">
                Born on October 4, 1903, in Hamilton, New York, Atanasoff's groundbreaking work in the late 1930s and
                early 1940s laid the foundation for the digital revolution that would transform the world.
              </p>
              <Button asChild className="bg-secondary hover:bg-secondary/90 text-deep glow-secondary">
                <Link href="/about">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mini Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-graphite/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16 font-[family-name:var(--font-space-grotesk)]">
            Key Milestones
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                year: "1903",
                title: "Birth",
                description: "John Vincent Atanasoff born in Hamilton, New York to Bulgarian immigrant parents.",
              },
              {
                year: "1939",
                title: "ABC Computer",
                description:
                  "Begins construction of the Atanasoff-Berry Computer, the first electronic digital computer.",
              },
              {
                year: "1973",
                title: "Recognition",
                description: "Federal court rules Atanasoff as the inventor of the first electronic digital computer.",
              },
            ].map((milestone, index) => (
              <Card key={index} className="glass glass-hover p-8 border-white/15">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center glow-accent">
                    <span className="text-accent font-bold font-[family-name:var(--font-jetbrains-mono)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="text-3xl font-bold text-white font-[family-name:var(--font-jetbrains-mono)]">
                    {milestone.year}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-[family-name:var(--font-space-grotesk)]">
                  {milestone.title}
                </h3>
                <p className="text-white/70 leading-relaxed">{milestone.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Today Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-6 font-[family-name:var(--font-space-grotesk)]">
            Impact Today
          </h2>
          <p className="text-xl text-white/70 text-center mb-16 max-w-3xl mx-auto">
            Atanasoff's pioneering work continues to shape our world across multiple domains
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                title: "Science",
                description:
                  "High-performance computing enables complex modeling, simulations, and breakthrough research across all scientific disciplines.",
                color: "primary",
              },
              {
                icon: GraduationCap,
                title: "Education",
                description:
                  "Digital technology democratizes learning, providing STEM education and universal access to knowledge worldwide.",
                color: "secondary",
              },
              {
                icon: Building2,
                title: "Industry",
                description:
                  "Automation, artificial intelligence, and data-driven innovation transform how we work, create, and solve problems.",
                color: "accent",
              },
            ].map((impact, index) => (
              <Card key={index} className="glass glass-hover p-8 border-white/15 group">
                <div
                  className={`h-16 w-16 rounded-2xl bg-${impact.color}/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <impact.icon className={`h-8 w-8 text-${impact.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-[family-name:var(--font-space-grotesk)]">
                  {impact.title}
                </h3>
                <p className="text-white/70 leading-relaxed">{impact.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Card className="glass border-white/15 p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-space-grotesk)]">
                Explore the Future of Technology
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Discover how Atanasoff's innovations paved the way for artificial intelligence, quantum computing, and
                the technologies of tomorrow.
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-deep glow-accent">
                <Link href="/innovation">
                  Discover More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
