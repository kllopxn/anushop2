"use client";

import { Search, Filter, Mail, Phone, MoreVertical, UserPlus, Trash2, Edit2 } from "lucide-react";
import { useState } from "react";

const CUSTOMERS = [
  { id: 1, name: "สมชาย มั่นใจ", email: "somchai@email.com", phone: "081-234-5678", orders: 12, spent: "฿15,400", status: "ปกติ" },
  { id: 2, name: "วิภาดา สวยงาม", email: "vipada@email.com", phone: "082-345-6789", orders: 5, spent: "฿8,200", status: "VIP" },
  { id: 3, name: "ธนา มั่งคั่ง", email: "thana@email.com", phone: "083-456-7890", orders: 24, spent: "฿45,900", status: "VIP" },
  { id: 4, name: "ณิชา พัฒนา", email: "nicha@email.com", phone: "084-567-8901", orders: 2, spent: "฿1,290", status: "ปกติ" },
  { id: 5, name: "วรรณนา ใส่ใจ", email: "wannana@email.com", phone: "085-678-9012", orders: 8, spent: "฿12,500", status: "ปกติ" },
];

export default function AdminCustomers() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">จัดการลูกค้า</h1>
          <p className="text-slate-500">ดูข้อมูลและประวัติการสั่งซื้อของลูกค้าทั้งหมด</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <UserPlus className="w-5 h-5" />
          เพิ่มลูกค้าใหม่
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาชื่อ, อีเมล หรือเบอร์โทรศัพท์..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
            <Filter className="w-4 h-4" />
            สถานะ
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4 font-bold">ลูกค้า</th>
                <th className="px-6 py-4 font-bold">ข้อมูลติดต่อ</th>
                <th className="px-6 py-4 font-bold">จำนวนคำสั่งซื้อ</th>
                <th className="px-6 py-4 font-bold">ยอดใช้จ่ายรวม</th>
                <th className="px-6 py-4 font-bold">สถานะ</th>
                <th className="px-6 py-4 font-bold text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CUSTOMERS.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold">
                        {customer.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-slate-900">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Mail className="w-3 h-3" /> {customer.email}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Phone className="w-3 h-3" /> {customer.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{customer.orders} รายการ</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{customer.spent}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      customer.status === "VIP" ? "bg-purple-100 text-purple-700" : "bg-slate-100 text-slate-700"
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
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
      </div>

      {/* Add Customer Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">เพิ่มลูกค้าใหม่</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <MoreVertical className="w-6 h-6 rotate-90" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">ชื่อ</label>
                  <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm" type="text" placeholder="สมชาย" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">นามสกุล</label>
                  <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm" type="text" placeholder="มั่นใจ" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">อีเมล</label>
                <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm" type="email" placeholder="example@email.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">เบอร์โทรศัพท์</label>
                <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm" type="tel" placeholder="08x-xxx-xxxx" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">สถานะ</label>
                <select className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm">
                  <option>ปกติ</option>
                  <option>VIP</option>
                </select>
              </div>
            </div>
            <div className="p-6 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-6 py-2 text-sm font-bold text-slate-600 hover:text-slate-900">ยกเลิก</button>
              <button className="px-6 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90">บันทึกข้อมูล</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
