import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-background/30 backdrop-blur-lg">
      <div className="container flex h-20 items-center justify-between">
        <Logo />
        <a href="#formular" className="hidden md:block">
          <Button>
            Kostenlose Analyse anfordern
          </Button>
        </a>
      </div>
    </header>
  );
}
