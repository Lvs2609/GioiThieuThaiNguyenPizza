
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Home() {
  const specialPizzas = [
    {
      id: 1,
      name: "Pizza Margherita",
      description: "Phô mai mozzarella, cà chua, húng quế tươi",
      price: "189,000đ",
      image: "https://readdy.ai/api/search-image?query=Delicious%20Margherita%20pizza%20with%20fresh%20basil%20leaves%2C%20melted%20mozzarella%20cheese%2C%20and%20tomato%20sauce%20on%20a%20wooden%20table%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20appetizing%20presentation&width=400&height=300&seq=margherita1&orientation=landscape"
    },
    {
      id: 2,
      name: "Pizza Pepperoni",
      description: "Xúc xích pepperoni, phô mai mozzarella, sốt cà chua",
      price: "219,000đ",
      image: "https://readdy.ai/api/search-image?query=Pepperoni%20pizza%20with%20crispy%20pepperoni%20slices%20and%20melted%20cheese%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20delicious%20looking%20pizza%20on%20wooden%20surface&width=400&height=300&seq=pepperoni1&orientation=landscape"
    },
    {
      id: 3,
      name: "Pizza Hải Sản",
      description: "Tôm, mực, cua, phô mai, ớt chuông",
      price: "269,000đ",
      image: "https://readdy.ai/api/search-image?query=Seafood%20pizza%20with%20shrimp%2C%20squid%2C%20crab%20meat%2C%20colorful%20bell%20peppers%20and%20cheese%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background%2C%20fresh%20ingredients%20visible&width=400&height=300&seq=seafood1&orientation=landscape"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Cozy%20Italian%20pizzeria%20interior%20with%20wood-fired%20oven%2C%20warm%20ambient%20lighting%2C%20rustic%20wooden%20tables%2C%20traditional%20Italian%20atmosphere%2C%20pizza%20chef%20working%20in%20background%2C%20authentic%20restaurant%20setting%2C%20warm%20orange%20and%20red%20tones&width=1200&height=800&seq=hero1&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="font-['Pacifico'] text-5xl md:text-7xl mb-6 text-white">
            Pizza Thái Nguyên
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Hương vị pizza Ý chính thống giữa lòng Thái Nguyên
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors whitespace-nowrap cursor-pointer">
              Xem thực đơn
            </Link>
            <Link href="/order" className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors whitespace-nowrap cursor-pointer">
              Đặt hàng ngay
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Câu chuyện của chúng tôi
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Được thành lập từ năm 2018, Pizza Thái Nguyên mang đến hương vị pizza Ý chính thống với nguyên liệu tươi ngon được chọn lọc kỹ càng. Chúng tôi tự hào là địa chỉ tin cậy của những người yêu pizza tại Thái Nguyên.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Với lò nướng đá chuyên dụng và công thức làm bánh truyền thống, mỗi chiếc pizza tại đây đều mang hương vị đậm đà, giòn rụm và thơm ngon khó cưỡng.
              </p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">6+</div>
                  <div className="text-gray-600">Năm kinh nghiệm</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">50+</div>
                  <div className="text-gray-600">Món pizza</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">1000+</div>
                  <div className="text-gray-600">Khách hàng hài lòng</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20pizza%20chef%20in%20white%20uniform%20preparing%20fresh%20pizza%20dough%20in%20modern%20kitchen%2C%20flour%20dusting%2C%20authentic%20Italian%20cooking%20process%2C%20warm%20kitchen%20lighting%2C%20professional%20food%20preparation%2C%20chef%20hands%20working%20with%20dough&width=600&height=400&seq=chef1&orientation=landscape"
                alt="Pizza Chef"
                className="rounded-lg shadow-lg object-cover w-full h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pizzas */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Pizza nổi bật
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Khám phá những món pizza được yêu thích nhất tại Pizza Thái Nguyên
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specialPizzas.map((pizza) => (
              <div key={pizza.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-64 object-cover object-top"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{pizza.name}</h3>
                  <p className="text-gray-600 mb-4">{pizza.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-red-600">{pizza.price}</span>
                    <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
                      Thêm vào giỏ
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/menu" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors whitespace-nowrap cursor-pointer">
              Xem tất cả pizza
            </Link>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Địa điểm của chúng tôi
            </h2>
            <p className="text-lg text-gray-600">
              Đến và thưởng thức pizza tại cửa hàng hoặc gọi giao hàng tận nơi
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Thông tin liên hệ</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 flex items-center justify-center text-red-600 mr-4 mt-1">
                      <i className="ri-map-pin-line"></i>
                    </div>
                    <div>
                      <p className="font-semibold">Địa chỉ:</p>
                      <p className="text-gray-600">123 Đường Lương Ngọc Quyến, Phố Triệu, TP. Thái Nguyên</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 flex items-center justify-center text-red-600 mr-4">
                      <i className="ri-phone-line"></i>
                    </div>
                    <div>
                      <p className="font-semibold">Điện thoại:</p>
                      <p className="text-gray-600">0208 123 4567</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 flex items-center justify-center text-red-600 mr-4">
                      <i className="ri-time-line"></i>
                    </div>
                    <div>
                      <p className="font-semibold">Giờ mở cửa:</p>
                      <p className="text-gray-600">T2-T6: 10:00-22:00 | T7-CN: 9:00-23:00</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Link href="/order" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer inline-block">
                    Đặt hàng ngay
                  </Link>
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.406791767334!2d105.84117931540297!3d21.594537585706523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31352738b1d5a071%3A0x913a3b21a8e17b9!2sThai%20Nguyen%20University!5e0!3m2!1sen!2s!4v1629789456123!5m2!1sen!2s"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
