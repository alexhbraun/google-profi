import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Jana Müller",
    company: "Friseursalon Hamburg",
    quote: "Wir bekommen jetzt doppelt so viele Anfragen über Google – ohne Anzeigen. Der Service war jeden Cent wert!",
    avatar: "JM",
  },
  {
    name: "Max Weber",
    company: "Zahnarzt München",
    quote: "Unser Umsatz ist nach der Optimierung deutlich gestiegen. Professionell, schnell und sehr effektiv. Absolute Empfehlung!",
    avatar: "MW",
  },
  {
    name: "Sabine Keller",
    company: "Restaurant 'Zum Anker'",
    quote: "Endlich sind wir in der lokalen Suche sichtbar! Die Reservierungen haben sich verdreifacht. Vielen Dank an das Team.",
    avatar: "SK",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="kundenstimmen" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Unsere Kunden berichten.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Wir sind stolz auf unsere zufriedenen Kunden. Hier sind einige ihrer Geschichten.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col justify-between">
              <CardContent className="p-6">
                <blockquote className="text-lg italic border-l-4 border-primary pl-4 mb-6">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
