"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CreditCard, Truck, ShieldCheck, MapPin } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">1</div>
                <h2 className="text-xl font-bold text-slate-900">ข้อมูลการจัดส่ง</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">ชื่อจริง</label>
                  <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:ring-2 focus:ring-primary" type="text" placeholder="สมชาย" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">นามสกุล</label>
                  <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:ring-2 focus:ring-primary" type="text" placeholder="มั่นใจ" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-slate-700">ที่อยู่</label>
                  <textarea className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:ring-2 focus:ring-primary" rows={3} placeholder="บ้านเลขที่, ถนน, ซอย..."></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">จังหวัด</label>
                  <select className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:ring-2 focus:ring-primary">
                    <option>กรุงเทพมหานคร</option>
                    <option>เชียงใหม่</option>
                    <option>ขอนแก่น</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">รหัสไปรษณีย์</label>
                  <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:ring-2 focus:ring-primary" type="text" placeholder="10110" />
                </div>
              </div>
            </section>

            <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">2</div>
                <h2 className="text-xl font-bold text-slate-900">วิธีการชำระเงิน</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="relative flex items-center gap-4 p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer">
                  <input type="radio" name="payment" defaultChecked className="hidden" />
                  <CreditCard className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-bold text-slate-900">บัตรเครดิต/เดบิต</p>
                    <p className="text-xs text-slate-500">Visa, Mastercard, JCB</p>
                  </div>
                </label>
                <label className="relative flex items-center gap-4 p-4 rounded-xl border-2 border-slate-100 hover:border-slate-200 cursor-pointer">
                  <input type="radio" name="payment" className="hidden" />
                  <div className="w-6 h-6 rounded-full border-2 border-slate-200 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-primary opacity-0"></div>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">โอนเงินผ่านธนาคาร</p>
                    <p className="text-xs text-slate-500">Mobile Banking / QR Code</p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900">สรุปการสั่งซื้อ</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 line-clamp-1">หูฟังไร้สาย Bluetooth Noise Cancelling</p>
                    <p className="text-xs text-slate-500">จำนวน: 1</p>
                  </div>
                  <p className="text-sm font-bold">฿1,290</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 line-clamp-1">นาฬิกาสมาร์ทวอทช์ รุ่น Limited Edition</p>
                    <p className="text-xs text-slate-500">จำนวน: 1</p>
                  </div>
                  <p className="text-sm font-bold">฿2,500</p>
                </div>
              </div>
              <div className="pt-6 border-t border-slate-100 space-y-3">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>ยอดรวม</span>
                  <span>฿3,790</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>ค่าจัดส่ง</span>
                  <span className="text-green-600 font-bold">ฟรี</span>
                </div>
                <div className="flex justify-between text-lg font-black text-slate-900 pt-2">
                  <span>ยอดชำระสุทธิ</span>
                  <span className="text-primary">฿3,790</span>
                </div>
              </div>
              <button className="w-full rounded-xl bg-primary py-4 text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                สั่งซื้อสินค้า
              </button>
              <p className="text-[10px] text-center text-slate-400">
                การคลิก &quot;สั่งซื้อสินค้า&quot; แสดงว่าคุณยอมรับ <Link href="#" className="underline">เงื่อนไขการบริการ</Link> ของเรา
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-500">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs">ชำระเงินปลอดภัยด้วยการเข้ารหัส SSL</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500">
                <Truck className="w-5 h-5" />
                <span className="text-xs">จัดส่งโดยพันธมิตรขนส่งชั้นนำ</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
