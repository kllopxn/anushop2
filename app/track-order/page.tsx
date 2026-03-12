"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, Package, Truck, CheckCircle, Clock, MapPin } from "lucide-react";
import { useState } from "react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId) setShowResult(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">ติดตามสถานะคำสั่งซื้อ</h1>
            <p className="text-slate-500">กรอกหมายเลขคำสั่งซื้อของคุณเพื่อตรวจสอบสถานะการจัดส่งล่าสุด</p>
          </div>

          <form onSubmit={handleSearch} className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-6 h-6 text-slate-400" />
            </div>
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="เช่น BM12345678"
              className="block w-full pl-12 pr-32 py-5 text-lg bg-white border-2 border-slate-100 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none"
            />
            <button
              type="submit"
              className="absolute inset-y-2 right-2 px-8 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all"
            >
              ติดตาม
            </button>
          </form>

          {showResult && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-primary p-8 text-white">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <p className="text-sm opacity-80 mb-1">หมายเลขคำสั่งซื้อ</p>
                    <h2 className="text-2xl font-bold">{orderId}</h2>
                  </div>
                  <div className="px-4 py-2 bg-white/20 backdrop-blur rounded-lg">
                    <p className="text-sm font-bold">กำลังจัดส่ง</p>
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-12">
                {/* Stepper */}
                <div className="relative">
                  <div className="absolute left-6 top-0 bottom-0 w-1 bg-slate-100"></div>
                  <div className="space-y-12">
                    <div className="relative flex gap-8">
                      <div className="z-10 w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-200">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      <div className="pt-2">
                        <p className="font-bold text-slate-900">ชำระเงินสำเร็จ</p>
                        <p className="text-sm text-slate-500">10 มี.ค. 2024 - 10:30 น.</p>
                      </div>
                    </div>
                    <div className="relative flex gap-8">
                      <div className="z-10 w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-200">
                        <Package className="w-6 h-6" />
                      </div>
                      <div className="pt-2">
                        <p className="font-bold text-slate-900">เตรียมสินค้าเรียบร้อย</p>
                        <p className="text-sm text-slate-500">10 มี.ค. 2024 - 14:45 น.</p>
                      </div>
                    </div>
                    <div className="relative flex gap-8">
                      <div className="z-10 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 animate-pulse">
                        <Truck className="w-6 h-6" />
                      </div>
                      <div className="pt-2">
                        <p className="font-bold text-slate-900">อยู่ระหว่างการจัดส่ง</p>
                        <p className="text-sm text-slate-500">11 มี.ค. 2024 - 08:20 น.</p>
                        <div className="mt-4 p-4 bg-slate-50 rounded-xl flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-primary mt-0.5" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">พัสดุถึงศูนย์กระจายสินค้า (บางนา)</p>
                            <p className="text-xs text-slate-500 mt-1">คาดว่าจะได้รับสินค้าภายในวันนี้</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative flex gap-8 opacity-40">
                      <div className="z-10 w-12 h-12 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      <div className="pt-2">
                        <p className="font-bold text-slate-900">จัดส่งสำเร็จ</p>
                        <p className="text-sm text-slate-500">รอการอัปเดต...</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                      <Clock className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">เวลาที่คาดว่าจะถึง</p>
                      <p className="text-lg font-bold text-slate-900">11 มี.ค. 2024 (14:00 - 16:00)</p>
                    </div>
                  </div>
                  <button className="w-full sm:w-auto px-8 py-3 border-2 border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all">
                    ติดต่อเจ้าหน้าที่
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
