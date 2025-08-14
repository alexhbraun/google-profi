"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, Phone, Search, Lightbulb } from "lucide-react";
import Image from "next/image";
import { useAnimateIn } from "@/hooks/use-animate-in";

const caseStudies = [
  {
    title: "Elektroinstallation Grunewald, Kassel",
    metric: "Von 5 auf 25 Service-Anfragen / Monat",
    icon: Lightbulb,
    imageSrc: "https://ik.imagekit.io/rgqefde41/Elektroinstallation.webp?updatedAt=1755180403363",
    aiHint: "electrician tools"
  },
  {
    title: "Kfz-Werkstatt Ring, Korbach",
    metric: "+212 % mehr Profilaufrufe",
    icon: Search,
    imageSrc: "https://ik.imagekit.io/rgqefde41/KfZ%20(1).webp?updatedAt=1755189898243",
    aiHint: "car workshop"
  },
  {
    title: "Zahnarztpraxis Bauer, Göttingen",
    metric: "Platz 3 → Platz 1",
    icon: ArrowUpRight,
    imageSrc: "https://ik.imagekit.io/rgqefde41/Frisor.webp",
    aiHint: "hair salon"
  },
];

export default function QuickProofSection() {
    const { ref } = useAnimateIn();
  return (
    <section id="beweise" className="py-16 md:py-24 bg-secondary">
      <div ref={ref} className="container">
        <div className="text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Beweise statt Versprechen.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Sehen Sie selbst, welche Ergebnisse unsere Kunden nach der Optimierung ihres Google-Unternehmensprofils erzielt haben.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {caseStudies.map((study, index) => (
            <Card key={index} className="overflow-hidden group transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl rounded-xl">
              <CardHeader className="p-0 relative">
                <Image 
                    src={study.imageSrc} 
                    alt={study.title} 
                    width={600} 
                    height={400} 
                    loading="lazy"
                    className="w-full h-56 object-cover" 
                    data-ai-hint={study.aiHint}
                />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="text-white bg-black/50 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">Ergebnis ansehen</div>
                </div>
              </CardHeader>
              <CardContent className="p-6 bg-card">
                <div className="flex items-center gap-3 mb-2">
                    <study.icon className="w-7 h-7 text-primary" />
                    <CardTitle className="text-xl font-bold text-foreground">{study.metric}</CardTitle>
                </div>
                <p className="text-muted-foreground">{study.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#formular">
            <Button size="lg">
              Jetzt mein Profil prüfen lassen
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
