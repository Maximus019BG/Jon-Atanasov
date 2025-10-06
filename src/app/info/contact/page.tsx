import { Mail, MapPin, Calendar, Users, MessageSquare, Send } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { LogicGatesSimulator } from "@/components/logic-gates-simulator"
import { AtanasoffQuiz } from "@/components/atanasoff-quiz"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      description: "info@atanasoffday.org",
      color: "text-primary",
    },
    {
      icon: MapPin,
      title: "Location",
      description: "Sofia, Bulgaria",
      color: "text-accent",
    },
    {
      icon: Calendar,
      title: "Celebration Date",
      description: "October 4th, Annually",
      color: "text-secondary",
    },
    {
      icon: Users,
      title: "Community",
      description: "Join 10,000+ Members",
      color: "text-primary",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?key=9zlzv')] opacity-5" />
        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">Get Involved</Badge>
            <h1 className="mb-6 font-heading text-5xl font-bold leading-tight text-balance md:text-6xl lg:text-7xl">
              Join the <span className="text-primary">Celebration</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty md:text-xl">
              Connect with us to celebrate John Atanasoff's legacy, participate in events, or contribute to preserving
              computing history.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((info, index) => (
            <Card
              key={index}
              className="glass-card group hover:border-primary/50 transition-all duration-300 text-center"
            >
              <CardHeader>
                <div
                  className={`mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ${info.color} group-hover:scale-110 transition-transform`}
                >
                  <info.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{info.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-medium text-muted-foreground">{info.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="border-y border-border/40 bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <MessageSquare className="mx-auto mb-4 h-12 w-12 text-primary" />
              <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">Send Us a Message</h2>
              <p className="text-muted-foreground text-pretty">
                Have questions or want to get involved? We'd love to hear from you!
              </p>
            </div>

            <Card className="glass-card">
              <CardContent className="pt-6">
                <form className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Your full name" className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="your@email.com" className="bg-background/50" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="What's this about?" className="bg-background/50" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more..."
                      rows={6}
                      className="bg-background/50 resize-none"
                    />
                  </div>

                  <Button className="w-full" size="lg">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Logic Gates Simulator */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mb-12 text-center">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Interactive Learning</Badge>
          <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">Logic Gates Simulator</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
            Explore the fundamental building blocks of digital computing that Atanasoff pioneered
          </p>
        </div>

        <LogicGatesSimulator />
      </section>

      {/* Quiz Section */}
      <section className="border-t border-border/40 bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Test Your Knowledge</Badge>
            <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">Atanasoff Trivia Quiz</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
              How much do you know about John Atanasoff and the birth of computing?
            </p>
          </div>

          <AtanasoffQuiz />
        </div>
      </section>
    </div>
  )
}
