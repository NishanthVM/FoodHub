import { MenuItem } from '@/types';
import burgerImg from '@/assets/burger.jpg';
import pizzaImg from '@/assets/pizza.jpg';
import bowlImg from '@/assets/bowl.jpg';
import sushiImg from '@/assets/sushi.jpg';
import pastaImg from '@/assets/pasta.jpg';
import dessertImg from '@/assets/dessert.jpg';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Burger',
    description: 'Juicy beef patty with fresh lettuce, tomato, and our special sauce',
    price: 12.99,
    image: burgerImg,
    category: 'Burgers',
    rating: 4.8,
    popular: true
  },
  {
    id: '2',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, tomatoes, and basil on a crispy crust',
    price: 14.99,
    image: pizzaImg,
    category: 'Pizza',
    rating: 4.9,
    popular: true
  },
  {
    id: '3',
    name: 'Buddha Bowl',
    description: 'Quinoa, avocado, chickpeas, and colorful veggies with tahini dressing',
    price: 11.99,
    image: bowlImg,
    category: 'Healthy',
    rating: 4.7,
    popular: true
  },
  {
    id: '4',
    name: 'Sushi Platter',
    description: 'Assorted fresh sushi with salmon, tuna, and vegetarian options',
    price: 18.99,
    image: sushiImg,
    category: 'Japanese',
    rating: 4.9
  },
  {
    id: '5',
    name: 'Creamy Pasta',
    description: 'Homemade pasta in a rich creamy sauce with herbs and parmesan',
    price: 13.99,
    image: pastaImg,
    category: 'Italian',
    rating: 4.6
  },
  {
    id: '6',
    name: 'Chocolate Cake',
    description: 'Decadent chocolate cake with fresh berries',
    price: 7.99,
    image: dessertImg,
    category: 'Desserts',
    rating: 4.8
  },
  {
    id: '7',
    name: 'Double Cheese Burger',
    description: 'Two beef patties with double cheese, pickles, and onions',
    price: 15.99,
    image: burgerImg,
    category: 'Burgers',
    rating: 4.7
  },
  {
    id: '8',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni with extra cheese',
    price: 16.99,
    image: pizzaImg,
    category: 'Pizza',
    rating: 4.8
  }
];

export const categories = ['All', 'Burgers', 'Pizza', 'Healthy', 'Japanese', 'Italian', 'Desserts'];
