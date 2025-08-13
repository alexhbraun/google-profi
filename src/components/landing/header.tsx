import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Logo />
        <a href="#formular">
          <Button>
            Kostenlose Analyse anfordern
          </Button>
        </a>
      </div>
    </header>
  );
}
