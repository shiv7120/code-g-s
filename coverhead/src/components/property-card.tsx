import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import type { Property } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function PropertyCard({ property }: { property: Property }) {
  const image = PlaceHolderImages.find(img => img.id === property.image);

  return (
    <Card className="w-full overflow-hidden transition-all duration-300 ease-in-out group hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-accent/10 border border-border/30 hover:border-accent/50">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          {image ? (
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={image.imageHint}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-muted"></div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 grid gap-2">
        <div className="flex items-start justify-between gap-2">
            <div className="grid gap-0.5">
                <CardTitle className="text-lg font-headline tracking-tight">{property.name}</CardTitle>
                <CardDescription>{property.location}</CardDescription>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0 pt-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-semibold text-sm">{property.rating}</span>
            </div>
        </div>
        <div className="flex gap-2 flex-wrap pt-2">
          {property.amenities.map(amenity => (
            <Badge key={amenity.name} variant="secondary" className="flex items-center gap-1.5 font-normal py-1">
              <amenity.icon className="w-3.5 h-3.5 text-muted-foreground" />
              {amenity.name}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-2 flex justify-between items-center">
        <div>
            <span className="text-2xl font-bold text-primary">${property.price}</span>
            <span className="text-muted-foreground">/night</span>
        </div>
      </CardFooter>
    </Card>
  );
}
