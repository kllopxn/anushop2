"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <header className="py-12 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">ติดต่อเรา</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            หากคุณมีข้อสงสัยหรือต้องการความช่วยเหลือ ทีมงานของเราพร้อมให้บริการคุณตลอด 24 ชั่วโมง
          </p>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form Section */}
          <div className="lg:col-span-2 space-y-8 bg-white p-8 rounded-xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold">ส่งข้อความหาเรา</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700">ชื่อ-นามสกุล</label>
                  <input
                    className="w-full rounded-lg border-slate-200 bg-slate-50 focus:ring-2 focus:ring-primary focus:border-primary px-4 py-3 text-sm"
                    placeholder="กรอกชื่อของคุณ"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700">อีเมล</label>
                  <input
                    className="w-full rounded-lg border-slate-200 bg-slate-50 focus:ring-2 focus:ring-primary focus:border-primary px-4 py-3 text-sm"
                    placeholder="example@email.com"
                    type="email"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">หัวข้อติดต่อ</label>
                <select className="w-full rounded-lg border-slate-200 bg-slate-50 focus:ring-2 focus:ring-primary focus:border-primary px-4 py-3 text-sm">
                  <option>สอบถามข้อมูลสินค้า</option>
                  <option>แจ้งปัญหาการใช้งาน</option>
                  <option>ติดตามสถานะการจัดส่ง</option>
                  <option>ข้อเสนอแนะอื่นๆ</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">ข้อความ</label>
                <textarea
                  className="w-full rounded-lg border-slate-200 bg-slate-50 focus:ring-2 focus:ring-primary focus:border-primary px-4 py-3 text-sm"
                  placeholder="พิมพ์ข้อความของคุณที่นี่..."
                  rows={5}
                ></textarea>
              </div>
              <button
                className="w-full md:w-auto px-10 py-3 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
                type="submit"
              >
                ส่งข้อความ
              </button>
            </form>
          </div>

          {/* Sidebar Info Section */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 space-y-6">
              <h2 className="text-xl font-bold border-b border-slate-100 pb-4">ข้อมูลการติดต่อ</h2>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">ที่อยู่</p>
                  <p className="text-sm text-slate-500 mt-1">123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร 10110</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">เบอร์โทรศัพท์</p>
                  <p className="text-sm text-slate-500 mt-1">02-123-4567</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">อีเมล</p>
                  <p className="text-sm text-slate-500 mt-1">support@bluemart.com</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative group overflow-hidden rounded-xl border border-slate-100 shadow-sm h-64">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1k1P7O19jN51dwkAtCocYv8PkoFnZUXUoYuDNletgqeEan0BzKDveDf6dHqLANMrbDiU-cipUd3UhE9lbcThJ_9LCPEnZlNvQEzUnrUgLjGaxMQTMQRHm_0iurrDMgDkrqLMN7FA1C7gcrUspkZpEfwVA65YzV1J7Z67ueySxtONgSY7tZ8aR_V3rUXZ2ofcfjgkI6utp3F5QMXcN0y87X5bM97256-q3Fe-E9z2Nc9_MRLKWxlWfu_awQrAdEhMSIX3jhZLjxnY"
                alt="Map"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-3 rounded-lg flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">ดูแผนที่บน Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
