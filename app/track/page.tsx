
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

export default function TrackPage() {
  const [trackingCode, setTrackingCode] = useState('');
  const [orderStatus, setOrderStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock order data for demo
  const mockOrders = {
    'PN001': {
      id: 'PN001',
      customerName: 'Nguyễn Văn An',
      phone: '0987654321',
      address: '123 Đường Lương Ngọc Quyến, Thái Nguyên',
      items: [
        { name: 'Pizza Margherita', quantity: 2, price: 189000 },
        { name: 'Pizza Pepperoni', quantity: 1, price: 219000 }
      ],
      total: 597000,
      orderTime: '2024-01-15T10:30:00Z',
      status: 'preparing',
      estimatedDelivery: '45 phút'
    },
    'PN002': {
      id: 'PN002',
      customerName: 'Trần Thị Bình',
      phone: '0912345678',
      address: '456 Đường Hoàng Văn Thụ, Thái Nguyên',
      items: [
        { name: 'Pizza Tôm Hải Sản', quantity: 1, price: 269000 }
      ],
      total: 269000,
      orderTime: '2024-01-15T11:15:00Z',
      status: 'delivering',
      estimatedDelivery: '15 phút'
    },
    'PN003': {
      id: 'PN003',
      customerName: 'Lê Văn Cường',
      phone: '0923456789',
      address: '789 Đường Quang Trung, Thái Nguyên',
      items: [
        { name: 'Pizza Bò Beefsteak', quantity: 1, price: 289000 },
        { name: 'Pizza Hawaian', quantity: 1, price: 199000 }
      ],
      total: 488000,
      orderTime: '2024-01-15T09:45:00Z',
      status: 'delivered',
      deliveryTime: '2024-01-15T10:30:00Z'
    }
  };

  const handleTrackOrder = () => {
    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const order = mockOrders[trackingCode.toUpperCase()];
      setOrderStatus(order || 'not-found');
      setIsLoading(false);
    }, 1000);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return {
          text: 'Chờ xác nhận',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100',
          icon: 'ri-time-line'
        };
      case 'confirmed':
        return {
          text: 'Đã xác nhận',
          color: 'text-blue-600',
          bgColor: 'bg-blue-100',
          icon: 'ri-check-line'
        };
      case 'preparing':
        return {
          text: 'Đang chuẩn bị',
          color: 'text-orange-600',
          bgColor: 'bg-orange-100',
          icon: 'ri-restaurant-line'
        };
      case 'delivering':
        return {
          text: 'Đang giao hàng',
          color: 'text-purple-600',
          bgColor: 'bg-purple-100',
          icon: 'ri-truck-line'
        };
      case 'delivered':
        return {
          text: 'Đã giao hàng',
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          icon: 'ri-check-double-line'
        };
      default:
        return {
          text: 'Không xác định',
          color: 'text-gray-600',
          bgColor: 'bg-gray-100',
          icon: 'ri-question-line'
        };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Theo dõi đơn hàng
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Nhập mã đơn hàng để xem trạng thái giao hàng
          </p>
        </div>
      </section>

      {/* Tracking Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-center mb-8">Tìm kiếm đơn hàng</h2>
            
            <div className="flex gap-4">
              <div className="flex-1">
                <input 
                  type="text"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-lg"
                  placeholder="Nhập mã đơn hàng (VD: PN001)"
                />
              </div>
              <button 
                onClick={handleTrackOrder}
                disabled={!trackingCode || isLoading}
                className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                {isLoading ? 'Đang tìm...' : 'Tìm kiếm'}
              </button>
            </div>
            
            {/* Demo codes hint */}
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>Mã demo để thử nghiệm:</strong> PN001 (đang chuẩn bị), PN002 (đang giao), PN003 (đã giao)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Order Status Results */}
      {orderStatus && (
        <section className="pb-16">
          <div className="container mx-auto px-4 max-w-4xl">
            {orderStatus === 'not-found' ? (
              <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                <div className="w-20 h-20 flex items-center justify-center bg-red-100 rounded-full mx-auto mb-6">
                  <i className="ri-error-warning-line text-3xl text-red-600"></i>
                </div>
                <h3 className="text-2xl font-bold text-red-600 mb-4">Không tìm thấy đơn hàng</h3>
                <p className="text-gray-600">
                  Vui lòng kiểm tra lại mã đơn hàng hoặc liên hệ với chúng tôi để được hỗ trợ.
                </p>
                <div className="mt-6">
                  <a href="tel:0208123456" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors whitespace-nowrap cursor-pointer inline-block">
                    Gọi ngay: 0208 123 456
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Order Header */}
                <div className="bg-gray-50 p-6 border-b">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Đơn hàng #{orderStatus.id}</h3>
                      <p className="text-gray-600">Đặt lúc: {formatDateTime(orderStatus.orderTime)}</p>
                    </div>
                    <div className={`px-4 py-2 rounded-full ${getStatusInfo(orderStatus.status).bgColor}`}>
                      <div className={`flex items-center space-x-2 ${getStatusInfo(orderStatus.status).color}`}>
                        <div className="w-5 h-5 flex items-center justify-center">
                          <i className={getStatusInfo(orderStatus.status).icon}></i>
                        </div>
                        <span className="font-semibold">{getStatusInfo(orderStatus.status).text}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Progress */}
                <div className="p-6 border-b">
                  <h4 className="text-lg font-bold mb-6">Trạng thái đơn hàng</h4>
                  <div className="flex items-center justify-between">
                    {['pending', 'confirmed', 'preparing', 'delivering', 'delivered'].map((status, index) => {
                      const isActive = ['pending', 'confirmed', 'preparing', 'delivering', 'delivered'].indexOf(orderStatus.status) >= index;
                      const isCurrent = orderStatus.status === status;
                      const statusInfo = getStatusInfo(status);
                      
                      return (
                        <div key={status} className="flex flex-col items-center flex-1">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                            isActive ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-400'
                          } ${isCurrent ? 'ring-4 ring-red-200' : ''}`}>
                            <div className="w-6 h-6 flex items-center justify-center">
                              <i className={statusInfo.icon}></i>
                            </div>
                          </div>
                          <span className={`text-sm font-medium text-center ${
                            isActive ? 'text-red-600' : 'text-gray-400'
                          }`}>
                            {statusInfo.text}
                          </span>
                          {index < 4 && (
                            <div className={`w-full h-1 mt-4 ${
                              ['pending', 'confirmed', 'preparing', 'delivering'].indexOf(orderStatus.status) > index 
                                ? 'bg-red-600' : 'bg-gray-200'
                            }`}></div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Customer Info */}
                <div className="p-6 border-b">
                  <h4 className="text-lg font-bold mb-4">Thông tin giao hàng</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-gray-600 mb-1">Tên khách hàng:</p>
                      <p className="font-semibold">{orderStatus.customerName}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Số điện thoại:</p>
                      <p className="font-semibold">{orderStatus.phone}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-gray-600 mb-1">Địa chỉ giao hàng:</p>
                      <p className="font-semibold">{orderStatus.address}</p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6 border-b">
                  <h4 className="text-lg font-bold mb-4">Chi tiết đơn hàng</h4>
                  <div className="space-y-3">
                    {orderStatus.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">{item.name}</span>
                          <span className="text-gray-600 ml-2">x{item.quantity}</span>
                        </div>
                        <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between items-center font-bold text-lg">
                      <span>Tổng cộng:</span>
                      <span className="text-red-600">{formatPrice(orderStatus.total)}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery Info */}
                <div className="p-6">
                  {orderStatus.status === 'delivered' && orderStatus.deliveryTime ? (
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 flex items-center justify-center bg-green-600 text-white rounded-full mr-3">
                          <i className="ri-check-line"></i>
                        </div>
                        <div>
                          <p className="font-semibold text-green-800">Đã giao hàng thành công!</p>
                          <p className="text-green-600 text-sm">Thời gian giao: {formatDateTime(orderStatus.deliveryTime)}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-full mr-3">
                          <i className="ri-time-line"></i>
                        </div>
                        <div>
                          <p className="font-semibold text-blue-800">Thời gian dự kiến giao hàng:</p>
                          <p className="text-blue-600 text-sm">{orderStatus.estimatedDelivery}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Contact Support */}
                <div className="bg-gray-50 p-6">
                  <div className="text-center">
                    <p className="text-gray-600 mb-4">
                      Có thắc mắc về đơn hàng? Liên hệ với chúng tôi
                    </p>
                    <div className="flex justify-center space-x-4">
                      <a href="tel:0208123456" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
                        Gọi ngay
                      </a>
                      <a href="mailto:info@pizzathainguyen.vn" className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
                        Gửi email
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
