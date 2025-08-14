"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { useAnimateIn } from "@/hooks/use-animate-in";

const features = [
  "Persönliche Analyse & Beratung",
  "Zugriff auf ein Experten-Netzwerk",
  "Messbare Erfolge & transparente Berichte",
];

export default function AboutSection() {
  const { ref } = useAnimateIn();

  return (
    <section id="ueber-uns" className="py-16 md:py-24 bg-secondary">
      <div ref={ref} className="container grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="relative w-full max-w-[400px] mx-auto aspect-square">
            <Image
                src="https://placehold.co/400x400.png"
                alt="Profilfoto"
                width={400}
                height={400}
                className="rounded-xl shadow-lg w-full h-full object-cover"
                data-ai-hint="portrait professional"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 rounded-xl pointer-events-none">
                <span className="text-white text-lg font-semibold bg-black/40 px-4 py-2 rounded-md">Foto hier einfügen</span>
            </div>
        </div>
        <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
                Persönliche Betreuung – professionelle Ergebnisse
            </h2>
            <p className="text-lg text-muted-foreground font-semibold">
                Direkter Ansprechpartner, starkes Netzwerk.
            </p>
            <div className="space-y-4 text-foreground">
                <p>
                    „Ich bin [Ihr Name], Gründer von <strong>Google-Profi</strong>, und helfe lokalen Unternehmen in ganz Deutschland, bei Google sichtbarer zu werden.“
                </p>
                <p>
                    „Ich setze auf persönliche Beratung und maßgeschneiderte Strategien – keine Massenlösungen von der Stange.“
                </p>
                <p>
                    „Gemeinsam mit meinem Netzwerk aus erfahrenen Designern, Entwicklern und Marketing-Spezialisten sorge ich dafür, dass Ihr Google-Profil nicht nur gefunden wird, sondern überzeugt.“
                </p>
            </div>
            <ul className="space-y-3 pt-4">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                        <span className="font-semibold text-foreground">{feature}</span>
                    </li>
                ))}
            </ul>
            <div className="pt-4">
                <a href="#formular">
                    <Button size="lg" className="w-full sm:w-auto">Kostenlose Analyse anfordern</Button>
                </a>
            </div>
        </div>
      </div>
    </section>
  );
}
