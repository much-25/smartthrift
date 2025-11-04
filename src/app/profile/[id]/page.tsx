import { notFound } from 'next/navigation';
import { MapPin, User as UserIcon, BarChart, Package, Recycle } from 'lucide-react';
import { users, items as allItems } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ItemCard } from '@/components/item-card';
import { RatingStars } from '@/components/rating-stars';

export default function ProfilePage({ params }: { params: { id: string } }) {
  const user = users.find((u) => u.id === params.id);
  if (!user) {
    notFound();
  }

  const userItems = allItems.filter((item) => item.ownerId === user.id);
  const userAvatar = PlaceHolderImages.find((img) => img.id === user.avatarImageId);
  
  return (
    <div className="container mx-auto py-12 md:py-16">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-1 space-y-8">
          <Card>
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={user.name} />}
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h1 className="text-2xl font-headline">{user.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <RatingStars rating={user.rating} />
                <span className="text-muted-foreground text-sm">({user.rating.toFixed(1)} from {user.reviews.length} reviews)</span>
              </div>
               <div className="text-sm text-muted-foreground mt-2 space-y-1">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>New York, NY</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <UserIcon className="h-4 w-4" />
                        <span>{user.joinDate}</span>
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <BarChart className="text-primary"/>
                Environmental Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Package className="h-5 w-5"/>
                    <span>Items Traded</span>
                  </div>
                  <span className="font-bold text-lg">{user.stats.itemsTraded}</span>
               </div>
               <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Recycle className="h-5 w-5"/>
                    <span>Waste Reduced</span>
                  </div>
                  <span className="font-bold text-lg">{user.stats.wasteReduced} kg</span>
               </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-12">
            <div>
                <h2 className="text-2xl font-headline mb-4">{user.name}'s Listings</h2>
                {userItems.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                        {userItems.map(item => <ItemCard key={item.id} item={item} />)}
                    </div>
                ) : (
                    <p className="text-muted-foreground">This user has no active listings.</p>
                )}
            </div>

            <div>
                <h2 className="text-2xl font-headline mb-4">Reviews</h2>
                 {user.reviews.length > 0 ? (
                    <div className="space-y-6">
                        {user.reviews.map(review => {
                            const author = users.find(u => u.id === review.authorId);
                            const authorAvatar = author ? PlaceHolderImages.find(img => img.id === author.avatarImageId) : null;
                            return (
                                <div key={review.id} className="flex gap-4">
                                    <Avatar className="h-10 w-10 mt-1">
                                      {authorAvatar && <AvatarImage src={authorAvatar.imageUrl} alt={author?.name} />}
                                      <AvatarFallback>{author?.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold">{author?.name}</p>
                                            <span className="text-xs text-muted-foreground">{review.date}</span>
                                        </div>
                                        <RatingStars rating={review.rating} />
                                        <p className="mt-1 text-muted-foreground">{review.comment}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                 ) : (
                    <p className="text-muted-foreground">No reviews yet.</p>
                 )}
            </div>
        </div>
      </div>
    </div>
  );
}
