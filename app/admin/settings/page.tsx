"use client";

import { Save, User, Bell, Shield, Globe, CreditCard } from "lucide-react";

export default function AdminSettings() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900">ตั้งค่าระบบ</h1>
        <p className="text-slate-500">จัดการข้อมูลร้านค้า การแจ้งเตือน และความปลอดภัย</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <nav className="space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-primary text-white font-bold text-sm">
            <User className="w-4 h-4" /> ทั่วไป
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium text-sm">
            <Bell className="w-4 h-4" /> การแจ้งเตือน
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium text-sm">
            <CreditCard className="w-4 h-4" /> การชำระเงิน
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium text-sm">
            <Globe className="w-4 h-4" /> ภาษาและภูมิภาค
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium text-sm">
            <Shield className="w-4 h-4" /> ความปลอดภัย
          </button>
        </nav>

        {/* Content */}
        <div className="md:col-span-3 space-y-6">
          <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">ข้อมูลร้านค้า</h2>
            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700">ชื่อร้านค้า</label>
                <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary" type="text" defaultValue="BlueMart Thailand" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700">อีเมลติดต่อ</label>
                <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary" type="email" defaultValue="contact@bluemart.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700">เบอร์โทรศัพท์</label>
                <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary" type="tel" defaultValue="02-123-4567" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700">ที่อยู่ร้านค้า</label>
                <textarea className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary" rows={3} defaultValue="123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร 10110"></textarea>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">โลโก้ร้านค้า</h2>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-2xl bg-primary flex items-center justify-center text-white">
                <Globe className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <button className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-black transition-colors">อัปโหลดรูปใหม่</button>
                <p className="text-xs text-slate-500">รองรับไฟล์ JPG, PNG หรือ SVG ขนาดไม่เกิน 2MB</p>
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-3">
            <button className="px-8 py-3 text-slate-600 font-bold hover:text-slate-900 transition-colors">คืนค่าเริ่มต้น</button>
            <button className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <Save className="w-5 h-5" />
              บันทึกการตั้งค่า
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
