"use client";

import { Plus, Search, Filter, MoreVertical, Edit2, Trash2, Eye } from "lucide-react";
import Image from "next/image";

const PRODUCTS = [
  { id: 1, name: "หูฟังไร้สาย Pro X", category: "อิเล็กทรอนิกส์", price: "฿1,290", stock: 45, status: "มีสินค้า", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhoaK1FKv3ChJ5UFXPGAAJEq5-YX9Hy25aQbPANZEnIt8iqb0v8iS5dRA8Ijxo6QBdoOaDr-9714_p_a32UtQ-yCXDt790AU8k9bHTnfcuZVFBGWWNGsRLV9nnBWoz1g4WUA0XeR1Xs3N6Z4njO67bkNn-6VPsWwCinA97YSCEdlcgWdht6uWYJQxQE_IXi17WEGjTg4wu8c7GGxlSlsldlxmHc6kcReKKdX-KEkhTk2slyqEizrnXnFHCQGdRm7BcrjqZ2sWzN40" },
  { id: 2, name: "สมาร์ทวอทช์ Limited", category: "อุปกรณ์เสริม", price: "฿2,500", stock: 12, status: "สินค้าใกล้หมด", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrAt6-GOrO9LTltjGNFIvsvqGGhXdAqsmmvNZ5DVONsBIqTtTga9nO7UBWbT0BoIQcefwwLAUjL_0qlIR5M3_0gHtphHV9mz4HZ6KRY4gkUCi5URlpZ-ZkfnTNxPZrPx9gqulyni_musD7qV8CoZXxaktPJNi3HSizGdbJ3NSy_kE3HR3UoxZTVXizrBAwO2gy6Ygikw9VVuRvcCiVJCjFkxXqe9dLdzSOWCebcQZaj0Y6JXcFg0uEORo7f3cszcjMHCWwsnrrPt8" },
  { id: 3, name: "ลำโพงบลูทูธ", category: "อิเล็กทรอนิกส์", price: "฿890", stock: 0, status: "สินค้าหมด", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiBTXkswhm3sT1bBvOl5hQltcr_9vMBzrXcbAHeQ9UqBkqMoIe6hsvlYTKzPg4glEA6BZG01F0jFz_N410KdcnwB6ZoJeJ78lB-hK1MRD90xiLZ8OWOt7N12765zblLlyK8sKQGoWpgROD3-iNDtaeFUybZV-uN3Ek5WRKBu5Bc1Lqkt9Bl6uhsFknu-oJF_tBD9TRfREhvA4JFPEltkoPtvcVtodWgAY_3D-CCaiL9KG4d2_r0a3DmKHrMkRNMP30zLQpzjcWsQE" },
  { id: 4, name: "กล้อง Mirrorless", category: "กล้อง", price: "฿15,900", stock: 8, status: "มีสินค้า", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBl3W6__XrrAMvXxGUuFabJ83QMTPcBMBay5vPqu6E--X2n8Y8mG0hJODWg9LDLk0bBgG16JdRWJw4QQ9TJrUCcdaYyhJZXFil6p_4cYe-svw-6ruXyoybXJCyQlOiujwnPpHAKGmWZtSfM-FgMx4N3mfd6jJAHoG-rNaA5DYJdWapPBA12ON7pfwGqOWFmg-fGef1ek8tdVxQctsV6QBtMEZ_ZXFh7XtvDnrwT9gMAVjpE5lv7pVFxvW6tuFKYHL9itI4I8UYMaQ8" },
];

export default function AdminProducts() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">จัดการสินค้า</h1>
          <p className="text-slate-500">เพิ่ม แก้ไข และลบสินค้าในร้านค้าของคุณ</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
          <Plus className="w-5 h-5" />
          เพิ่มสินค้าใหม่
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาชื่อสินค้า..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
            <Filter className="w-4 h-4" />
            หมวดหมู่
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
            สถานะ
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4 font-bold">สินค้า</th>
                <th className="px-6 py-4 font-bold">หมวดหมู่</th>
                <th className="px-6 py-4 font-bold">ราคา</th>
                <th className="px-6 py-4 font-bold">สต็อก</th>
                <th className="px-6 py-4 font-bold">สถานะ</th>
                <th className="px-6 py-4 font-bold text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PRODUCTS.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden relative flex-shrink-0">
                        <Image src={product.img} alt={product.name} fill className="object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-sm font-bold text-slate-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{product.category}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{product.price}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{product.stock} ชิ้น</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      product.status === "มีสินค้า" ? "bg-emerald-100 text-emerald-700" :
                      product.status === "สินค้าใกล้หมด" ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-6 border-t border-slate-100 flex justify-between items-center">
          <p className="text-sm text-slate-500">แสดง 1-4 จากทั้งหมด 12 รายการ</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium disabled:opacity-50" disabled>ก่อนหน้า</button>
            <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">ถัดไป</button>
          </div>
        </div>
      </div>
    </div>
  );
}
