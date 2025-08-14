"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAnimateIn } from "@/hooks/use-animate-in";
import { Search, Wrench, Rocket } from "lucide-react";

const steps = [
  {
    title: "Analyse & Audit",
    description: "Wir prüfen Ihr Profil gründlich und finden alle Optimierungspotenziale.",
    duration: "≈ 1 Tag",
    icon: Search,
  },
  {
    title: "Optimierung",
    description: "Texte, Bilder, Kategorien, Bewertungen – alles perfekt abgestimmt.",
    duration: "≈ 2–3 Tage",
    icon: Wrench,
  },
  {
    title: "Wachstum",
    description: "Mehr Sichtbarkeit, mehr Anrufe, messbare Ergebnisse.",
    duration: "Sofort messbar",
    icon: Rocket,
  },
];

export default function HowItWorksSection() {
    const { ref } = useAnimateIn();
  return (
    <section id="prozess" className="py-16 md:py-24">
      <div ref={ref} className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Ihr Weg zu mehr Kunden – in nur 3 Schritten.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Klar, schnell, nachvollziehbar.
          </p>
        </div>

        <div className="relative grid md:grid-cols-3 gap-y-16 gap-x-8">
            <div className="absolute top-8 left-0 w-full h-0.5 border-t-2 border-dashed border-border/70 hidden md:block"></div>
            {steps.map((step, index) => (
                <div key={index} className="relative z-10 flex flex-col items-center">
                    <Card className="text-center w-full h-full rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-card pt-12">
                         <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className="step-circle">
                                <span className="step-number">{index + 1}</span>
                            </div>
                        </div>
                        <CardHeader>
                            <CardTitle className="text-xl font-semibold text-foreground">{step.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{step.description}</p>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
