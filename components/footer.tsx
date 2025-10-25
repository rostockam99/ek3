import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo and description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 border-2 border-accent flex items-center justify-center">
                <span className="text-accent font-serif text-2xl font-bold">EK</span>
              </div>
              <div>
                <div className="font-serif text-xl font-bold">Ewelina Kijewska</div>
                <div className="text-xs tracking-widest uppercase text-accent">Kancelaria Adwokacka</div>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Profesjonalna obsługa prawna. Kompleksowe doradztwo i reprezentacja w sprawach cywilnych, karnych,
              rodzinnych i gospodarczych.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-accent">Szybkie linki</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-accent transition-colors">
                  Strona główna
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-accent transition-colors">
                  O mnie
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Oferta
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition-colors">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-accent">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <a href="tel:+48123456789" className="hover:text-accent transition-colors">
                  +48 123 456 789
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <a href="mailto:kontakt@kijewska.pl" className="hover:text-accent transition-colors">
                  kontakt@kijewska.pl
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>
                  ul. Przykładowa 123
                  <br />
                  00-000 Warszawa
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
          <p>&copy; {new Date().getFullYear()} Ewelina Kijewska - Kancelaria Adwokacka. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  )
}
