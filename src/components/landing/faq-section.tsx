"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useAnimateIn } from "@/hooks/use-animate-in";

const faqs = [
  {
    question: "Was genau optimieren Sie an meinem Google Unternehmensprofil?",
    answer: "Wir optimieren alle erfolgsrelevanten Bereiche: Stammdaten (Name, Adresse, Telefon), die Auswahl der passenden Haupt- und Nebenkategorien, erstellen ansprechende Beschreibungstexte, prüfen und optimieren Ihre Fotos, entwickeln eine Strategie zum Sammeln von Kundenbewertungen und beraten Sie bei der regelmäßigen Erstellung von Beiträgen.",
  },
  {
    question: "Wie lange dauert es, bis ich Ergebnisse sehe?",
    answer: "Die komplette Erst-Optimierung Ihres Profils dauert in der Regel nur 3 bis 5 Werktage. Die ersten positiven Effekte, wie eine verbesserte Sichtbarkeit und mehr Anfragen, sind oft schon innerhalb der ersten Wochen nach der Optimierung messbar.",
  },
  {
    question: "Muss ich ein monatliches Abo abschließen?",
    answer: "Nein, unsere Kernleistung ist eine einmalige, vollständige Optimierung zu einem Festpreis. Wir bieten zwar eine optionale, laufende Betreuung für kontinuierliches Wachstum an, diese ist aber jederzeit monatlich kündbar und keine Voraussetzung.",
  },
  {
    question: "Was kostet die Optimierung meines Profils?",
    answer: "Unsere einmalige Komplett-Optimierung kostet je nach Zustand und Branche zwischen 300 € und 500 €. Für einen genauen Preis fordern Sie einfach unsere kostenlose und unverbindliche Erstanalyse an. So wissen Sie genau, welche Investition auf Sie zukommt.",
  },
  {
    question: "Garantieren Sie mir eine Top-3-Platzierung bei Google?",
    answer: "Eine feste Platzierung kann niemand seriös garantieren, da der Google-Algorithmus von vielen Faktoren, inklusive dem Wettbewerb, abhängt. Wir garantieren Ihnen jedoch, dass wir alle bewährten und aktuellen Techniken anwenden, um Ihr Profil maximal zu stärken und Ihre Sichtbarkeit deutlich und messbar zu verbessern.",
  },
];


export default function FaqSection() {
    const { ref } = useAnimateIn();
  return (
    <section id="faq" className="py-20 md:py-28 bg-secondary">
      <div ref={ref} className="container max-w-3xl">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Häufig gestellte Fragen</h2>
          <p className="text-muted-foreground md:text-lg">
            Antworten auf die wichtigsten Fragen.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">
                        {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                        {faq.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </div>
    </section>
  );
}
