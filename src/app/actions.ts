"use server";

import { z } from 'zod';
import { analyzeProfile } from '@/ai/flows/analyze-google-business-profile';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from "firebase/firestore"; 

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
    
    // Attempt to store signup in Firestore first.
    await addDoc(collection(db, "signups"), {
      ...validatedData,
      createdAt: serverTimestamp(),
    });

    // Then, attempt to get the AI analysis.
    try {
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

    } catch (aiError) {
      console.error("AI analysis failed, but data was saved to Firestore:", aiError);
      // AI analysis failed, but the primary action (saving data) succeeded.
      // Return success but with no data, so the UI can handle it gracefully.
      return { success: true, data: null };
    }

  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Ungültige Eingabedaten.' };
    }
    console.error('Analysis request failed:', error);
    return { success: false, error: 'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' };
  }
}
