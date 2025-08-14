"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, XCircle, AlertTriangle, Clock, Target, Tag, Handshake } from "lucide-react";
import { useAnimateIn } from "@/hooks/use-animate-in";

const comparisonData = [
  { feature: "Umsetzung in 3–5 Tagen", profi: true, diy: false, agencies: 'warn', icon: Clock },
  { feature: "Spezialisierung auf Google Unternehmensprofil", profi: true, diy: false, agencies: false, icon: Target },
  { feature: "Klare, feste Preise", profi: true, diy: true, agencies: false, icon: Tag },
  { feature: "Laufende Betreuung möglich", profi: true, diy: false, agencies: 'warn', icon: Handshake },
];

const StatusIcon = ({ status }: { status: boolean | 'warn' }) => {
    if (status === true) return <CheckCircle2 className="w-6 h-6 text-primary mx-auto" />;
    if (status === false) return <XCircle className="w-6 h-6 text-destructive mx-auto" />;
    if (status === 'warn') return <AlertTriangle className="w-6 h-6 text-yellow-500 mx-auto" />;
    return null;
}

export default function ComparisonSection() {
    const { ref } = useAnimateIn();
  return (
    <section id="vergleich" className="py-16 md:py-24 bg-secondary">
      <div ref={ref} className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Warum wir der bessere Weg sind.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Sparen Sie Zeit, Nerven und Geld. Wir sind die Spezialisten, die Ihr Google-Profil richtig trimmen.
          </p>
        </div>

        <Card className="rounded-xl border shadow-lg">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[40%] text-base text-foreground">Feature</TableHead>
                        <TableHead className="text-center text-base text-foreground font-semibold">Google-Profi</TableHead>
                        <TableHead className="text-center text-base text-foreground">Selbst machen</TableHead>
                        <TableHead className="text-center text-base text-foreground">Andere Agenturen</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {comparisonData.map((item) => (
                        <TableRow key={item.feature}>
                            <TableCell className="font-medium text-sm text-foreground flex items-center gap-3">
                                <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
                                <span>{item.feature}</span>
                            </TableCell>
                            <TableCell className="text-center"><StatusIcon status={item.profi} /></TableCell>
                            <TableCell className="text-center"><StatusIcon status={item.diy} /></TableCell>
                            <TableCell className="text-center"><StatusIcon status={item.agencies} /></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>
        
        <p className="text-center text-sm text-muted-foreground mt-4">Kosten/Nutzen transparent – keine Laufzeitbindung.</p>

        <div className="text-center mt-12">
            <a href="#preise">
                <Button size="lg">Jetzt den besseren Weg wählen</Button>
            </a>
        </div>
      </div>
    </section>
  );
}
