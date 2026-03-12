"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useState } from "react";

const INITIAL_CART = [
  {
    id: "1",
    title: "หูฟังไร้สาย Bluetooth Noise Cancelling",
    price: 1290,
    quantity: 1,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhoaK1FKv3ChJ5UFXPGAAJEq5-YX9Hy25aQbPANZEnIt8iqb0v8iS5dRA8Ijxo6QBdoOaDr-9714_p_a32UtQ-yCXDt790AU8k9bHTnfcuZVFBGWWNGsRLV9nnBWoz1g4WUA0XeR1Xs3N6Z4njO67bkNn-6VPsWwCinA97YSCEdlcgWdht6uWYJQxQE_IXi17WEGjTg4wu8c7GGxlSlsldlxmHc6kcReKKdX-KEkhTk2slyqEizrnXnFHCQGdRm7BcrjqZ2sWzN40"
  },
  {
    id: "2",
    title: "นาฬิกาสมาร์ทวอทช์ รุ่น Limited Edition",
    price: 2500,
    quantity: 1,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrAt6-GOrO9LTltjGNFIvsvqGGhXdAqsmmvNZ5DVONsBIqTtTga9nO7UBWbT0BoIQcefwwLAUjL_0qlIR5M3_0gHtphHV9mz4HZ6KRY4gkUCi5URlpZ-ZkfnTNxPZrPx9gqulyni_musD7qV8CoZXxaktPJNi3HSizGdbJ3NSy_kE3HR3UoxZTVXizrBAwO2gy6Ygikw9VVuRvcCiVJCjFkxXqe9dLdzSOWCebcQZaj0Y6JXcFg0uEORo7f3cszcjMHCWwsnrrPt8"
  }
];

export default function CartPage() {
  const [cart, setCart] = useState(INITIAL_CART);

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center p-8 text-center">
          <ShoppingBag className="w-20 h-20 text-slate-200 mb-6" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">ตะกร้าสินค้าของคุณว่างเปล่า</h1>
          <p className="text-slate-500 mb-8">ออกไปเลือกช้อปสินค้าที่คุณต้องการกันเลย!</p>
          <Link href="/" className="rounded-xl bg-primary px-8 py-3 text-white font-bold hover:bg-primary/90 transition-all">
            เริ่มช้อปปิ้ง
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        <h1 className="text-3xl font-black text-slate-900 mb-8">ตะกร้าสินค้า ({cart.length})</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <Image src={item.image} alt={item.title} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="font-bold text-slate-900 sm:text-lg line-clamp-2">{item.title}</h3>
                    <button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-primary font-black text-lg mb-4">฿{item.price.toLocaleString()}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center border border-slate-200 rounded-lg">
                      <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 hover:bg-slate-50">-</button>
                      <span className="px-4 py-1 font-bold text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 hover:bg-slate-50">+</button>
                    </div>
                    <p className="font-bold text-slate-900">฿{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900">สรุปคำสั่งซื้อ</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-slate-600">
                  <span>ยอดรวมสินค้า</span>
                  <span>฿{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>ค่าจัดส่ง</span>
                  <span>{shipping === 0 ? "ฟรี" : `฿${shipping}`}</span>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                  <span className="font-bold text-slate-900">ยอดชำระสุทธิ</span>
                  <span className="text-2xl font-black text-primary">฿{total.toLocaleString()}</span>
                </div>
              </div>
              <Link href="/checkout" className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-4 text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                ดำเนินการชำระเงิน
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-200">
              <p className="text-sm font-medium text-slate-600 mb-3">มีรหัสส่วนลด?</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="กรอกรหัสส่วนลด"
                  className="flex-1 rounded-lg border-slate-200 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-primary"
                />
                <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-black transition-colors">
                  ใช้
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
