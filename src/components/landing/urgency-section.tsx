"use client";

import { Button } from "@/components/ui/button";
import { Users, CalendarClock } from "lucide-react";
import { useAnimateIn } from "@/hooks/use-animate-in";

export default function UrgencySection() {
    const { ref } = useAnimateIn();
  return (
    <section id="dringlichkeit" className="py-16 md:py-24 bg-secondary">
      <div ref={ref} className="container">
        <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-primary text-primary-foreground p-4 rounded-full mb-6 shadow-lg">
                <CalendarClock className="w-10 h-10" />
            </div>
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Wir nehmen nur 5 neue Kunden pro Monat an.</h2>
          <p className="text-muted-foreground md:text-lg mt-4">
            So stellen wir sicher, dass jedes Profil mit voller Aufmerksamkeit optimiert wird.
          </p>
          <p className="text-foreground font-semibold md:text-lg mt-2">
            Freie Plätze diesen Monat: 2
          </p>
          <div className="mt-8">
            <a href="#formular">
                <Button size="lg">Einen der Plätze sichern</Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
