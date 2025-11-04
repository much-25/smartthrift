import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Item } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ItemCardProps = {
  item: Item;
};

export function ItemCard({ item }: ItemCardProps) {
  const image = PlaceHolderImages.find(img => img.id === item.imageId);
  
  return (
    <Link href={`/item/${item.id}`} className="block h-full">
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        <CardHeader className="p-0">
          <div className="relative aspect-video">
            {image ? (
              <Image
                src={image.imageUrl}
                alt={item.name}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                No Image
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow flex flex-col">
          <Badge variant="secondary" className="mb-2 w-fit">{item.category}</Badge>
          <h3 className="font-headline text-lg font-semibold">{item.name}</h3>
          <p className="text-muted-foreground text-sm mt-1 line-clamp-2 flex-grow">{item.description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
