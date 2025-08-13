import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

const comparisonData = [
  { feature: "Umsetzung in 3–5 Tagen", profi: true, diy: false, agencies: 'warn' },
  { feature: "Spezialisierung auf Google Unternehmensprofil", profi: true, diy: false, agencies: false },
  { feature: "Klare, feste Preise", profi: true, diy: true, agencies: false },
  { feature: "Laufende Betreuung möglich", profi: true, diy: false, agencies: 'warn' },
];

const StatusIcon = ({ status }: { status: boolean | 'warn' }) => {
    if (status === true) return <CheckCircle2 className="w-6 h-6 text-primary mx-auto" />;
    if (status === false) return <XCircle className="w-6 h-6 text-destructive mx-auto" />;
    if (status === 'warn') return <AlertTriangle className="w-6 h-6 text-yellow-500 mx-auto" />;
    return null;
}

export default function ComparisonSection() {
  return (
    <section id="vergleich" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Warum wir der bessere Weg sind.</h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Sparen Sie Zeit, Nerven und Geld. Wir sind die Spezialisten, die Ihr Google-Profil auf Erfolgskurs bringen.
          </p>
        </div>

        <Card>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[40%] text-lg text-foreground">Feature</TableHead>
                        <TableHead className="text-center text-lg text-foreground font-semibold">Google-Profi</TableHead>
                        <TableHead className="text-center text-lg text-foreground">Selbst machen</TableHead>
                        <TableHead className="text-center text-lg text-foreground">Andere Agenturen</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {comparisonData.map((item) => (
                        <TableRow key={item.feature}>
                            <TableCell className="font-medium text-base text-foreground">{item.feature}</TableCell>
                            <TableCell className="text-center"><StatusIcon status={item.profi} /></TableCell>
                            <TableCell className="text-center"><StatusIcon status={item.diy} /></TableCell>
                            <TableCell className="text-center"><StatusIcon status={item.agencies} /></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>
        
        <div className="text-center mt-12">
            <a href="#formular">
                <Button size="lg">Jetzt den besseren Weg wählen</Button>
            </a>
        </div>
      </div>
    </section>
  );
}
