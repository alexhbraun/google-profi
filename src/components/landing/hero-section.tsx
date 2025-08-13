import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="home" className="py-20 md:py-28 lg:py-36">
      <div className="container grid gap-12 lg:grid-cols-2 lg:gap-24 items-center">
        <div className="flex flex-col justify-center space-y-6">
          <h1 className="text-2xl font-extrabold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl font-headline text-foreground">
            Mehr Kunden von Google – ohne einen Cent für Werbung
          </h1>
          <p className="max-w-[600px] text-muted-foreground md:text-xl">
            In nur 3–5 Tagen optimieren wir Ihr Google-Unternehmensprofil so, dass Sie in der lokalen Suche ganz oben erscheinen und mehr Anrufe, Anfragen und Kunden erhalten.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#formular">
              <Button size="lg" className="w-full sm:w-auto font-semibold">
                Kostenlose Analyse anfordern
              </Button>
            </a>
          </div>
          <div className="flex items-center gap-6 pt-4">
            <Card className="p-4 bg-card/60 backdrop-blur-lg border border-white/20 shadow-lg">
              <CardContent className="p-0 flex items-center">
                <div className="font-semibold text-foreground text-base">Über 125 optimierte Profile in 2024</div>
              </CardContent>
            </Card>
            <div className="flex items-center gap-2">
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <div className="flex flex-col items-center leading-tight">
                <span className="font-bold text-foreground text-base">5,0 / 5</span>
              </div>
               <span className="text-muted-foreground text-sm">(100% Weiterempfehlung)</span>
            </div>
          </div>
        </div>
        <div className="relative flex items-center justify-center">
            <Image
                src="https://ik.imagekit.io/rgqefde41/ChatGPT%20Image%20Aug%2013,%202025,%2007_52_22%20PM.webp?updatedAt=1755107669738"
                alt="Vorher/Nachher Vergleich der Google Profil Optimierung"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl"
                data-ai-hint="interface comparison"
            />
        </div>
      </div>
    </section>
  );
}
