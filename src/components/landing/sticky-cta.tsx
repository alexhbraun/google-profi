"use client";

import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

export default function StickyCTA() {
    const isMobile = useIsMobile();

    if (!isMobile) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm p-4 border-t z-50 md:hidden animate-fade-in-up">
            <a href="#formular">
                <Button size="lg" className="w-full">
                    Kostenlose Analyse anfordern
                </Button>
            </a>
        </div>
    );
}
