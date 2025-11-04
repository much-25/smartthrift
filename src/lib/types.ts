export type Item = {
  id: string;
  name: string;
  description: string;
  category: string;
  imageId: string;
  ownerId: string;
};

export type User = {
  id: string;
  name: string;
  avatarImageId: string;
  rating: number;
  joinDate: string;
  reviews: Review[];
  stats: {
    itemsTraded: number;
    wasteReduced: number; // in kg
  };
};

export type Review = {
  id: string;
  authorId: string;
  rating: number;
  comment: string;
  date: string;
};
