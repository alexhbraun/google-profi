import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Users } from "lucide-react";

export default function UrgencySection() {
  return (
    <section id="dringlichkeit" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-foreground text-primary-foreground p-4 rounded-full mb-6">
                <Users className="w-10 h-10" />
            </div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Wir nehmen nur 5 neue Kunden pro Monat an.</h2>
          <p className="text-muted-foreground md:text-lg mt-4">
            So stellen wir sicher, dass jedes Profil die volle Aufmerksamkeit erhält, die es für maximale Ergebnisse verdient. Qualität vor Quantität – das ist unser Versprechen.
          </p>
          <div className="mt-8">
            <a href="#formular">
                <Button size="lg">Einen der 5 Plätze sichern</Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
