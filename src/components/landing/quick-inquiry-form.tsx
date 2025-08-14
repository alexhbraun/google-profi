// @ts-nocheck
"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { handleAnalysisRequest } from "@/app/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name ist erforderlich." }),
  email: z.string().email({ message: "E-Mail ist erforderlich." }),
});

export function QuickInquiryForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);

    const response = await handleAnalysisRequest({
      ...values,
      companyName: "N/A (Kurzanfrage)",
    });

    if (response.success) {
      setIsSubmitted(true);
      toast({
        title: "Danke!",
        description: "Ihre Anfrage wurde übermittelt. Sie erhalten Ihre Analyse in Kürze per E-Mail.",
        variant: "default",
      });
      form.reset();
    } else {
      toast({
        title: "Fehler bei der Anfrage",
        description: response.error || "Ein unbekannter Fehler ist aufgetreten.",
        variant: "destructive",
      });
    }

    setIsLoading(false);
  }

  if (isSubmitted) {
    return (
      <div className="p-4 bg-primary/10 rounded-md text-center">
        <p className="text-sm font-medium text-primary-foreground">
          Vielen Dank für Ihre Anfrage! Wir melden uns in Kürze.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input type="email" placeholder="E-Mail" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Analyse anfordern
        </Button>
      </form>
    </Form>
  );
}
