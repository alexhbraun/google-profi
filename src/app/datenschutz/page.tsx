import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';

export default function Datenschutz() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="flex-grow container py-16 md:py-24">
        <div className="prose prose-lg max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold font-headline">Datenschutzerklärung</h1>
            
            <p>Verantwortlicher im Sinne der Datenschutzgesetze, insbesondere der EU-Datenschutzgrundverordnung (DSGVO), ist:</p>
            <p>
                Max Mustermann<br />
                Musterstraße 1<br />
                12345 Musterstadt<br />
                E-Mail: info@google-profi.de
            </p>
            
            <h2 className="text-xl font-semibold mt-8">Ihre Betroffenenrechte</h2>
            <p>Unter den angegebenen Kontaktdaten unseres Datenschutzbeauftragten können Sie jederzeit folgende Rechte ausüben:</p>
            <ul>
                <li>Auskunft über Ihre bei uns gespeicherten Daten und deren Verarbeitung,</li>
                <li>Berichtigung unrichtiger personenbezogener Daten,</li>
                <li>Löschung Ihrer bei uns gespeicherten Daten,</li>
                <li>Einschränkung der Datenverarbeitung, sofern wir Ihre Daten aufgrund gesetzlicher Pflichten noch nicht löschen dürfen,</li>
                <li>Widerspruch gegen die Verarbeitung Ihrer Daten bei uns und</li>
                <li>Datenübertragbarkeit, sofern Sie in die Datenverarbeitung eingewilligt haben oder einen Vertrag mit uns abgeschlossen haben.</li>
            </ul>

            <h2 className="text-xl font-semibold mt-8">Erfassung allgemeiner Informationen beim Besuch unserer Website</h2>
            <p>
                Wenn Sie auf unsere Website zugreifen, werden automatisch mittels eines Cookies Informationen allgemeiner Natur erfasst. Diese Informationen (Server-Logfiles) beinhalten etwa die Art des Webbrowsers, das verwendete Betriebssystem, den Domainnamen Ihres Internet-Service-Providers und Ähnliches.
            </p>
            
            <h2 className="text-xl font-semibold mt-8">Cookies</h2>
            <p>
                Wie viele andere Webseiten verwenden wir auch so genannte „Cookies“. Cookies sind kleine Textdateien, die von einem Websiteserver auf Ihre Festplatte übertragen werden.
            </p>
            
            <h2 className="text-xl font-semibold mt-8">Kontaktformular</h2>
            <p>
                Treten Sie bzgl. Fragen jeglicher Art per E-Mail oder Kontaktformular mit uns in Kontakt, erteilen Sie uns zum Zwecke der Kontaktaufnahme Ihre freiwillige Einwilligung.
            </p>

            <h2 className="text-xl font-semibold mt-8">Änderung unserer Datenschutzbestimmungen</h2>
            <p>
                Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen in der Datenschutzerklärung umzusetzen, z.B. bei der Einführung neuer Services. Für Ihren erneuten Besuch gilt dann die neue Datenschutzerklärung.
            </p>

             <p className="mt-12 text-sm text-muted-foreground">
                Bitte beachten Sie: Dies ist eine Muster-Datenschutzerklärung. Sie müssen sie an Ihre spezifischen Bedürfnisse anpassen und sicherstellen, dass sie alle rechtlichen Anforderungen erfüllt.
            </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
