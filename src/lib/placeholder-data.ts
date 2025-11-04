import type { Item, User } from './types';

export const users: User[] = [
  {
    id: 'user1',
    name: 'Alice',
    avatarImageId: 'user-avatar-1',
    rating: 4.8,
    joinDate: 'Joined March 2023',
    stats: {
      itemsTraded: 12,
      wasteReduced: 25,
    },
    reviews: [
      { id: 'review1', authorId: 'user2', rating: 5, comment: 'Great trade, item was exactly as described!', date: '2 days ago' },
      { id: 'review2', authorId: 'user3', rating: 4, comment: 'Smooth transaction.', date: '1 month ago' },
    ],
  },
  {
    id: 'user2',
    name: 'Bob',
    avatarImageId: 'user-avatar-2',
    rating: 4.5,
    joinDate: 'Joined May 2023',
    stats: {
      itemsTraded: 5,
      wasteReduced: 10,
    },
    reviews: [
      { id: 'review3', authorId: 'user1', rating: 5, comment: 'Friendly and communicative. Highly recommend!', date: '2 days ago' },
    ],
  },
  {
    id: 'user3',
    name: 'Charlie',
    avatarImageId: 'user-avatar-3',
    rating: 5.0,
    joinDate: 'Joined January 2024',
    stats: {
      itemsTraded: 8,
      wasteReduced: 15,
    },
    reviews: [
       { id: 'review4', authorId: 'user1', rating: 5, comment: 'Fantastic trader!', date: '1 month ago' },
    ],
  },
    {
    id: 'user4',
    name: 'Diana',
    avatarImageId: 'user-avatar-4',
    rating: 4.2,
    joinDate: 'Joined February 2024',
    stats: {
      itemsTraded: 3,
      wasteReduced: 8,
    },
    reviews: [
    ],
  },
];

export const items: Item[] = [
  { id: '1', name: 'Vintage Film Camera', description: 'A fully functional 35mm film camera from the 80s. Perfect for enthusiasts and collectors. Comes with a standard 50mm lens.', category: 'Electronics', imageId: 'vintage-camera', ownerId: 'user1' },
  { id: '2', name: 'Acoustic Guitar', description: 'A beautiful dreadnought acoustic guitar with a warm, rich tone. Minor wear and tear but plays perfectly. New strings recently fitted.', category: 'Musical Instruments', imageId: 'acoustic-guitar', ownerId: 'user2' },
  { id: '3', name: 'Road Bicycle', description: 'A lightweight aluminum frame road bike. 21-speed Shimano gears. Great for commuting or fitness. Suitable for riders 5\'8" to 6\'0".', category: 'Vehicles', imageId: 'road-bike', ownerId: 'user3' },
  { id: '4', name: 'Classic Novels Collection', description: 'A set of 10 classic hardcover novels, including works by Dickens, Austen, and Tolstoy. In good condition.', category: 'Books', imageId: 'book-stack', ownerId: 'user1' },
  { id: '5', name: 'Minimalist Desk Lamp', description: 'A sleek, modern LED desk lamp with adjustable brightness. Barely used, in like-new condition. Provides excellent, non-glare light.', category: 'Home Goods', imageId: 'desk-lamp', ownerId: 'user4' },
  { id: '6', name: 'Mid-Century Armchair', description: 'An iconic mid-century modern armchair with original upholstery. A statement piece for any living room. Solid wood frame.', category: 'Furniture', imageId: 'mid-century-chair', ownerId: 'user2' },
  { id: '7', name: 'Floral Summer Dress', description: 'A light and airy floral summer dress, size M. Worn only a few times. Perfect for warm weather.', category: 'Apparel', imageId: 'summer-dress', ownerId: 'user3' },
  { id: '8', name: 'Monstera Deliciosa Plant', description: 'A healthy, large Monstera Deliciosa (Swiss Cheese Plant) in a stylish ceramic pot. Easy to care for and a beautiful addition to any space.', category: 'Garden', imageId: 'house-plant', ownerId: 'user4' },
];

export const categories = ['All', 'Electronics', 'Musical Instruments', 'Vehicles', 'Books', 'Home Goods', 'Furniture', 'Apparel', 'Garden'];
