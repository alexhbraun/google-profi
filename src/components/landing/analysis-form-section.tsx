"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2, ThumbsUp, Lightbulb } from "lucide-react"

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
  const { toast } = useToast()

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
    
    const response = await handleAnalysisRequest(values)

    if (response.success && response.data) {
      setResult(response.data)
      toast({
        title: "Analyse erfolgreich!",
        description: "Ihre KI-basierte Analyse ist hier.",
        variant: "default",
      })
    } else {
      toast({
        title: "Fehler bei der Analyse",
        description: response.error || "Ein unbekannter Fehler ist aufgetreten.",
        variant: "destructive",
      })
    }

    setIsLoading(false)
  }
  
  return (
    <section id="formular" className="py-20 md:py-28">
      <div className="container grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Jeder Tag ohne optimiertes Google-Profil kostet Sie Kunden.</h2>
          <p className="text-muted-foreground md:text-lg">
            Holen Sie sich jetzt Ihre kostenlose, KI-gestützte Analyse. Innerhalb von Sekunden erhalten Sie eine klare Übersicht über den Ist-Zustand Ihres Google-Unternehmensprofils und konkrete Verbesserungsvorschläge.
          </p>
          <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-foreground/10 text-foreground rounded-full p-2">
                    <ThumbsUp className="w-6 h-6"/>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-foreground">Unverbindlich & Kostenlos</h3>
                    <p className="text-muted-foreground">Kein Risiko, nur Chancen.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-foreground/10 text-foreground rounded-full p-2">
                    <Lightbulb className="w-6 h-6"/>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-foreground">Sofortige Einblicke</h3>
                    <p className="text-muted-foreground">Erfahren Sie, wo Sie stehen und was möglich ist.</p>
                </div>
              </div>
          </div>
        </div>
        
        <div>
        {!result ? (
            <Card className="p-6 md:p-8 shadow-lg bg-white/10 backdrop-blur-lg border border-white/20">
            <CardHeader>
                <CardTitle className="text-2xl font-headline text-foreground">Fordern Sie jetzt Ihre kostenlose Analyse an</CardTitle>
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
            </CardContent>
            </Card>
        ) : (
            <Card className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 md:p-8 animate-in fade-in-50">
                <CardHeader>
                    <CardTitle className="text-2xl text-foreground font-headline">Ihre Analyse-Ergebnisse</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="text-xl font-semibold mb-2 text-foreground">Zusammenfassung</h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{result.summary}</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-2 text-foreground">Empfehlungen</h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{result.recommendations}</p>
                    </div>
                    <Button onClick={() => setResult(null)} variant="outline" className="w-full">Neue Analyse anfordern</Button>
                </CardContent>
            </Card>
        )}
        </div>
      </div>
    </section>
  )
}
