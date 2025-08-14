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
           <div className="relative w-full h-full rounded-2xl bg-white/30 p-2 shadow-2xl backdrop-blur-lg border border-white/20">
              <Image
                  src="https://ik.imagekit.io/rgqefde41/headshot.webp?updatedAt=1755174852211"
                  alt="Profilfoto von Alexander Braun"
                  width={400}
                  height={400}
                  className="rounded-xl w-full h-full object-cover object-top"
                  data-ai-hint="portrait professional"
              />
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
                    Ich bin Alexander Braun, Gründer von <strong>Google-Profi</strong>. Mit über 12 Jahren Erfahrung im lokalen Marketing helfe ich Unternehmen in ganz Deutschland, bei Google sichtbarer zu werden.
                </p>
                <p>
                    Ich setze auf persönliche Beratung und maßgeschneiderte Strategien – keine Massenlösungen von der Stange.
                </p>
                <p>
                    Gemeinsam mit meinem Netzwerk aus erfahrenen Designern, Entwicklern und Marketing-Spezialisten sorge ich dafür, dass Ihr Google-Profil nicht nur gefunden wird, sondern überzeugt.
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
