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
    variant: "secondary" as "secondary",
  },
  {
    title: "Komplette Optimierung",
    price: "€300-€500",
    priceDetail: "einmalig",
    description: "Wir überarbeiten Ihr gesamtes Profil für maximale Sichtbarkeit und Performance.",
    features: ["Alles aus Audit", "Text- & Bildoptimierung", "Kategorien & Attribute", "Bewertungsstrategie"],
    cta: "Mein Profil optimieren lassen",
    variant: "default" as "default",
  },
  {
    title: "Laufende Betreuung",
    price: "€100-€200",
    priceDetail: "pro Monat",
    description: "Wir sorgen dafür, dass Ihr Profil dauerhaft an der Spitze bleibt und weiter wächst.",
    features: ["Alles aus Optimierung", "Monatliche Posts", "Q&A Management", "Reporting"],
    cta: "Langfristige Betreuung starten",
    variant: "secondary" as "secondary",
  },
];

export default function PricingSection() {
  return (
    <section id="preise" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Ein fairer Preis für messbare Ergebnisse.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Keine versteckten Kosten, keine langen Vertragslaufzeiten. Wählen Sie das Paket, das zu Ihnen passt.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <Card key={pkg.title} className={`flex flex-col ${pkg.variant === 'default' ? 'border-primary shadow-xl' : ''}`}>
              <CardHeader>
                <CardTitle>{pkg.title}</CardTitle>
                <CardDescription>{pkg.description}</CardDescription>
                <div className="pt-4">
                  <span className="text-4xl font-bold">{pkg.price}</span>
                  <span className="text-muted-foreground"> / {pkg.priceDetail}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <a href="#formular" className="w-full">
                  <Button className="w-full" variant={pkg.variant} size="lg">{pkg.cta}</Button>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
