
'use client';

import { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { pizzaStore, categories, type Pizza } from '@/lib/pizzaData';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [isAddingPizza, setIsAddingPizza] = useState(false);
  const [editingPizza, setEditingPizza] = useState(null);
  const [newPizza, setNewPizza] = useState({
    name: '',
    description: '',
    price: '',
    category: 'classic',
    imageFile: null,
    imagePreview: ''
  });

  // Mock data for charts
  const dailyOrdersData = [
    { date: '1/1', orders: 12, revenue: 2400000 },
    { date: '2/1', orders: 19, revenue: 3800000 },
    { date: '3/1', orders: 15, revenue: 2900000 },
    { date: '4/1', orders: 25, revenue: 4200000 },
    { date: '5/1', orders: 22, revenue: 3900000 },
    { date: '6/1', orders: 30, revenue: 5100000 },
    { date: '7/1', orders: 28, revenue: 4800000 }
  ];

  // Mock orders data
  const mockOrders = [
    {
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
      status: 'preparing'
    },
    {
      id: 'PN002',
      customerName: 'Trần Thị Bình',
      phone: '0912345678',
      address: '456 Đường Hoàng Văn Thụ, Thái Nguyên',
      items: [
        { name: 'Pizza Tôm Hải Sản', quantity: 1, price: 269000 }
      ],
      total: 269000,
      orderTime: '2024-01-15T11:15:00Z',
      status: 'delivering'
    },
    {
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
      status: 'delivered'
    },
    {
      id: 'PN004',
      customerName: 'Phạm Thị Dung',
      phone: '0934567890',
      address: '321 Đường Phan Đình Phùng, Thái Nguyên',
      items: [
        { name: 'Pizza Margherita', quantity: 1, price: 189000 }
      ],
      total: 189000,
      orderTime: '2024-01-15T12:00:00Z',
      status: 'pending'
    }
  ];

  // Top selling pizzas data
  const topSellingPizzas = [
    { name: 'Margherita', value: 35, color: '#ef4444' },
    { name: 'Pepperoni', value: 28, color: '#f97316' },
    { name: 'Hải Sản', value: 20, color: '#eab308' },
    { name: 'Bò Beefsteak', value: 10, color: '#22c55e' },
    { name: 'Khác', value: 7, color: '#8b5cf6' }
  ];

  useEffect(() => {
    setOrders(mockOrders);
    setPizzas(pizzaStore.getPizzas());

    const unsubscribe = pizzaStore.subscribe((updatedPizzas) => {
      setPizzas(updatedPizzas);
    });

    return unsubscribe;
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple authentication (in real app, use proper authentication)
    if (username === 'admin' && password === 'pizza123') {
      setIsAuthenticated(true);
    } else {
      alert('Sai tên đăng nhập hoặc mật khẩu!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    setActiveTab('dashboard');
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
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
        return { text: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-800' };
      case 'confirmed':
        return { text: 'Đã xác nhận', color: 'bg-blue-100 text-blue-800' };
      case 'preparing':
        return { text: 'Đang chuẩn bị', color: 'bg-orange-100 text-orange-800' };
      case 'delivering':
        return { text: 'Đang giao hàng', color: 'bg-purple-100 text-purple-800' };
      case 'delivered':
        return { text: 'Đã giao hàng', color: 'bg-green-100 text-green-800' };
      default:
        return { text: 'Không xác định', color: 'bg-gray-100 text-gray-800' };
    }
  };

  // Pizza management functions
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setNewPizza({
          ...newPizza,
          imageFile: file,
          imagePreview: e.target.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPizza = (e) => {
    e.preventDefault();
    const pizza: Pizza = {
      id: Date.now(),
      name: newPizza.name,
      description: newPizza.description,
      price: parseInt(newPizza.price),
      category: newPizza.category,
      image: newPizza.imagePreview || `https://readdy.ai/api/search-image?query=Delicious%20${newPizza.name}%20pizza%20with%20fresh%20ingredients%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20appetizing%20presentation&width=300&height=300&seq=pizza-${Date.now()}&orientation=squarish`
    };

    pizzaStore.addPizza(pizza);

    setNewPizza({
      name: '',
      description: '',
      price: '',
      category: 'classic',
      imageFile: null,
      imagePreview: ''
    });
    setIsAddingPizza(false);
  };

  const handleEditPizza = (pizza) => {
    setEditingPizza(pizza);
    setNewPizza({
      name: pizza.name,
      description: pizza.description,
      price: pizza.price.toString(),
      category: pizza.category,
      imageFile: null,
      imagePreview: pizza.image
    });
  };

  const handleUpdatePizza = (e) => {
    e.preventDefault();
    const updatedPizza: Pizza = {
      id: editingPizza.id,
      name: newPizza.name,
      description: newPizza.description,
      price: parseInt(newPizza.price),
      category: newPizza.category,
      image: newPizza.imagePreview || editingPizza.image
    };

    pizzaStore.updatePizza(updatedPizza);

    setEditingPizza(null);
    setNewPizza({
      name: '',
      description: '',
      price: '',
      category: 'classic',
      imageFile: null,
      imagePreview: ''
    });
  };

  const handleDeletePizza = (pizzaId) => {
    if (confirm('Bạn có chắc chắn muốn xóa món pizza này?')) {
      pizzaStore.deletePizza(pizzaId);
    }
  };

  const cancelEdit = () => {
    setEditingPizza(null);
    setIsAddingPizza(false);
    setNewPizza({
      name: '',
      description: '',
      price: '',
      category: 'classic',
      imageFile: null,
      imagePreview: ''
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Đăng nhập quản trị
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Pizza Thái Nguyên - Hệ thống quản lý
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <input
                  type="text"
                  required
                  className="appearance-none rounded-t-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-red-500 focus:border-red-500 focus:z-10"
                  placeholder="Tên đăng nhập"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div>
                <input
                  type="password"
                  required
                  className="appearance-none rounded-b-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-red-500 focus:border-red-500 focus:z-10"
                  placeholder="Mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 whitespace-nowrap cursor-pointer"
              >
                Đăng nhập
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Demo: admin / pizza123
              </p>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Pizza Thái Nguyên</h1>
              <p className="text-gray-600">Hệ thống quản trị</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              {[
                {
                  id: 'dashboard',
                  name: 'Tổng quan',
                  icon: 'ri-dashboard-line'
                },
                {
                  id: 'orders',
                  name: 'Đơn hàng',
                  icon: 'ri-shopping-bag-line'
                },
                {
                  id: 'menu',
                  name: 'Thực đơn',
                  icon: 'ri-restaurant-line'
                },
                {
                  id: 'analytics',
                  name: 'Thống kê',
                  icon: 'ri-bar-chart-line'
                }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className={tab.icon}></i>
                  </div>
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white overflow-hidden shadow rounded-lg">
                  <div className="p-5">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 flex items-center justify-center text-red-600">
                          <i className="ri-shopping-bag-line text-xl"></i>
                        </div>
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">
                            Đơn hàng hôm nay
                          </dt>
                          <dd className="text-lg font-medium text-gray-900">
                            {orders.length}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                  <div className="p-5">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 flex items-center justify-center text-green-600">
                          <i className="ri-money-dollar-circle-line text-xl"></i>
                        </div>
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">
                            Doanh thu hôm nay
                          </dt>
                          <dd className="text-lg font-medium text-gray-900">
                            {formatPrice(orders.reduce((total, order) => total + order.total, 0))}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                  <div className="p-5">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 flex items-center justify-center text-yellow-600">
                          <i className="ri-time-line text-xl"></i>
                        </div>
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">
                            Đơn chờ xử lý
                          </dt>
                          <dd className="text-lg font-medium text-gray-900">
                            {orders.filter(order => order.status === 'pending').length}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                  <div className="p-5">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 flex items-center justify-center text-blue-600">
                          <i className="ri-truck-line text-xl"></i>
                        </div>
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">
                            Đang giao hàng
                          </dt>
                          <dd className="text-lg font-medium text-gray-900">
                            {orders.filter(order => order.status === 'delivering').length}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <div className="px-4 py-5 sm:px-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Đơn hàng gần đây
                  </h3>
                </div>
                <ul className="divide-y divide-gray-200">
                  {orders.slice(0, 5).map((order) => (
                    <li key={order.id}>
                      <div className="px-4 py-4 sm:px-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <p className="text-sm font-medium text-indigo-600">
                              #{order.id}
                            </p>
                            <p className="ml-2 text-sm text-gray-900">
                              {order.customerName}
                            </p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusInfo(order.status).color}`}>
                              {getStatusInfo(order.status).text}
                            </span>
                            <p className="text-sm font-medium text-gray-900">
                              {formatPrice(order.total)}
                            </p>
                          </div>
                        </div>
                        <div className="mt-2 sm:flex sm:justify-between">
                          <p className="text-sm text-gray-500">
                            {order.items.map(item => `${item.name} x${item.quantity}`).join(', ')}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatDateTime(order.orderTime)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  Quản lý đơn hàng
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Đơn hàng
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Khách hàng
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Món ăn
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tổng tiền
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Trạng thái
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hành động
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            #{order.id}
                          </div>
                          <div className="text-sm text-gray-500">
                            {formatDateTime(order.orderTime)}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">
                            {order.customerName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {order.phone}
                          </div>
                          <div className="text-sm text-gray-500">
                            {order.address}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {order.items.map((item, index) => (
                              <div key={index}>
                                {item.name} x{item.quantity}
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {formatPrice(order.total)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusInfo(order.status).color}`}>
                            {getStatusInfo(order.status).text}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 pr-8"
                          >
                            <option value="pending">Chờ xác nhận</option>
                            <option value="confirmed">Đã xác nhận</option>
                            <option value="preparing">Đang chuẩn bị</option>
                            <option value="delivering">Đang giao hàng</option>
                            <option value="delivered">Đã giao hàng</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Menu Tab */}
          {activeTab === 'menu' && (
            <div className="space-y-6">
              {/* Add Pizza Button */}
              <div className="flex justify-between items-center">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  Quản lý thực đơn
                </h3>
                <button
                  onClick={() => setIsAddingPizza(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-add-line"></i>
                  </div>
                  <span>Thêm món mới</span>
                </button>
              </div>

              {/* Add/Edit Pizza Form */}
              {(isAddingPizza || editingPizza) && (
                <div className="bg-white p-6 rounded-lg shadow">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">
                    {editingPizza ? 'Chỉnh sửa món ăn' : 'Thêm món ăn mới'}
                  </h4>
                  <form onSubmit={editingPizza ? handleUpdatePizza : handleAddPizza} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Left Column - Form Fields */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Tên món ăn
                          </label>
                          <input
                            type="text"
                            required
                            value={newPizza.name}
                            onChange={(e) => setNewPizza({ ...newPizza, name: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Nhập tên pizza..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Giá (VNĐ)
                          </label>
                          <input
                            type="number"
                            required
                            value={newPizza.price}
                            onChange={(e) => setNewPizza({ ...newPizza, price: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Nhập giá..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Danh mục
                          </label>
                          <select
                            value={newPizza.category}
                            onChange={(e) => setNewPizza({ ...newPizza, category: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 pr-8"
                          >
                            {categories.map((category) => (
                              <option key={category.id} value={category.id}>
                                {category.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Mô tả
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={newPizza.description}
                            onChange={(e) => setNewPizza({ ...newPizza, description: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Nhập mô tả nguyên liệu..."
                          />
                        </div>
                      </div>

                      {/* Right Column - Image Upload */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Hình ảnh món ăn
                          </label>
                          <div className="flex flex-col items-center space-y-4">
                            {/* Image Preview */}
                            <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                              {newPizza.imagePreview ? (
                                <img
                                  src={newPizza.imagePreview}
                                  alt="Preview"
                                  className="w-full h-full object-cover object-top rounded-lg"
                                />
                              ) : (
                                <div className="text-center">
                                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3 text-gray-400">
                                    <i className="ri-image-line text-2xl"></i>
                                  </div>
                                  <p className="text-sm text-gray-500">
                                    Chưa có hình ảnh
                                  </p>
                                </div>
                              )}
                            </div>

                            {/* Upload Button */}
                            <div className="w-full">
                              <label className="block w-full">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  className="hidden"
                                />
                                <div className="w-full py-2 px-4 border border-gray-300 rounded-md text-center cursor-pointer hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                                  <div className="w-4 h-4 flex items-center justify-center">
                                    <i className="ri-upload-line"></i>
                                  </div>
                                  <span className="text-sm text-gray-700">
                                    {newPizza.imagePreview ? 'Thay đổi hình ảnh' : 'Tải lên hình ảnh'}
                                  </span>
                                </div>
                              </label>
                            </div>

                            {/* Remove Image Button */}
                            {newPizza.imagePreview && (
                              <button
                                type="button"
                                onClick={() => setNewPizza({ ...newPizza, imageFile: null, imagePreview: '' })}
                                className="w-full py-1 px-3 text-sm text-red-600 hover:text-red-800 transition-colors flex items-center justify-center space-x-1"
                              >
                                <div className="w-4 h-4 flex items-center justify-center">
                                  <i className="ri-delete-bin-line"></i>
                                </div>
                                <span>Xóa hình ảnh</span>
                              </button>
                            )}
                          </div>
                          <p className="mt-2 text-xs text-gray-500">
                            Định dạng: JPG, PNG, GIF. Kích thước tối đa: 5MB
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-4 pt-4 border-t">
                      <button
                        type="submit"
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {editingPizza ? 'Cập nhật' : 'Thêm món'}
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Hủy
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Pizza List */}
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Món ăn
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mô tả
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Danh mục
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Giá
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Hành động
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {pizzas.map((pizza) => (
                        <tr key={pizza.id}>
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <img
                                src={pizza.image}
                                alt={pizza.name}
                                className="w-12 h-12 rounded-lg object-cover object-top flex-shrink-0"
                              />
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {pizza.name}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900 max-w-xs truncate">
                              {pizza.description}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {categories.find(cat => cat.id === pizza.category)?.name}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {formatPrice(pizza.price)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <button
                              onClick={() => handleEditPizza(pizza)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Sửa
                            </button>
                            <button
                              onClick={() => handleDeletePizza(pizza.id)}
                              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Xóa
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Daily Orders Chart */}
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Đơn hàng theo ngày
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={dailyOrdersData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="orders" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Top Selling Pizzas */}
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Pizza bán chạy nhất
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={topSellingPizzas}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {topSellingPizzas.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Revenue Chart */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Doanh thu theo ngày
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={dailyOrdersData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatPrice(value)} />
                    <Area type="monotone" dataKey="revenue" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
