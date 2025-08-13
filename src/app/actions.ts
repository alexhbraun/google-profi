"use server";

import { z } from 'zod';
import { analyzeProfile } from '@/ai/flows/analyze-google-business-profile';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name ist erforderlich." }),
  companyName: z.string().min(2, { message: "Firmenname ist erforderlich." }),
  phone: z.string().optional(),
  email: z.string().email({ message: "Ungültige E-Mail-Adresse." }),
  website: z.string().url({ message: "Ungültige URL." }).optional().or(z.literal('')),
});

export async function handleAnalysisRequest(values: z.infer<typeof formSchema>) {
  try {
    const validatedData = formSchema.parse(values);
    
    const profileDescription = `
      Führe eine Analyse des Google-Unternehmensprofils für das folgende Unternehmen durch:
      - Firmenname: ${validatedData.companyName}
      - Webseite: ${validatedData.website || 'Nicht angegeben'}
      - Ansprechpartner: ${validatedData.name}
      - Kontakt-E-Mail: ${validatedData.email}
      
      Der Fokus der Analyse sollte darauf liegen, wie das Unternehmen sein lokales Suchranking verbessern kann.
      Erstelle eine prägnante Zusammenfassung und eine Liste mit umsetzbaren Empfehlungen.
    `;
    
    const result = await analyzeProfile({ profileDescription });
    
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Ungültige Eingabedaten.' };
    }
    console.error('Analysis request failed:', error);
    return { success: false, error: 'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' };
  }
}
