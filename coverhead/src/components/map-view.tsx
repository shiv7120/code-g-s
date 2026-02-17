"use client";

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const MapView = () => {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'adventure-map');

  if (!mapImage) {
    return (
      <div className="h-[400px] md:h-[600px] w-full rounded-lg bg-muted flex items-center justify-center text-center p-4">
        <p className="text-muted-foreground">Adventure map is loading...</p>
      </div>
    );
  }

  return (
    <div className="h-[400px] md:h-[600px] w-full rounded-lg overflow-hidden shadow-lg border relative group">
      <Image
        src={mapImage.imageUrl}
        alt={mapImage.description}
        width={1200}
        height={800}
        className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        data-ai-hint={mapImage.imageHint}
      />
      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
        <div className="text-center text-white p-4">
            <h3 className="text-3xl font-bold font-headline drop-shadow-md">The World Awaits</h3>
            <p className="text-lg mt-2 drop-shadow-sm max-w-md mx-auto">Your next adventure is just a click away. Discover cabins in breathtaking locations.</p>
        </div>
      </div>
    </div>
  );
};

export default MapView;
