// @ts-nocheck
"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2, ShieldCheck, Clock, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { handleAnalysisRequest } from "@/app/actions"
import type { AnalyzeProfileOutput } from "@/ai/flows/analyze-google-business-profile"
import { useAnimateIn } from "@/hooks/use-animate-in";


const formSchema = z.object({
  name: z.string().min(2, { message: "Name muss mindestens 2 Zeichen lang sein." }),
  companyName: z.string().min(2, { message: "Firmenname muss mindestens 2 Zeichen lang sein." }),
  phone: z.string().optional(),
  email: z.string().email({ message: "Bitte geben Sie eine gültige E-Mail-Adresse ein." }),
  website: z.string().url({ message: "Bitte geben Sie eine gültige URL ein (z.B. https://beispiel.de)." }).optional().or(z.literal('')),
});

export default function AnalysisFormSection() {
  const [result, setResult] = useState<AnalyzeProfileOutput | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast()
  const { ref } = useAnimateIn();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      companyName: "",
      phone: "",
      email: "",
      website: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setResult(null)
    setIsSubmitted(false);
    
    const response = await handleAnalysisRequest(values)

    if (response.success) {
        if (response.data) {
            setResult(response.data);
        } else {
            // AI Analysis was not available, but data was saved.
            setIsSubmitted(true);
            toast({
                title: "Danke!",
                description: "Ihre Anfrage wurde übermittelt. Sie erhalten Ihre Analyse in Kürze per E-Mail.",
                variant: "default",
            });
        }
    } else {
      toast({
        title: "Fehler bei der Anfrage",
        description: response.error || "Ein unbekannter Fehler ist aufgetreten.",
        variant: "destructive",
      })
    }

    setIsLoading(false)
  }
  
  return (
    <section id="formular" className="py-16 md:py-28">
      <div ref={ref} className="container grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Jeder Tag ohne optimiertes Google-Profil kostet Sie Kunden.</h2>
          <p className="text-muted-foreground md:text-lg">
            In nur 24 Stunden erhalten Sie eine klare Übersicht über den Ist-Zustand Ihres Google-Profils und konkrete Verbesserungsvorschläge.
          </p>
          <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 text-primary">
                    <ShieldCheck className="w-6 h-6"/>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-foreground">Unverbindlich & kostenlos</h3>
                    <p className="text-muted-foreground">Keine versteckten Kosten, keine Verpflichtungen.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 text-primary">
                    <Clock className="w-6 h-6"/>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-foreground">Analyse in &lt; 24h</h3>
                    <p className="text-muted-foreground">Sie erhalten Ihr Ergebnis schnell und unkompliziert.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 text-primary">
                    <Mail className="w-6 h-6"/>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-foreground">100% Datenschutz</h3>
                    <p className="text-muted-foreground">Ihre Daten sind bei uns sicher und werden vertraulich behandelt.</p>
                </div>
              </div>
          </div>
        </div>
        
        <div>
        {!result && !isSubmitted ? (
            <Card className="p-4 md:p-8 bg-card/60 backdrop-blur-lg border-white/20 shadow-lg animate-fade-in-up rounded-xl">
            <CardHeader>
                <CardTitle className="text-xl font-headline text-foreground">Fordern Sie jetzt Ihre kostenlose Analyse an</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                            <FormLabel>Ihr Name</FormLabel>
                            <FormControl><Input placeholder="Max Mustermann" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="companyName" render={({ field }) => (
                            <FormItem>
                            <FormLabel>Firmenname</FormLabel>
                            <FormControl><Input placeholder="Malerbetrieb Schmidt" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                        <FormLabel>Telefonnummer (Optional)</FormLabel>
                        <FormControl><Input placeholder="+49 123 456789" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                        <FormLabel>E-Mail-Adresse</FormLabel>
                        <FormControl><Input placeholder="max@beispiel.de" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="website" render={({ field }) => (
                        <FormItem>
                        <FormLabel>Webseite (Optional)</FormLabel>
                        <FormControl><Input placeholder="https://www.meinefirma.de" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )} />
                    <Button type="submit" size="lg" className="w-full font-semibold" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Kostenlose Analyse anfordern
                    </Button>
                </form>
                </Form>
                <p className="text-xs text-muted-foreground mt-4 text-center">
                    100 % DSGVO‑konform. Wir verwenden Ihre Daten ausschließlich zur Analyse.
                </p>
            </CardContent>
            </Card>
        ) : (
             <Card className="bg-card/60 backdrop-blur-lg border border-white/20 p-6 md:p-8 animate-in fade-in-50 rounded-xl">
                <CardHeader>
                    <CardTitle className="text-xl text-foreground font-headline">
                        {result ? 'Ihre Analyse-Ergebnisse' : 'Vielen Dank!'}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {result ? (
                        <>
                            <div>
                                <h3 className="text-lg font-semibold mb-2 text-foreground">Zusammenfassung</h3>
                                <p className="text-muted-foreground whitespace-pre-wrap">{result.summary}</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold mb-2 text-foreground">Empfehlungen</h3>
                                <p className="text-muted-foreground whitespace-pre-wrap">{result.recommendations}</p>
                            </div>
                        </>
                    ) : (
                        <p className="text-muted-foreground">
                            Ihre Anfrage wurde erfolgreich übermittelt. Wir haben mit der Analyse begonnen und werden Ihnen die Ergebnisse in Kürze per E-Mail zusenden.
                        </p>
                    )}
                    <Button onClick={() => { setResult(null); setIsSubmitted(false); }} variant="outline" className="w-full">Neue Analyse anfordern</Button>
                </CardContent>
            </Card>
        )}
        </div>
      </div>
    </section>
  )
}
