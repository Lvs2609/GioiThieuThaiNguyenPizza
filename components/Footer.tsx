
'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-['Pacifico'] text-xl text-red-400 mb-4">Pizza Thái Nguyên</h3>
            <p className="text-gray-400 mb-4">
              Hương vị pizza Ý chính thống giữa lòng Thái Nguyên. Nguyên liệu tươi ngon, công thức truyền thống.
            </p>
            <div className="flex space-x-3">
              <div className="w-8 h-8 flex items-center justify-center bg-red-600 rounded-full cursor-pointer hover:bg-red-700">
                <i className="ri-facebook-fill"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-red-600 rounded-full cursor-pointer hover:bg-red-700">
                <i className="ri-instagram-line"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-red-600 rounded-full cursor-pointer hover:bg-red-700">
                <i className="ri-phone-fill"></i>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Liên hệ</h4>
            <div className="space-y-2 text-gray-400">
              <p className="flex items-center">
                <div className="w-4 h-4 flex items-center justify-center mr-2">
                  <i className="ri-map-pin-line"></i>
                </div>
                123 Đường Lương Ngọc Quyến, Thái Nguyên
              </p>
              <p className="flex items-center">
                <div className="w-4 h-4 flex items-center justify-center mr-2">
                  <i className="ri-phone-line"></i>
                </div>
                0208 123 4567
              </p>
              <p className="flex items-center">
                <div className="w-4 h-4 flex items-center justify-center mr-2">
                  <i className="ri-mail-line"></i>
                </div>
                info@pizzathainguyen.vn
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Giờ mở cửa</h4>
            <div className="space-y-2 text-gray-400">
              <p>Thứ 2 - Thứ 6: 10:00 - 22:00</p>
              <p>Thứ 7 - Chủ nhật: 9:00 - 23:00</p>
              <p className="text-red-400 font-medium">Giao hàng tận nơi</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Dịch vụ</h4>
            <div className="space-y-2 text-gray-400">
              <p>• Đặt hàng online</p>
              <p>• Giao hàng miễn phí</p>
              <p>• Pizza tự chọn</p>
              <p>• Tiệc sinh nhật</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Pizza Thái Nguyên. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}
