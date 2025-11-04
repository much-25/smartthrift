'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { items as allItems, categories } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ItemCard } from '@/components/item-card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import type { Item } from '@/lib/types';

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  const searchQuery = searchParams.get('query') || '';
  const categoryQuery = searchParams.get('category') || 'All';
  const distanceQuery = searchParams.get('distance') === 'true';

  const [displayedItems, setDisplayedItems] = useState<Item[]>([]);
  const [inputValue, setInputValue] = useState(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState(categoryQuery);
  const [distanceFilter, setDistanceFilter] = useState(distanceQuery);

  useEffect(() => {
    let filtered = allItems;

    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    if(distanceFilter) {
      // This is a mock filter. In a real app, you'd calculate distance.
      // For now, let's just show items from user1 and user3 as "nearby".
      const nearbyUserIds = ['user1', 'user3'];
      filtered = filtered.filter(item => nearbyUserIds.includes(item.ownerId));
    }
    
    setDisplayedItems(filtered);
    setInputValue(searchQuery);
    setSelectedCategory(categoryQuery);
    setDistanceFilter(distanceQuery);

  }, [searchQuery, categoryQuery, distanceQuery]);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateUrlParams(inputValue, selectedCategory, distanceFilter);
  };
  
  const handleCategoryClick = (category: string) => {
    const newCategory = category === selectedCategory ? 'All' : category;
    setSelectedCategory(newCategory);
    updateUrlParams(inputValue, newCategory, distanceFilter);
  };

  const handleDistanceChange = (checked: boolean) => {
    setDistanceFilter(checked);
    updateUrlParams(inputValue, selectedCategory, checked);
  };

  const updateUrlParams = (query: string, category: string, distance: boolean) => {
    const params = new URLSearchParams();
    if (query) {
      params.set('query', query);
    }
    if (category && category !== 'All') {
      params.set('category', category);
    }
    if (distance) {
      params.set('distance', 'true');
    }
    router.push(`/?${params.toString()}`);
  }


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
            Join the SmartThrifting community and give your pre-loved items a new life.
          </p>
          <div className="mt-8 w-full max-w-lg">
            <form onSubmit={handleSearchSubmit}>
              <div className="relative">
                <Input
                  type="search"
                  name="query"
                  placeholder="Search for anything..."
                  className="h-12 pl-4 pr-12 text-foreground"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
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
          <h2 className="text-3xl font-headline text-center mb-4">
            {searchQuery ? `Results for "${searchQuery}"` : 'Latest Listings'}
          </h2>
          <div className="flex flex-col items-center mb-8 gap-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button 
                  key={category} 
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => handleCategoryClick(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="distance-filter" checked={distanceFilter} onCheckedChange={handleDistanceChange} />
              <Label htmlFor="distance-filter">Filter by distance (under 30km)</Label>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedItems.length > 0 ? (
              displayedItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground">
                No items found.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
