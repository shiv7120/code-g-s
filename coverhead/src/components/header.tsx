import { MountainSnow } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <MountainSnow className="h-7 w-7 text-primary" />
          <span className="text-2xl font-bold text-primary font-headline">
            CabinQuest
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="#properties">Properties</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="#map">Map</Link>
          </Button>
          <Button variant="ghost">Contact</Button>
        </nav>
        <div className="flex items-center gap-4">
          <Button className="hidden md:flex bg-accent hover:bg-accent/90 text-accent-foreground transition-transform hover:scale-105 shadow-md shadow-accent/20 hover:shadow-accent/30">
            Book Now
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                  <MountainSnow className="h-6 w-6 text-primary" />
                  <span className="sr-only">CabinQuest</span>
                </Link>
                <Link href="#properties" className="text-muted-foreground hover:text-foreground">
                  Properties
                </Link>
                <Link href="#map" className="text-muted-foreground hover:text-foreground">
                  Map
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground">
                  Contact
                </Link>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground mt-4 transition-transform hover:scale-105 shadow-lg shadow-accent/20 hover:shadow-accent/40">
                  Book Now
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
