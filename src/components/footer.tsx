import Link from "next/link"
import { Github, Linkedin, Mail, Zap } from "lucide-react"

export function Footer() {
  return (
    <footer className="glass border-t border-white/15 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-6 w-6 text-secondary" fill="currentColor" />
              <span className="text-white font-bold font-[family-name:var(--font-space-grotesk)]">Ден на Джон Атанасов</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Проект, отдаващ почит на българската креативност и искрата на човешката гениалност, която промени света.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 font-[family-name:var(--font-space-grotesk)]">Бързи връзки</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-white/70 hover:text-white text-sm transition-colors">
                  За Джон Атанасов
                </Link>
              </li>
              <li>
                <Link href="/innovation" className="text-white/70 hover:text-white text-sm transition-colors">
                  Иновации и бъдеще
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-white text-sm transition-colors">
                  Контакт
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold mb-4 font-[family-name:var(--font-space-grotesk)]">Свържете се с нас</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:info@atanasoffday.com"
                className="text-white/70 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/15">
          <p className="text-white/50 text-sm text-center">
            © {new Date().getFullYear()} Ден на Джон Атанасов. Образователен проект с нетърговска цел.
          </p>
        </div>
      </div>
    </footer>
  )
}
