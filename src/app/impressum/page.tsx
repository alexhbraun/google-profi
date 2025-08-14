import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';

export default function Impressum() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="flex-grow container py-16 md:py-24">
        <div className="prose prose-lg max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold font-headline">Impressum</h1>
            
            <h2 className="text-xl font-semibold mt-8">Angaben gemäß § 5 TMG</h2>
            <p>
                Max Mustermann<br />
                Musterstraße 1<br />
                12345 Musterstadt<br />
            </p>

            <h2 className="text-xl font-semibold mt-8">Kontakt</h2>
            <p>
                Telefon: +49 (0) 123 456789<br />
                E-Mail: info@google-profi.de
            </p>

            <h2 className="text-xl font-semibold mt-8">Umsatzsteuer-ID</h2>
            <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                DE123456789
            </p>

            <h2 className="text-xl font-semibold mt-8">Redaktionell verantwortlich</h2>
            <p>
                Max Mustermann<br />
                Anschrift wie oben
            </p>

            <h2 className="text-xl font-semibold mt-8">EU-Streitschlichtung</h2>
            <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://ec.europa.eu/consumers/odr/</a>.<br />
                Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>

            <h2 className="text-xl font-semibold mt-8">Verbraucher­streit­beilegung/Universal­schlichtungs­stelle</h2>
            <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>

            <p className="mt-12 text-sm text-muted-foreground">
                Bitte beachten Sie: Dies ist ein Muster-Impressum. Sie müssen es an Ihre spezifischen Bedürfnisse anpassen und sicherstellen, dass es alle rechtlichen Anforderungen erfüllt.
            </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
