"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Wrench, Rocket } from "lucide-react";
import { useAnimateIn } from "@/hooks/use-animate-in";

const steps = [
  {
    icon: Search,
    title: "Analyse & Audit",
    description: "Wir prüfen Ihr Profil gründlich und finden alle Optimierungspotenziale.",
    duration: "≈ 1 Tag",
  },
  {
    icon: Wrench,
    title: "Optimierung",
    description: "Texte, Bilder, Kategorien, Bewertungen – alles perfekt abgestimmt.",
    duration: "≈ 2–3 Tage",
  },
  {
    icon: Rocket,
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
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Ihr Weg zu mehr Kunden – in nur 3 Schritten.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Klar, schnell, nachvollziehbar.
          </p>
        </div>

        <div className="relative grid md:grid-cols-3 gap-y-16 gap-x-8">
            <div className="absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-border/70 hidden md:block -translate-y-1/2"></div>
            {steps.map((step, index) => (
                <div key={index} className="relative z-10 flex flex-col items-center">
                    <div className="step-circle mb-6">
                        <step.icon className="step-icon" />
                        <span className="step-number">{index + 1}</span>
                    </div>
                    <Card className="text-center w-full h-full rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-card">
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
