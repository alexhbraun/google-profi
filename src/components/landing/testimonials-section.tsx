"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Star, CheckCircle } from "lucide-react";
import { useAnimateIn } from "@/hooks/use-animate-in";

const testimonials = [
  {
    name: "Jana Ahrend",
    company: "Friseursalon Hamburg",
    quote: "Wir bekommen jetzt doppelt so viele Anfragen über Google – ohne Anzeigen. Der Service von Google-Profi war jeden Cent wert!",
    avatar: "JA",
    rating: 5,
    image: "https://ik.imagekit.io/rgqefde41/Jana%20Muller.webp?updatedAt=1755176393396",
    aiHint: "woman portrait"
  },
  {
    name: "Reinhard Schmidt",
    company: "Zahnarztpraxis",
    quote: "Die Anzahl unserer Patienten ist nach der Optimierung gestiegen. Alex ist professionell, schnell und sehr effektiv. Absolute Empfehlung!",
    avatar: "RS",
    rating: 5,
    image: "https://ik.imagekit.io/rgqefde41/Reinhard%20Schmidt.webp?updatedAt=1755177001209",
    aiHint: "man portrait"
  },
  {
    name: "Sabine Barthel",
    company: "Restaurant 'Zum Anker'",
    quote: "Endlich sind wir in der lokalen Suche sichtbar! Die Reservierungen haben sich verdreifacht. Vielen Dank an Alex und das Team.",
    avatar: "SB",
    rating: 5,
    image: "https://ik.imagekit.io/rgqefde41/sabine%20barthel.webp?updatedAt=1755177969768",
    aiHint: "woman portrait professional"
  },
];

export default function TestimonialsSection() {
    const { ref } = useAnimateIn();
  return (
    <section id="kundenstimmen" className="py-20 md:py-28">
      <div ref={ref} className="container">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Was unsere Kunden sagen.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Wir sind stolz auf unsere zufriedenen Kunden. Hier sind einige ihrer Geschichten.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col justify-between p-6 shadow-lg rounded-xl bg-card hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={testimonial.image} data-ai-hint={testimonial.aiHint} loading="lazy" className="object-cover"/>
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground text-lg">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                </div>
                <blockquote className="text-base font-medium mb-6 text-foreground italic">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Verifiziert via Google</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
