import { Card } from "@/components/ui/card"
import {
  Scale,
  Users,
  FileText,
  Home,
  Heart,
  Building2,
  Briefcase,
  DollarSign,
  FileCheck,
  UserCheck,
  Shield,
  Landmark,
} from "lucide-react"

const services = [
  {
    icon: Scale,
    title: "Prawo Karne",
    description:
      "Obrona i reprezentacja w postępowaniu karnym – przygotowawczym i sądowym, również w sprawach dotyczących przestępczości gospodarczej.",
  },
  {
    icon: Users,
    title: "Prawo Cywilne",
    description:
      "Reprezentacja w sprawach z zakresu szeroko pojętego prawa cywilnego, na etapie przedsądowym i w postępowaniu sądowym.",
  },
  {
    icon: FileCheck,
    title: "Postępowanie Egzekucyjne",
    description:
      "Reprezentacja w postępowaniach dotyczących egzekucji należności, zarówno po stronie wierzyciela jak i dłużnika.",
  },
  {
    icon: Heart,
    title: "Prawo Rodzinne",
    description:
      "Reprezentacja w sprawach o rozwód, separację, alimenty, kontakty z dzieckiem i podział majątku wspólnego.",
  },
  {
    icon: Home,
    title: "Prawo Spadkowe",
    description: "Reprezentacja w sprawach o stwierdzenie nabycia spadku, dział spadku i w sprawach o zachowek.",
  },
  {
    icon: Landmark,
    title: "Prawo Administracyjne",
    description: "Reprezentacja przed organami administracji publicznej oraz na etapie postępowania sądowego.",
  },
  {
    icon: Building2,
    title: "Prawo Korporacyjne",
    description: "Reprezentacja w sprawach sądowych dotyczących spółek, wspólników i uchwał organów spółek.",
  },
  {
    icon: Briefcase,
    title: "Prawo Gospodarcze",
    description: "Bieżące doradztwo prawne oraz reprezentacja przedsiębiorców w sporach gospodarczych.",
  },
  {
    icon: FileText,
    title: "Analiza i sporządzanie umów",
    description: "Przygotowywanie i weryfikacja umów wykorzystywanych w obrocie cywilnoprawnym i gospodarczym.",
  },
  {
    icon: UserCheck,
    title: "Rejestrowanie spółek i dokonywanie zmian w KRS",
    description: "Pomoc w rejestracji i składaniu wniosków za pośrednictwem Portalu Rejestrów Sądowych.",
  },
  {
    icon: DollarSign,
    title: "Prawo Upadłościowe",
    description: "Doradztwo i reprezentacja w postępowaniach w przedmiocie upadłości oraz po ogłoszeniu upadłości.",
  },
  {
    icon: Shield,
    title: "Prawo Pracy",
    description:
      "Bieżące doradztwo dla pracodawców i reprezentacja w sporach sądowych zarówno po stronie pracownika jak i pracodawcy.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Oferta</h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8" />
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Moja praca sprowadza się przede wszystkim do tego, aby zaproponować Ci i wdrożyć najlepsze rozwiązanie
            Twojej sprawy. Nierzadko poszczególne dziedziny prawa przenikają się, dlatego nie ograniczam mojej
            działalności do jednej konkretnej.
          </p>
          <p className="text-foreground/70 mt-4 max-w-3xl mx-auto">
            Jeżeli nie jesteś pewien czy zajmuję się kategorią spraw, która Ciebie dotyczy, opisz mi swoją sytuację, a
            ja postaram się niezwłocznie rozwiać Twoje wątpliwości.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-serif font-bold text-center text-foreground mb-8 uppercase tracking-wide">
            Przykładowe obszary mojej praktyki to:
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow bg-card border-border group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-foreground/70 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
