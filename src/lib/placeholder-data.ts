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
  { id: '1', name: 'Apple iPad', description: 'A brand new Apple iPad, 10.2-inch, Wi-Fi, 64GB. Perfect for work and play.', category: 'electronics', imageId: 'ipad', ownerId: 'user1' },
  { id: '2', name: 'Acoustic Guitar', description: 'A beautiful dreadnought acoustic guitar with a warm, rich tone. Minor wear and tear but plays perfectly. New strings recently fitted.', category: 'electronics', imageId: 'acoustic-guitar', ownerId: 'user2' },
  { id: '3', name: 'Road Bicycle', description: 'A lightweight aluminum frame road bike. 21-speed Shimano gears. Great for commuting or fitness. Suitable for riders 5\'8" to 6\'0".', category: 'vehicles', imageId: 'road-bike', ownerId: 'user3' },
  { id: '4', name: 'Physics Textbook', description: 'University-level physics textbook covering classical mechanics and electromagnetism. Great condition.', category: 'book', imageId: 'physics-textbook', ownerId: 'user1' },
  { id: '5', name: 'Maths Textbook', description: 'Second year university mathematics textbook. Covers calculus and linear algebra.', category: 'book', imageId: 'maths-textbook', ownerId: 'user4' },
  { id: '6', name: 'Mid-Century Armchair', description: 'An iconic mid-century modern armchair with original upholstery. A statement piece for any living room. Solid wood frame.', category: 'furniture', imageId: 'mid-century-chair', ownerId: 'user2' },
  { id: '7', name: 'Floral Summer Dress', description: 'A light and airy floral summer dress, size M. Worn only a few times. Perfect for warm weather.', category: 'dress', imageId: 'summer-dress', ownerId: 'user3' },
  { id: '8', name: 'House Plant', description: 'A healthy, low-maintenance house plant in a stylish ceramic pot. Adds a touch of green to any room.', category: 'other', imageId: 'house-plant', ownerId: 'user1' },
];

export const categories = ['All', 'dress', 'electronics', 'book', 'furniture', 'vehicles', 'other'];
