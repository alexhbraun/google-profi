// @ts-nocheck
"use client";

import { Button } from "@/components/ui/button";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

export function CookieConsentBanner() {
  const { showBanner, accept, decline } = useCookieConsent();

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-secondary/80 backdrop-blur-sm border-t">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <h3 className="font-bold text-foreground">Cookies & Datenschutz</h3>
          <p className="text-sm text-muted-foreground">
            Wir verwenden Cookies, um unsere Website zu verbessern. Nicht notwendige Cookies (z.B. für Analyse) setzen wir nur mit Ihrer Zustimmung.
          </p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <Button onClick={accept}>Alle akzeptieren</Button>
          <Button variant="outline" onClick={decline}>Nur notwendige</Button>
        </div>
      </div>
    </div>
  );
}
