
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';
import { pizzaStore, type Pizza } from '@/lib/pizzaData';

export default function OrderPage() {
  const [orderStep, setOrderStep] = useState(1);
  const [cart, setCart] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    note: ''
  });
  const [pizzas, setPizzas] = useState<Pizza[]>([]);

  useEffect(() => {
    setPizzas(pizzaStore.getPizzas());

    const unsubscribe = pizzaStore.subscribe((updatedPizzas) => {
      setPizzas(updatedPizzas);
    });

    return unsubscribe;
  }, []);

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

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCart(prev => prev.filter(item => item.id !== id));
    } else {
      setCart(prev => prev.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleSubmitOrder = () => {
    if (cart.length === 0) return;

    const orderData = {
      items: cart,
      customer: customerInfo,
      total: getTotalPrice(),
      orderTime: new Date().toISOString(),
      status: 'pending'
    };

    console.log('Order submitted:', orderData);
    // Here you would typically send to your backend API
    alert('Đơn hàng đã được gửi thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.');
    setOrderStep(4);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Order Steps */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-8">
            {[
              { step: 1, title: 'Chọn món' },
              { step: 2, title: 'Giỏ hàng' },
              { step: 3, title: 'Thông tin' },
              { step: 4, title: 'Hoàn thành' }
            ].map(({ step, title }) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  orderStep >= step ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                <span className={`ml-2 font-medium ${
                  orderStep >= step ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {title}
                </span>
                {step < 4 && (
                  <div className={`w-8 h-0.5 mx-4 ${
                    orderStep > step ? 'bg-red-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step 1: Select Items */}
      {orderStep === 1 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Chọn pizza yêu thích</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {pizzas.map((pizza) => (
                <div key={pizza.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <img 
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-48 object-cover object-top"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-2">{pizza.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{pizza.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-red-600">
                        {formatPrice(pizza.price)}
                      </span>
                      <button 
                        onClick={() => addToCart(pizza)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Thêm vào giỏ
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="text-center mt-12">
                <button 
                  onClick={() => setOrderStep(2)}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Xem giỏ hàng ({cart.reduce((total, item) => total + item.quantity, 0)})
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Step 2: Cart Review */}
      {orderStep === 2 && (
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Giỏ hàng của bạn</h2>

            {cart.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-8">Giỏ hàng trống</p>
                <button 
                  onClick={() => setOrderStep(1)}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Quay lại chọn món
                </button>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center p-6 border-b last:border-b-0">
                      <img 
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover object-top"
                      />
                      <div className="flex-1 ml-6">
                        <h3 className="text-lg font-bold">{item.name}</h3>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                        <p className="text-red-600 font-semibold mt-1">{formatPrice(item.price)}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded cursor-pointer"
                        >
                          <i className="ri-subtract-line"></i>
                        </button>
                        <span className="font-semibold w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-red-600 hover:bg-red-700 text-white rounded cursor-pointer"
                        >
                          <i className="ri-add-line"></i>
                        </button>
                      </div>
                      <div className="ml-6 text-right">
                        <p className="text-lg font-bold">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                  <div className="p-6 bg-gray-50">
                    <div className="flex justify-between items-center text-xl font-bold">
                      <span>Tổng cộng:</span>
                      <span className="text-red-600">{formatPrice(getTotalPrice())}</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button 
                    onClick={() => setOrderStep(1)}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Quay lại
                  </button>
                  <button 
                    onClick={() => setOrderStep(3)}
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Tiếp tục
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* Step 3: Customer Information */}
      {orderStep === 3 && (
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-3xl font-bold text-center mb-12">Thông tin giao hàng</h2>

            <form id="order-form" className="bg-white rounded-lg shadow-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Họ tên *
                  </label>
                  <input 
                    type="text"
                    name="name"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Nhập họ tên của bạn"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Số điện thoại *
                  </label>
                  <input 
                    type="tel"
                    name="phone"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Nhập số điện thoại"
                    required
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Địa chỉ giao hàng *
                </label>
                <input 
                  type="text"
                  name="address"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Nhập địa chỉ giao hàng"
                  required
                />
              </div>

              <div className="mt-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Ghi chú (tùy chọn)
                </label>
                <textarea 
                  name="note"
                  value={customerInfo.note}
                  onChange={(e) => setCustomerInfo({...customerInfo, note: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 h-24 resize-none"
                  placeholder="Ghi chú thêm cho đơn hàng..."
                  maxLength="500"
                ></textarea>
                <div className="text-right text-sm text-gray-500 mt-1">
                  {customerInfo.note.length}/500
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mt-6">
                <h3 className="font-bold mb-4">Tóm tắt đơn hàng:</h3>
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between mb-2">
                    <span>{item.name} x{item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Tổng cộng:</span>
                    <span className="text-red-600">{formatPrice(getTotalPrice())}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <button 
                  type="button"
                  onClick={() => setOrderStep(2)}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Quay lại
                </button>
                <button 
                  type="button"
                  onClick={handleSubmitOrder}
                  disabled={!customerInfo.name || !customerInfo.phone || !customerInfo.address}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Đặt hàng
                </button>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* Step 4: Order Confirmation */}
      {orderStep === 4 && (
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-2xl text-center">
            <div className="bg-white rounded-lg shadow-lg p-12">
              <div className="w-20 h-20 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-6">
                <i className="ri-check-line text-3xl text-green-600"></i>
              </div>
              <h2 className="text-3xl font-bold text-green-600 mb-4">Đặt hàng thành công!</h2>
              <p className="text-gray-600 mb-8">
                Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn trong vòng 15 phút để xác nhận đơn hàng.
              </p>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="font-bold mb-4">Thông tin đơn hàng:</h3>
                <div className="text-left space-y-2">
                  <p><strong>Tên:</strong> {customerInfo.name}</p>
                  <p><strong>Điện thoại:</strong> {customerInfo.phone}</p>
                  <p><strong>Địa chỉ:</strong> {customerInfo.address}</p>
                  <p><strong>Tổng tiền:</strong> <span className="text-red-600 font-bold">{formatPrice(getTotalPrice())}</span></p>
                </div>
              </div>
              <div className="space-y-4">
                <button 
                  onClick={() => {
                    setOrderStep(1);
                    setCart([]);
                    setCustomerInfo({ name: '', phone: '', address: '', note: '' });
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors whitespace-nowrap cursor-pointer w-full"
                >
                  Đặt hàng mới
                </button>
                <button 
                  onClick={() => window.location.href = '/track'}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg transition-colors whitespace-nowrap cursor-pointer w-full"
                >
                  Theo dõi đơn hàng
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
