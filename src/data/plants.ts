import { Plant } from '@/store/cartSlice';

export const plants: Plant[] = [
  // Indoor Plants
  {
    id: 1,
    name: 'Monstera Deliciosa',
    price: 45.99,
    category: 'Indoor',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Fiddle Leaf Fig',
    price: 65.99,
    category: 'Indoor',
    image: 'https://images.unsplash.com/photo-1598880940371-c756e015faf1?w=400&h=400&fit=crop',
  },
  // Succulents
  {
    id: 3,
    name: 'Jade Plant',
    price: 24.99,
    category: 'Succulent',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Aloe Vera',
    price: 19.99,
    category: 'Succulent',
    image: 'https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=400&h=400&fit=crop',
  },
  // Flowering Plants
  {
    id: 5,
    name: 'Peace Lily',
    price: 35.99,
    category: 'Flowering',
    image: 'https://images.unsplash.com/photo-1593482892540-76c0ad7b1ec4?w=400&h=400&fit=crop',
  },
  {
    id: 6,
    name: 'Orchid',
    price: 49.99,
    category: 'Flowering',
    image: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=400&h=400&fit=crop',
  },
];
