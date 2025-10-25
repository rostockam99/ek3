"use client"

import { Button } from "@/components/ui/button"

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img src="/elegant-law-office-with-books-and-scales-of-justic.jpg" alt="Kancelaria Adwokacka" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[rgba(30,46,27,0.7282608695652174)]" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-foreground mb-6 text-balance">
          Kancelaria Adwokacka
          <br />
          Adwokat Ewelina Kijewska
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto text-pretty leading-relaxed">
          Pomoc prawnika nie jest w dzisiejszych czasach przywilejem ani ostatecznością, to pierwszy świadomy krok w
          profilaktyce Twojego komfortu i bezpieczeństwa.
        </p>
        <Button
          onClick={scrollToContact}
          size="lg"
          className="bg-accent hover:bg-accent/90 text-primary font-semibold uppercase tracking-wider px-8"
        >
          Umów spotkanie
        </Button>
      </div>
    </section>
  )
}
