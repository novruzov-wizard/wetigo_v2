export interface Place {
  id: number;
  name: string;
  category: string;
  cuisine: string;
  rating: number;
  image: string;
  badge: {
    text: string;
    color: string;
  };
  description?: string;
  address?: string;
  phone?: string;
  categoryType:
    | "restaurants"
    | "cafes"
    | "nail-artists"
    | "beauty-salons"
    | "gyms"
    | "spas";
}

export const allPlaces: Place[] = [
  {
    id: 1,
    name: "Bella Vista Restaurant",
    category: "Italian",
    cuisine: "Fine Dining",
    rating: 4.8,
    image: "https://picsum.photos/120/120?random=2",
    badge: { text: "Open", color: "bg-green-100 text-green-700" },
    description: "Authentic Italian cuisine with a modern twist",
    address: "123 Main St, Downtown",
    phone: "+1 (555) 123-4567",
    categoryType: "restaurants",
  },
  {
    id: 2,
    name: "Brew & Co.",
    category: "Coffee",
    cuisine: "Pastries",
    rating: 4.6,
    image: "https://picsum.photos/120/120?random=3",
    badge: { text: "Popular", color: "bg-yellow-100 text-yellow-700" },
    description: "Cozy café with specialty coffee and fresh pastries",
    address: "456 Elm Ave, Midtown",
    phone: "+1 (555) 234-5678",
    categoryType: "cafes",
  },
  {
    id: 3,
    name: "Luxe Nails Studio",
    category: "Nail Art",
    cuisine: "Manicure",
    rating: 4.9,
    image: "https://picsum.photos/120/120?random=4",
    badge: { text: "Luxury", color: "bg-purple-100 text-purple-700" },
    description: "Premium nail art and manicure services",
    address: "789 Oak Lane, Uptown",
    phone: "+1 (555) 345-6789",
    categoryType: "nail-artists",
  },
  {
    id: 4,
    name: "The Garden Café",
    category: "Café",
    cuisine: "Organic Food",
    rating: 4.7,
    image: "https://picsum.photos/120/120?random=5",
    badge: { text: "Trending", color: "bg-pink-100 text-pink-700" },
    description: "Organic coffee and healthy food options",
    address: "321 Pine Rd, Westside",
    phone: "+1 (555) 456-7890",
    categoryType: "cafes",
  },
  {
    id: 5,
    name: "FitZone Gym",
    category: "Fitness",
    cuisine: "Health & Wellness",
    rating: 4.5,
    image: "https://picsum.photos/120/120?random=6",
    badge: { text: "Open", color: "bg-blue-100 text-blue-700" },
    description: "Modern gym with state-of-the-art equipment",
    address: "654 Forest Dr, East Side",
    phone: "+1 (555) 567-8901",
    categoryType: "gyms",
  },
  {
    id: 6,
    name: "Serenity Spa",
    category: "Wellness",
    cuisine: "Spa Services",
    rating: 4.8,
    image: "https://picsum.photos/120/120?random=7",
    badge: { text: "Premium", color: "bg-green-100 text-green-700" },
    description: "Relaxing spa treatments and wellness services",
    address: "987 Maple Ave, Riverside",
    phone: "+1 (555) 678-9012",
    categoryType: "spas",
  },
  {
    id: 7,
    name: "Pasta Perfetto",
    category: "Italian",
    cuisine: "Fine Dining",
    rating: 4.7,
    image: "https://picsum.photos/120/120?random=8",
    badge: { text: "Open", color: "bg-green-100 text-green-700" },
    description: "Traditional Italian restaurant with award-winning pasta",
    address: "111 Restaurant Blvd",
    phone: "+1 (555) 789-0123",
    categoryType: "restaurants",
  },
  {
    id: 8,
    name: "Burger Barn",
    category: "American",
    cuisine: "Fast Food",
    rating: 4.4,
    image: "https://picsum.photos/120/120?random=9",
    badge: { text: "Popular", color: "bg-yellow-100 text-yellow-700" },
    description: "Fresh burgers and classic American food",
    address: "222 Food Ave",
    phone: "+1 (555) 890-1234",
    categoryType: "restaurants",
  },
  {
    id: 9,
    name: "Espresso Express",
    category: "Coffee",
    cuisine: "Beverages",
    rating: 4.5,
    image: "https://picsum.photos/120/120?random=10",
    badge: { text: "Open", color: "bg-green-100 text-green-700" },
    description: "Quick espresso and coffee drinks",
    address: "333 Coffee St",
    phone: "+1 (555) 901-2345",
    categoryType: "cafes",
  },
  {
    id: 10,
    name: "Glam Beauty Studio",
    category: "Beauty",
    cuisine: "Hair & Makeup",
    rating: 4.8,
    image: "https://picsum.photos/120/120?random=11",
    badge: { text: "Luxury", color: "bg-purple-100 text-purple-700" },
    description: "Professional hair and makeup services",
    address: "444 Beauty Ln",
    phone: "+1 (555) 012-3456",
    categoryType: "beauty-salons",
  },
  {
    id: 11,
    name: "PowerFit Gym",
    category: "Fitness",
    cuisine: "Health Club",
    rating: 4.6,
    image: "https://picsum.photos/120/120?random=12",
    badge: { text: "Popular", color: "bg-yellow-100 text-yellow-700" },
    description: "Full-service gym with personal training",
    address: "555 Gym Way",
    phone: "+1 (555) 123-4570",
    categoryType: "gyms",
  },
  {
    id: 12,
    name: "Zen Spa Retreat",
    category: "Wellness",
    cuisine: "Spa & Massage",
    rating: 4.9,
    image: "https://picsum.photos/120/120?random=13",
    badge: { text: "Premium", color: "bg-green-100 text-green-700" },
    description: "Luxurious spa with massage and treatments",
    address: "666 Spa Plaza",
    phone: "+1 (555) 234-5671",
    categoryType: "spas",
  },
];

export const getPlacesByCategory = (
  categoryType: Place["categoryType"],
): Place[] => {
  return allPlaces.filter((place) => place.categoryType === categoryType);
};

export const getCategoryLabel = (
  categoryType: Place["categoryType"],
): string => {
  const labels: Record<Place["categoryType"], string> = {
    restaurants: "Restaurants",
    cafes: "Cafés",
    "nail-artists": "Nail Artists",
    "beauty-salons": "Beauty Salons",
    gyms: "Gyms",
    spas: "Spas",
  };
  return labels[categoryType];
};
