import { Header } from '@/components/header';
import { PropertyList } from '@/components/property-list';
import MapView from '@/components/map-view';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image')!;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative py-32 md:py-48 flex items-center justify-center text-center">
          <div className="absolute inset-0">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              priority
              className="object-cover brightness-50"
              data-ai-hint={heroImage.imageHint}
            />
          </div>
          <div className="relative z-10 container mx-auto px-4 text-white">
            <h1 className="text-4xl md:text-6xl font-bold font-headline text-white mb-4 drop-shadow-lg [text-shadow:0_3px_6px_rgba(0,0,0,0.5)]">
              Find Your Perfect Escape
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 drop-shadow-md [text-shadow:0_2px_4px_rgba(0,0,0,0.5)]">
              Discover breathtaking cabins and lodges for your next adventure.
              Unplug, unwind, and reconnect with nature.
            </p>
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-accent/40">
              <Link href="#properties">Explore Properties</Link>
            </Button>
          </div>
        </section>

        <section id="properties" className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12 text-primary">
              Featured Properties
            </h2>
            <PropertyList />
          </div>
        </section>

        <section id="map" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12 text-primary">
              Explore Locations
            </h2>
            <MapView />
          </div>
        </section>
      </main>

      <footer className="py-8 bg-primary text-primary-foreground/80">
        <div className="container mx-auto text-center px-4">
          <p>&copy; {new Date().getFullYear()} CabinQuest. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
