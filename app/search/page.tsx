"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Search, History, Heart, Plus, X } from "lucide-react";

const RESULTS = [
  {
    id: "r1",
    brand: "ตรามาบุญครอง",
    title: "ข้าวหอมมะลิใหม่ 100% ขนาด 5 กก.",
    price: 195,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAK2qx7eIOmwQuPbA9hlyJGh13YwDj5hCJRAvdft07IPp45SycTHiZj_0YyQF6OB9cLFNIdqayHLUIJrcQ2PW3wn_DQh6VSNSSrnfD4-MioD1TWMFqWolZDjCKppP1cw6qyxdkNbE5KKhYI4YMVIP2KGtUKVy5z2MT25hrL5dKvR7_5Q03KrzTL3VoRDnrcPheq-M2QwTjSaCdN8TT3EybnhSmxdIvDagv0B-br9Ix4tDRL730MUvZOxbTsbAASIDvqlobNAl6-TxI"
  },
  {
    id: "r2",
    brand: "ตราหงษ์ทอง",
    title: "ข้าวหอมมะลิคัดพิเศษ (ถุงสีทอง) 5 กก.",
    price: 215,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDExWvJHsFG8C2Kf4FpmiSRW1VMjTjDJm3SwlNxkL291VO6py6YerZR6QWpQwna01Hu60n0-9_6-SDKX21gs0p4VU6tYyliqr7BY2t7l0-HZxQTbWr1EcM4fuQxUhCic0sX5lsORC37CJtioOwrT0Ai2hGb1Hc8OHtQRvrw-wj3fWvWuW2Vj-ZSpKJC24dxZUI-gfeiaGRBF_Vg9ADOQjB0J4GvvN62v3FwumrqeKXnh3e5MN0EkHvxwE4Ya3y6MHIVihI4nMeYnw"
  },
  {
    id: "r3",
    brand: "Ready-to-eat",
    title: "ข้าวหอมมะลิหุงสุกพร้อมทาน (แพ็ค 3 ถ้วย)",
    price: 45,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6sBX6-WN72wF8NkNGH9pCimwyYOpML40wHQay1crtUPpSqcojhABcCYlHpxNxbGWDEayLxujxY_PVUHAz_Qv3z-kJSCxGV3280qeG_uy8K8YVWHnR2lazYsvVfI4uYQ1PbHxJlA32805GPjTCugYzQNDrDGvR-i5274EUF6dvl2qMkssAFPB7X3ldChl7NHLP5I29LAzx-TG_ltPlc4a3tYPYs7_EM4F6wXPp47LIf9S7rRvKyntxaYKepgicQMvB0-Q3yU8uNpM"
  },
  {
    id: "r4",
    brand: "Organic Life",
    title: "ข้าวหอมมะลิแดงออร์แกนิค 1 กก.",
    price: 89,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3gtbCZsbP3_XXRy76VGFrF9eZ5tdqmqakgZLtL8jR94UeeqrajDmmnlp4lAynfXG4jBBUXq1Fhwktq4bgTu1O_jHnT4CCTp0c-MyVFp5IOKrkyEXRRwLgukj3Lj0_T_QiP6Jy9d_OSDirjXqd72qe9ImzEvyj-FjChUkA4ryoQ1wdC0-nNQlY2v839twd25IDrWeVHek8Mz9ra3iUH2U38QXK9gNTMhifloO1pJKcqcP7gWpG2mjMWNO9jQLfZ6Rp8tJAvAvf0QU"
  }
];

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-10 py-8">
        <div className="flex flex-col gap-8">
          {/* Active Search Input */}
          <div className="w-full">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="w-6 h-6 text-primary" />
              </div>
              <input
                autoFocus
                className="block w-full pl-12 pr-12 py-4 text-lg bg-white border-2 border-primary rounded-xl shadow-lg shadow-primary/5 focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                placeholder="พิมพ์ชื่อสินค้าที่คุณต้องการค้นหา..."
                type="text"
                defaultValue="ข้าวหอมมะลิ"
              />
              <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Recent Searches Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-900 text-lg font-bold">การค้นหาล่าสุด</h3>
              <button className="text-sm text-primary font-medium hover:underline">ล้างทั้งหมด</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {["ข้าวสาร", "นมจืด", "มาม่า", "ไข่ไก่"].map((term) => (
                <button key={term} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-200/50 text-slate-700 text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all">
                  <History className="w-4 h-4" /> {term}
                </button>
              ))}
            </div>
          </section>

          {/* Search Results */}
          <section>
            <h3 className="text-slate-900 text-lg font-bold mb-6">ผลลัพธ์สำหรับ &quot;ข้าวหอมมะลิ&quot; (12 รายการ)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {RESULTS.map((item) => (
                <div key={item.id} className="bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-slate-100 relative group overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <button className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 backdrop-blur-sm text-slate-400 hover:text-red-500 transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-400 mb-1">{item.brand}</p>
                    <h4 className="font-medium text-slate-900 text-sm mb-2 line-clamp-2">{item.title}</h4>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-primary font-bold">฿{item.price}</span>
                      <button className="size-8 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary/90">
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
