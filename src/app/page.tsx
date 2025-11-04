import Image from 'next/image';
import { Search } from 'lucide-react';
import { items, categories } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ItemCard } from '@/components/item-card';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[400px] md:h-[500px] bg-primary/10">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto flex flex-col items-center justify-center h-full text-center text-white">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
            Trade, Don't Trash
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl font-body drop-shadow-md">
            Join the ThriftSwap community and give your pre-loved items a new life.
          </p>
          <div className="mt-8 w-full max-w-lg">
            <form>
              <div className="relative">
                <Input
                  type="search"
                  name="query"
                  placeholder="Search for anything..."
                  className="h-12 pl-4 pr-12 text-foreground"
                />
                <Button type="submit" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10">
                  <Search className="h-5 w-5" />
                  <span className="sr-only">Search</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto">
          <h2 className="text-3xl font-headline text-center mb-4">Latest Listings</h2>
          <div className="flex justify-center mb-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button key={category} variant={category === 'All' ? 'default' : 'outline'}>
                  {category}
                </Button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
