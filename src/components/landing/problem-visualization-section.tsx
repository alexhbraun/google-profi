"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle } from "lucide-react";
import Image from 'next/image';
import { useAnimateIn } from "@/hooks/use-animate-in";

const commonMistakes = [
    { text: "Wenige oder keine Bewertungen", optimized: "wirkt unseriös" },
    { text: "Falsche Öffnungszeiten", optimized: "verärgert Kunden" },
    { text: "Keine aktuellen Fotos", optimized: "senkt Vertrauen" },
    { text: "Keine Top-3 Platzierung", optimized: "kaum Sichtbarkeit" },
];

const optimizedFeatures = [
    { text: "Viele 5-Sterne-Bewertungen & frische Bilder" },
    { text: "Korrekte Daten & Kategorien" },
    { text: "Höhere Position in der lokalen Suche" },
    { text: "Mehr Anrufe, Anfragen und Kunden" },
];

export default function ProblemVisualizationSection() {
    const { ref } = useAnimateIn();
  return (
    <section id="probleme" className="py-16 md:py-24">
      <div ref={ref} className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Diese Fehler kosten Sie jeden Tag Kunden.</h2>
          <p className="text-muted-foreground md:text-lg max-w-3xl mx-auto">
            Ein unoptimiertes Google-Unternehmensprofil wirkt unscheinbar und wird seltener geklickt. So verlieren Sie planbar Anrufe – direkt an Ihre Konkurrenz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* Unoptimized Profile */}
            <div className="border rounded-xl p-6 shadow-md bg-card h-full transition-shadow hover:shadow-lg">
                <h3 className="text-xl font-semibold mb-4 text-destructive/80">Unoptimiertes Profil</h3>
                <div className="p-2 bg-white rounded-lg">
                    <Image src="https://ik.imagekit.io/rgqefde41/Before.webp?updatedAt=1755111684784" alt="Unoptimiertes Profil" width={600} height={400} className="rounded-md mb-6 opacity-80 saturate-[.8]" data-ai-hint="old interface" loading="lazy" />
                </div>
                <ul className="space-y-3 mt-6">
                    {commonMistakes.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <XCircle className="w-5 h-5 mt-1 text-destructive/80 flex-shrink-0" />
                            <span><span className="font-semibold">{item.text}</span> → <span className="text-muted-foreground">{item.optimized}</span></span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Optimized Profile */}
            <div className="border rounded-xl p-6 shadow-lg bg-card border-primary/50 h-full transition-shadow hover:shadow-xl">
                <h3 className="text-xl font-semibold mb-4 text-primary">Optimiertes Profil</h3>
                <div className="p-2 bg-white rounded-lg">
                    <Image src="https://ik.imagekit.io/rgqefde41/after%20(1).webp?updatedAt=1755113458436" alt="Optimiertes Profil" width={600} height={400} className="rounded-md mb-6" data-ai-hint="new interface" loading="lazy"/>
                </div>
                <ul className="space-y-3 mt-6">
                    {optimizedFeatures.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                            <span className="font-semibold">{item.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <div className="text-center mt-12">
            <a href="#formular">
                <Button size="lg">Optimierung starten</Button>
            </a>
        </div>
      </div>
    </section>
  );
}
