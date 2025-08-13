"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star } from "lucide-react";
import { useAnimateIn } from "@/hooks/use-animate-in";

const packages = [
  {
    title: "Audit Light",
    price: "€0 / €49",
    priceDetail: "",
    description: "Eine schnelle 10-Minuten-Videoanalyse Ihres Profils, um die größten Potenziale aufzudecken.",
    features: ["10-Minuten-Videoanalyse", "Konkrete Handlungsempfehlungen", "Ohne Verpflichtung"],
    cta: "Kostenlosen Audit sichern",
    variant: "outline" as "outline",
    isFeatured: false,
  },
  {
    title: "Komplette Optimierung",
    price: "€300–€500",
    priceDetail: "einmalig",
    description: "Wir überarbeiten Ihr gesamtes Profil für maximale Sichtbarkeit und Performance.",
    features: ["Daten, Texte, Kategorien, Bilder", "Bewertungsstrategie inklusive", "Messbare Verbesserungen"],
    cta: "Mein Profil optimieren lassen",
    variant: "default" as "default",
    isFeatured: true,
  },
  {
    title: "Laufende Betreuung",
    price: "€100–€200",
    priceDetail: "/ Monat",
    description: "Wir sorgen dafür, dass Ihr Profil dauerhaft an der Spitze bleibt und weiter wächst.",
    features: ["Monatliche Pflege & Updates", "Review-Management", "Berichte & Empfehlungen"],
    cta: "Langfristige Betreuung starten",
    variant: "outline" as "outline",
    isFeatured: false,
  },
];

export default function PricingSection() {
    const { ref } = useAnimateIn();
  return (
    <section id="preise" className="py-20 md:py-28 bg-secondary">
      <div ref={ref} className="container">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Ein fairer Preis für messbare Ergebnisse.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Wählen Sie das Paket, das zu Ihrer Situation passt.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <Card key={pkg.title} className={`relative flex flex-col rounded-xl transition-all bg-card ${pkg.isFeatured ? 'border-primary shadow-2xl scale-105' : 'shadow-lg'}`}>
              {pkg.isFeatured && (
                <div className="absolute -top-4 right-4 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  Meistgewählt
                </div>
              )}
              <CardHeader className="p-8">
                <CardTitle className="font-headline text-xl text-foreground">{pkg.title}</CardTitle>
                <div className="pt-4">
                  <span className="text-3xl font-bold text-foreground">{pkg.price}</span>
                  <span className="text-muted-foreground">{pkg.priceDetail}</span>
                </div>
                <CardDescription className="pt-2 !text-base h-20">{pkg.description}</CardDescription>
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
              <CardFooter className="flex-col items-start p-8 pt-0">
                <a href="#formular" className="w-full">
                  <Button className="w-full font-semibold" variant={pkg.variant} size="lg">{pkg.cta}</Button>
                </a>
                <p className="text-xs text-muted-foreground mt-3 text-center w-full">Kein Risiko – transparent & kündbar.</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
