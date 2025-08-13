import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const packages = [
  {
    title: "Audit Light",
    price: "€0",
    priceDetail: "Kostenlos",
    description: "Eine schnelle 10-Minuten-Videoanalyse Ihres Profils, um die größten Potenziale aufzudecken.",
    features: ["Videoanalyse", "Erste Handlungsempfehlungen"],
    cta: "Kostenlosen Audit sichern",
    variant: "outline" as "outline",
    isFeatured: false,
  },
  {
    title: "Komplette Optimierung",
    price: "€300-€500",
    priceDetail: "einmalig",
    description: "Wir überarbeiten Ihr gesamtes Profil für maximale Sichtbarkeit und Performance.",
    features: ["Alles aus Audit", "Text- & Bildoptimierung", "Kategorien & Attribute", "Bewertungsstrategie"],
    cta: "Mein Profil optimieren lassen",
    variant: "default" as "default",
    isFeatured: true,
  },
  {
    title: "Laufende Betreuung",
    price: "€100-€200",
    priceDetail: "pro Monat",
    description: "Wir sorgen dafür, dass Ihr Profil dauerhaft an der Spitze bleibt und weiter wächst.",
    features: ["Alles aus Optimierung", "Monatliche Posts", "Q&A Management", "Reporting"],
    cta: "Langfristige Betreuung starten",
    variant: "outline" as "outline",
    isFeatured: false,
  },
];

export default function PricingSection() {
  return (
    <section id="preise" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Ein fairer Preis für messbare Ergebnisse.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Keine versteckten Kosten, keine langen Vertragslaufzeiten. Wählen Sie das Paket, das zu Ihnen passt.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <Card key={pkg.title} className={`flex flex-col rounded-xl transition-all bg-white/10 backdrop-blur-lg border-white/20 ${pkg.isFeatured ? 'border-primary shadow-2xl scale-105' : 'shadow-lg'}`}>
              <CardHeader className="p-8">
                <CardTitle className="font-headline text-2xl text-foreground">{pkg.title}</CardTitle>
                <div className="pt-4">
                  <span className="text-4xl font-bold text-foreground">{pkg.price}</span>
                  <span className="text-muted-foreground"> / {pkg.priceDetail}</span>
                </div>
                <CardDescription className="pt-2 !text-base">{pkg.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow p-8 pt-0">
                <ul className="space-y-4">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-8">
                <a href="#formular" className="w-full">
                  <Button className="w-full font-semibold" variant={pkg.variant} size="lg">{pkg.cta}</Button>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
