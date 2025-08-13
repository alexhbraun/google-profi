"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Check, TrendingUp } from "lucide-react";
import { useAnimateIn } from "@/hooks/use-animate-in";

const steps = [
  {
    icon: Search,
    title: "Analyse & Audit",
    description: "Wir prüfen Ihr Profil gründlich und finden alle Optimierungspotenziale.",
    duration: "≈ 1 Tag",
  },
  {
    icon: Check,
    title: "Optimierung",
    description: "Texte, Bilder, Kategorien, Bewertungen – alles perfekt abgestimmt.",
    duration: "≈ 2–3 Tage",
  },
  {
    icon: TrendingUp,
    title: "Wachstum",
    description: "Mehr Sichtbarkeit, mehr Anrufe, messbare Ergebnisse.",
    duration: "Sofort messbar",
  },
];

export default function HowItWorksSection() {
    const { ref } = useAnimateIn();
  return (
    <section id="prozess" className="py-16 md:py-24">
      <div ref={ref} className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Ihr Weg zu mehr Kunden – in nur 3 Schritten.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Klar, schnell, nachvollziehbar.
          </p>
        </div>

        <div className="relative grid md:grid-cols-3 gap-8">
            <div className="absolute top-12 left-0 w-full h-0.5 bg-border hidden md:block"></div>
            {steps.map((step, index) => (
                <div key={index} className="relative z-10">
                    <Card className="text-center h-full rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                        <CardHeader className="items-center">
                            <div className="flex items-center justify-center w-20 h-20 rounded-full text-primary-foreground mb-4 border-4 border-background step-icon-circle">
                                <span className="text-3xl font-bold">{index + 1}</span>
                            </div>
                            <CardTitle className="text-xl font-semibold text-foreground">{step.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">{step.description}</p>
                            <Badge variant="secondary">{step.duration}</Badge>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
