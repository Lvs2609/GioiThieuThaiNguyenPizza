'use client';

export interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export const categories = [
  { id: 'classic', name: 'Pizza cổ điển' },
  { id: 'premium', name: 'Pizza cao cấp' },
  { id: 'seafood', name: 'Pizza hải sản' },
  { id: 'vegetarian', name: 'Pizza chay' }
];

// Initial pizza data
const initialPizzas: Pizza[] = [
  {
    id: 1,
    name: "Pizza Margherita",
    description: "Phô mai mozzarella, cà chua, húng quế tươi",
    price: 189000,
    category: 'classic',
    image: "https://readdy.ai/api/search-image?query=Delicious%20Margherita%20pizza%20with%20fresh%20basil%20leaves%2C%20melted%20mozzarella%20cheese%2C%20and%20tomato%20sauce%20on%20a%20wooden%20table%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20appetizing%20presentation&width=300&height=300&seq=menu-margherita&orientation=squarish"
  },
  {
    id: 2,
    name: "Pizza Pepperoni",
    description: "Xúc xích pepperoni, phô mai mozzarella, sốt cà chua",
    price: 219000,
    category: 'classic',
    image: "https://readdy.ai/api/search-image?query=Pepperoni%20pizza%20with%20crispy%20pepperoni%20slices%20and%20melted%20cheese%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20delicious%20looking%20pizza%20on%20wooden%20surface&width=300&height=300&seq=menu-pepperoni&orientation=squarish"
  },
  {
    id: 3,
    name: "Pizza Hawaian",
    description: "Thịt giăm bông, dứa, phô mai mozzarella",
    price: 199000,
    category: 'classic',
    image: "https://readdy.ai/api/search-image?query=Hawaiian%20pizza%20with%20ham%20and%20pineapple%20chunks%2C%20melted%20cheese%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20tropical%20pizza%20ingredients%20visible&width=300&height=300&seq=menu-hawaiian&orientation=squarish"
  },
  {
    id: 4,
    name: "Pizza Tôm Hải Sản",
    description: "Tôm tươi, mực, cua, ớt chuông, phô mai",
    price: 269000,
    category: 'seafood',
    image: "https://readdy.ai/api/search-image?query=Seafood%20pizza%20with%20shrimp%2C%20squid%2C%20crab%20meat%2C%20colorful%20bell%20peppers%20and%20cheese%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20fresh%20seafood%20ingredients%20visible&width=300&height=300&seq=menu-seafood&orientation=squarish"
  },
  {
    id: 5,
    name: "Pizza Bò Beefsteak",
    description: "Thịt bò beefsteak, nấm, hành tây, phô mai",
    price: 289000,
    category: 'premium',
    image: "https://readdy.ai/api/search-image?query=Premium%20beef%20steak%20pizza%20with%20tender%20beef%20pieces%2C%20mushrooms%2C%20onions%20and%20melted%20cheese%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20high-end%20pizza%20presentation&width=300&height=300&seq=menu-beef&orientation=squarish"
  },
  {
    id: 6,
    name: "Pizza Gà BBQ",
    description: "Gà nướng BBQ, hành tây, ớt chuông, phô mai",
    price: 249000,
    category: 'premium',
    image: "https://readdy.ai/api/search-image?query=BBQ%20chicken%20pizza%20with%20grilled%20chicken%20pieces%2C%20onions%2C%20bell%20peppers%20and%20cheese%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20smoky%20BBQ%20sauce%20visible&width=300&height=300&seq=menu-bbq&orientation=squarish"
  },
  {
    id: 7,
    name: "Pizza Rau Củ",
    description: "Cà chua, ớt chuông, nấm, hành tây, ô liu",
    price: 169000,
    category: 'vegetarian',
    image: "https://readdy.ai/api/search-image?query=Fresh%20vegetarian%20pizza%20with%20colorful%20vegetables%2C%20tomatoes%2C%20bell%20peppers%2C%20mushrooms%2C%20onions%20and%20olives%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20healthy%20ingredients&width=300&height=300&seq=menu-veggie&orientation=squarish"
  },
  {
    id: 8,
    name: "Pizza 4 Loại Phô Mai",
    description: "Mozzarella, cheddar, parmesan, blue cheese",
    price: 259000,
    category: 'premium',
    image: "https://readdy.ai/api/search-image?query=Four%20cheese%20pizza%20with%20different%20types%20of%20melted%20cheese%2C%20mozzarella%2C%20cheddar%2C%20parmesan%2C%20blue%20cheese%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20rich%20cheesy%20texture&width=300&height=300&seq=menu-cheese&orientation=squarish"
  }
];

// Global pizza management
let pizzasData: Pizza[] = [...initialPizzas];
let listeners: Array<(pizzas: Pizza[]) => void> = [];

export const pizzaStore = {
  getPizzas: () => [...pizzasData],
  
  addPizza: (pizza: Pizza) => {
    pizzasData = [...pizzasData, pizza];
    listeners.forEach(listener => listener(pizzasData));
  },
  
  updatePizza: (updatedPizza: Pizza) => {
    pizzasData = pizzasData.map(pizza => 
      pizza.id === updatedPizza.id ? updatedPizza : pizza
    );
    listeners.forEach(listener => listener(pizzasData));
  },
  
  deletePizza: (pizzaId: number) => {
    pizzasData = pizzasData.filter(pizza => pizza.id !== pizzaId);
    listeners.forEach(listener => listener(pizzasData));
  },
  
  subscribe: (listener: (pizzas: Pizza[]) => void) => {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }
};