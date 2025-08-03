
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartModal from '@/components/CartModal';
import { useState, useEffect } from 'react';
import { pizzaStore, categories, type Pizza } from '@/lib/pizzaData';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [pizzas, setPizzas] = useState<Pizza[]>([]);

  const categoriesWithAll = [
    { id: 'all', name: 'Tất cả' },
    ...categories
  ];

  useEffect(() => {
    setPizzas(pizzaStore.getPizzas());

    const unsubscribe = pizzaStore.subscribe((updatedPizzas) => {
      setPizzas(updatedPizzas);
    });

    return unsubscribe;
  }, []);

  const filteredPizzas = selectedCategory === 'all' 
    ? pizzas 
    : pizzas.filter(pizza => pizza.category === selectedCategory);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const addToCart = (pizza) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === pizza.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...pizza, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCart(prev => prev.filter(item => item.id !== id));
    } else {
      setCart(prev => prev.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Thực đơn Pizza
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Khám phá hương vị pizza Ý chính thống với nguyên liệu tươi ngon nhất
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50 sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categoriesWithAll.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === category.id
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pizza Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredPizzas.map((pizza) => (
              <div key={pizza.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-64 object-cover object-top"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {formatPrice(pizza.price)}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{pizza.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{pizza.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-4 h-4 flex items-center justify-center text-yellow-400">
                          <i className="ri-star-fill text-sm"></i>
                        </div>
                      ))}
                      <span className="text-gray-500 text-sm ml-1">(4.8)</span>
                    </div>
                    <button 
                      onClick={() => addToCart(pizza)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2"
                    >
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-add-line"></i>
                      </div>
                      <span>Thêm</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-red-600 text-white p-4 rounded-lg shadow-lg">
          <div className="flex items-center space-x-4">
            <div className="w-6 h-6 flex items-center justify-center bg-white text-red-600 rounded-full font-bold">
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </div>
            <span className="font-semibold">
              {formatPrice(cart.reduce((total, item) => total + (item.price * item.quantity), 0))}
            </span>
            <button 
              onClick={() => setIsCartModalOpen(true)}
              className="bg-white text-red-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              Xem giỏ hàng
            </button>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      <CartModal
        isOpen={isCartModalOpen}
        onClose={() => setIsCartModalOpen(false)}
        cart={cart}
        updateQuantity={updateCartQuantity}
      />

      <Footer />
    </div>
  );
}
