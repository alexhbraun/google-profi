"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useAnimateIn } from "@/hooks/use-animate-in";

export default function HeroSection() {
  const { ref } = useAnimateIn();

  return (
    <section id="home" className="py-20 md:py-28 lg:py-36">
      <div ref={ref} className="container grid gap-12 lg:grid-cols-2 lg:gap-24 items-center">
        <div className="flex flex-col justify-center space-y-6">
          <h1 className="text-3xl font-extrabold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl font-headline text-foreground">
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
        </div>
        <div className="relative flex items-center justify-center">
            <Image
                src="https://ik.imagekit.io/rgqefde41/ChatGPT%20Image%20Aug%2013,%202025,%2007_52_22%20PM.webp?updatedAt=1755107669738"
                alt="Vorher/Nachher Vergleich der Google Profil Optimierung"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl"
                data-ai-hint="interface comparison"
                priority
            />
        </div>
      </div>
    </section>
  );
}
