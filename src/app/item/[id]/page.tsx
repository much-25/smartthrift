import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { User, MapPin, MessageSquare } from 'lucide-react';
import { items, users } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { BarterSuggestions } from './barter-suggestions';
import { RatingStars } from '@/components/rating-stars';

export default function ItemPage({ params }: { params: { id: string } }) {
  const item = items.find((i) => i.id === params.id);
  if (!item) {
    notFound();
  }

  const owner = users.find((u) => u.id === item.ownerId);
  const image = PlaceHolderImages.find((img) => img.id === item.imageId);
  const ownerAvatar = owner ? PlaceHolderImages.find((img) => img.id === owner.avatarImageId) : null;

  return (
    <div className="container mx-auto py-12 md:py-16">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2">
          <Card className="overflow-hidden">
            <div className="relative w-full aspect-[4/3]">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                  priority
                />
              )}
            </div>
          </Card>
          <div className="mt-8">
            <Badge variant="secondary">{item.category}</Badge>
            <h1 className="text-4xl font-headline mt-2">{item.name}</h1>
            <p className="text-muted-foreground mt-4 font-body text-lg leading-relaxed">{item.description}</p>
          </div>
          <Separator className="my-8" />
          <BarterSuggestions />
        </div>
        
        <div className="space-y-8">
          {owner && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    {ownerAvatar && <AvatarImage src={ownerAvatar.imageUrl} alt={owner.name} />}
                    <AvatarFallback>{owner.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm text-muted-foreground">Listed by</p>
                    <Link href={`/profile/${owner.id}`}>
                      <h3 className="text-xl font-semibold hover:underline">{owner.name}</h3>
                    </Link>
                     <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <RatingStars rating={owner.rating} />
                        <span>({owner.rating.toFixed(1)})</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" asChild>
                   <Link href={`/chat/${owner.id}`}>
                    <MessageSquare className="mr-2 h-4 w-4" /> Propose Trade
                   </Link>
                </Button>
                <div className="text-sm text-muted-foreground space-y-2">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>Located in New York, NY</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{owner.joinDate}</span>
                    </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
