import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, Phone, Search } from "lucide-react";
import Image from "next/image";

const caseStudies = [
  {
    title: "Bäckerei Müller, Hamburg",
    metric: "Von 8 auf 33 Anrufe / Monat",
    icon: Phone,
    imageSrc: "https://placehold.co/400x300.png",
    aiHint: "bakery interior"
  },
  {
    title: "Kfz-Werkstatt Schneider, Köln",
    metric: "+212 % mehr Profilaufrufe",
    icon: Search,
    imageSrc: "https://placehold.co/400x300.png",
    aiHint: "car workshop"
  },
  {
    title: "Zahnarztpraxis Weber, München",
    metric: "Platz 3 → Platz 1",
    icon: ArrowUpRight,
    imageSrc: "https://placehold.co/400x300.png",
    aiHint: "dental clinic"
  },
];

export default function QuickProofSection() {
  return (
    <section id="beweise" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Beweise statt Versprechen.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Sehen Sie selbst, welche Ergebnisse unsere Kunden nach der Optimierung ihres Google-Unternehmensprofils erzielt haben.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {caseStudies.map((study, index) => (
            <Card key={index} className="overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="p-0">
                <Image 
                    src={study.imageSrc} 
                    alt={study.title} 
                    width={400} 
                    height={300} 
                    className="w-full h-48 object-cover" 
                    data-ai-hint={study.aiHint}
                />
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                    <study.icon className="w-8 h-8 text-foreground" />
                    <CardTitle className="text-2xl font-bold text-foreground">{study.metric}</CardTitle>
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
