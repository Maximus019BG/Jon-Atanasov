"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const timelineEvents = [
  {
    year: "1903",
    title: "Birth",
    description:
      "John Vincent Atanasoff born on October 4 in Hamilton, New York to Bulgarian immigrant father Ivan Atanasov and Irish-American mother Iva Lucena Purdy.",
    details: "His father's work as an electrical engineer sparked young John's interest in mathematics and science.",
  },
  {
    year: "1925",
    title: "Bachelor's Degree",
    description: "Graduated from the University of Florida with a B.S. in Electrical Engineering.",
    details: "Completed his degree in just two years with exceptional grades in mathematics and physics.",
  },
  {
    year: "1926",
    title: "Master's Degree",
    description: "Earned M.S. in Mathematics from Iowa State College.",
    details: "His thesis focused on the application of mathematics to engineering problems.",
  },
  {
    year: "1930",
    title: "Ph.D. in Physics",
    description: "Received doctorate from the University of Wisconsin-Madison in theoretical physics.",
    details: "His dissertation explored the dielectric constant of helium, combining physics and advanced mathematics.",
  },
  {
    year: "1937",
    title: "The Eureka Moment",
    description:
      "During a winter drive, conceived the idea for an electronic computer using binary arithmetic and vacuum tubes.",
    details:
      "Frustrated with mechanical calculators, he envisioned a completely electronic solution to solve systems of linear equations.",
  },
  {
    year: "1939",
    title: "ABC Computer Construction Begins",
    description:
      "With graduate student Clifford Berry, began building the Atanasoff-Berry Computer at Iowa State College.",
    details: "Funded by a $650 grant, they worked in the basement of the physics building.",
  },
  {
    year: "1942",
    title: "ABC Computer Completed",
    description: "Finished working prototype of the first electronic digital computer.",
    details: "The machine could solve 29 simultaneous equations with 29 unknowns using electronic computation.",
  },
  {
    year: "1942-1945",
    title: "World War II Service",
    description: "Left Iowa State to work on defense projects during World War II.",
    details: "Worked on acoustic mines and other military technology, interrupting computer development.",
  },
  {
    year: "1973",
    title: "Legal Recognition",
    description:
      "Federal court ruled Atanasoff as the inventor of the first electronic digital computer in Honeywell v. Sperry Rand.",
    details: "Judge Earl Larson's decision invalidated the ENIAC patent and recognized Atanasoff's priority.",
  },
  {
    year: "1990",
    title: "National Medal of Technology",
    description: "Awarded the National Medal of Technology by President George H.W. Bush.",
    details: "Recognized for his pioneering work in electronic digital computing.",
  },
  {
    year: "1995",
    title: "Legacy",
    description: "John Atanasoff passed away on June 15 at age 91.",
    details: "His contributions to computing continue to impact technology and society worldwide.",
  },
]

export function Timeline() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null)

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

      <div className="space-y-8">
        {timelineEvents.map((event, index) => (
          <div key={index} className="relative pl-20">
            {/* Dot */}
            <button
              onClick={() => setSelectedEvent(selectedEvent === index ? null : index)}
              className={cn(
                "absolute left-0 w-16 h-16 rounded-full flex items-center justify-center transition-all",
                selectedEvent === index
                  ? "bg-accent glow-accent scale-110"
                  : "bg-accent/20 hover:bg-accent/40 hover:scale-105",
              )}
            >
              <span className="text-white font-bold text-sm font-[family-name:var(--font-jetbrains-mono)]">
                {event.year}
              </span>
            </button>

            {/* Content */}
            <Card
              className={cn(
                "glass border-white/15 p-6 cursor-pointer transition-all",
                selectedEvent === index ? "glass-hover scale-105" : "hover:border-white/30",
              )}
              onClick={() => setSelectedEvent(selectedEvent === index ? null : index)}
            >
              <h3 className="text-xl font-bold text-white mb-2 font-[family-name:var(--font-space-grotesk)]">
                {event.title}
              </h3>
              <p className="text-white/80 mb-3">{event.description}</p>
              {selectedEvent === index && (
                <p className="text-white/60 text-sm leading-relaxed border-t border-white/10 pt-3 mt-3">
                  {event.details}
                </p>
              )}
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
