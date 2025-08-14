"use server";

import { z } from 'zod';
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
    
    await addDoc(collection(db, "signups"), {
      ...validatedData,
      createdAt: serverTimestamp(),
    });

    return { success: true, data: null };

  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Ungültige Eingabedaten.' };
    }
    console.error('Analysis request failed:', error);
    return { success: false, error: 'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' };
  }
}
