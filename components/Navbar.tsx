"use client";

import Link from "next/link";
import { ShoppingCart, User, Search, Menu, ShoppingBag } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [cartCount] = useState(3);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 text-primary">
              <ShoppingBag className="w-8 h-8" />
              <h2 className="text-xl font-bold tracking-tight text-slate-900">BlueMart</h2>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm font-semibold hover:text-primary transition-colors">หน้าแรก</Link>
              <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">เกี่ยวกับเรา</Link>
              <Link href="/services" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">บริการ</Link>
              <Link href="/contact" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">ติดต่อเรา</Link>
            </nav>
          </div>

          <div className="flex flex-1 items-center justify-end gap-4">
            <div className="hidden sm:flex flex-1 max-w-md relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                className="block w-full rounded-lg border-none bg-slate-100 py-2 pl-10 pr-3 text-sm placeholder-slate-500 focus:ring-2 focus:ring-primary"
                placeholder="ค้นหาสินค้าที่ต้องการ..."
                type="text"
              />
            </div>
            <div className="flex items-center gap-2">
              <Link href="/cart" className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link href="/admin" className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                <User className="w-6 h-6" />
              </Link>
              <button className="md:hidden p-2 text-slate-600">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
