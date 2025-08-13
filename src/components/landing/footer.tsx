import { Logo } from "@/components/logo";
import { Mail, Phone, MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground">Mehr Kunden. Weniger Werbungskosten.</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Kontakt</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-foreground" /> <span>+49 123 456789</span></li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-foreground" /> <span>info@google-profi.de</span></li>
              <li className="flex items-center gap-2"><MessageSquare className="w-4 h-4 text-foreground" /> <span>WhatsApp</span></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Rechtliches</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Impressum</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Datenschutz</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Google-Profi. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
