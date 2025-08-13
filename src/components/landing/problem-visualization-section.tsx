import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle } from "lucide-react";
import Image from 'next/image';

const commonMistakes = [
    { text: "Wenige oder keine Bewertungen", icon: XCircle, optimized: "Wirkt unseriös" },
    { text: "Falsche Öffnungszeiten", icon: XCircle, optimized: "Verärgert Kunden" },
    { text: "Keine aktuellen Fotos", icon: XCircle, optimized: "Senkt Vertrauen" },
    { text: "Keine Top-3 Platzierung", icon: XCircle, optimized: "Kaum Sichtbarkeit" },
];

const optimizedFeatures = [
    { text: "Viele positive Bewertungen", icon: CheckCircle, optimized: "Schafft Vertrauen" },
    { text: "Immer korrekte Daten", icon: CheckCircle, optimized: "Zuverlässiger Service" },
    { text: "Professionelle Fotos", icon: CheckCircle, optimized: "Erhöht Interesse" },
    { text: "Top-Platzierung in der Suche", icon: CheckCircle, optimized: "Maximale Sichtbarkeit" },
];

export default function ProblemVisualizationSection() {
  return (
    <section id="probleme" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Diese Fehler kosten Sie jeden Tag Kunden.</h2>
          <p className="text-muted-foreground md:text-lg max-w-3xl mx-auto">
            Ein unoptimiertes Google-Unternehmensprofil ist wie eine geschlossene Tür für potenzielle Kunden. Sehen Sie den Unterschied.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Unoptimized Profile */}
            <div className="border rounded-lg p-6 shadow-md bg-card">
                <h3 className="text-2xl font-semibold mb-4 text-destructive">Unoptimiertes Profil</h3>
                <Image src="https://placehold.co/600x400.png" alt="Unoptimiertes Profil" width={600} height={400} className="rounded-md mb-6 opacity-70" data-ai-hint="old interface" />
                <ul className="space-y-3">
                    {commonMistakes.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <item.icon className="w-5 h-5 mt-1 text-destructive flex-shrink-0" />
                            <span><span className="font-semibold">{item.text}</span> → <span className="text-muted-foreground">{item.optimized}</span></span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Optimized Profile */}
            <div className="border rounded-lg p-6 shadow-lg bg-card border-primary">
                <h3 className="text-2xl font-semibold mb-4 text-primary">Optimiertes Profil</h3>
                <Image src="https://placehold.co/600x400.png" alt="Optimiertes Profil" width={600} height={400} className="rounded-md mb-6" data-ai-hint="new interface" />
                <ul className="space-y-3">
                    {optimizedFeatures.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <item.icon className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                            <span><span className="font-semibold">{item.text}</span> → <span className="text-muted-foreground">{item.optimized}</span></span>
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
