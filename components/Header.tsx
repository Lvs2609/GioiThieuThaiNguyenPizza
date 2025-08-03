
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-['Pacifico'] text-2xl text-red-600">
            Pizza Thái Nguyên
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-red-600 transition-colors">
              Trang chủ
            </Link>
            <Link href="/menu" className="text-gray-700 hover:text-red-600 transition-colors">
              Thực đơn
            </Link>
            <Link href="/order" className="text-gray-700 hover:text-red-600 transition-colors">
              Đặt hàng
            </Link>
            <Link href="/track" className="text-gray-700 hover:text-red-600 transition-colors">
              Theo dõi đơn
            </Link>
            <Link href="/admin" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap cursor-pointer">
              Quản trị
            </Link>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
            </div>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              <Link href="/" className="text-gray-700 hover:text-red-600 py-2 px-4 rounded transition-colors">
                Trang chủ
              </Link>
              <Link href="/menu" className="text-gray-700 hover:text-red-600 py-2 px-4 rounded transition-colors">
                Thực đơn
              </Link>
              <Link href="/order" className="text-gray-700 hover:text-red-600 py-2 px-4 rounded transition-colors">
                Đặt hàng
              </Link>
              <Link href="/track" className="text-gray-700 hover:text-red-600 py-2 px-4 rounded transition-colors">
                Theo dõi đơn
              </Link>
              <Link href="/admin" className="bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">
                Quản trị
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
