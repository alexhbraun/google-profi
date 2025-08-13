"use client";
// @ts-nocheck
import { Logo } from "@/components/logo";
import { Mail, Phone, MessageSquare } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

export default function Footer() {
    const { openBanner } = useCookieConsent();
  return (
    <footer className="bg-secondary text-foreground">
      <div className="container py-12">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground">Mehr Kunden. Weniger Werbungskosten.</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Kontakt</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="tel:+49123456789" className="flex items-center gap-2 hover:text-primary"><Phone className="w-4 h-4 text-primary" /> <span>+49 123 456789</span></a></li>
              <li><a href="mailto:info@google-profi.de" className="flex items-center gap-2 hover:text-primary"><Mail className="w-4 h-4 text-primary" /> <span>info@google-profi.de</span></a></li>
              <li><a href="https://wa.me/49123456789" className="flex items-center gap-2 hover:text-primary"><MessageSquare className="w-4 h-4 text-primary" /> <span>WhatsApp</span></a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Rechtliches</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Impressum</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Datenschutz</a></li>
              <li><button onClick={openBanner} className="text-muted-foreground hover:text-primary transition-colors">Cookie-Einstellungen ändern</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Kurzanfrage</h4>
            <form className="space-y-2">
                <Input placeholder="Name" />
                <Input type="email" placeholder="E-Mail" />
                <Button className="w-full">Analyse anfordern</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Google-Profi. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
