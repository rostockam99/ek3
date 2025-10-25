"use client"

import { Button } from "@/components/ui/button"

export function About() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 border-2 border-accent flex items-center justify-center">
              <span className="text-accent font-serif text-2xl font-bold">EK</span>
            </div>
            <div className="text-foreground">
              <div className="font-serif text-2xl font-bold">Ewelina Kijewska</div>
              <div className="text-sm tracking-widest uppercase text-accent">Kancelaria Adwokacka</div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6 text-foreground/80 leading-relaxed">
          <p className="text-lg text-center">
            Obszar mojej działalności zawodowej sprowadza się do bieżącego doradztwa, świadczenia kompleksowej obsługi
            prawnej oraz sądowej i pozasądowej reprezentacji Klientów.
          </p>

          <p>
            Prezentuję pogląd, że dobry prawnik powinien posiadać wszechstronną wiedzę z zakresu różnych dziedzin prawa,
            która połączona z umiejętnością przemieszczania się w skomplikowanym i dynamicznym środowisku regulacji
            prawnych sprzyja tworzeniu kreatywnych rozwiązań problemów, z którymi zgłaszają się do mnie klienci.
          </p>

          <div className="text-center pt-8">
            <Button
              onClick={scrollToContact}
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-primary uppercase tracking-wider bg-transparent"
            >
              O mnie
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
