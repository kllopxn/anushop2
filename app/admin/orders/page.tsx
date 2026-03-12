"use client";

import { Search, Filter, Download, Eye, MoreVertical, CheckCircle, Clock, XCircle } from "lucide-react";

const ORDERS = [
  { id: "#BM-9852", customer: "สมชาย มั่นใจ", date: "11 มี.ค. 2024", total: "฿1,290", payment: "บัตรเครดิต", status: "สำเร็จ" },
  { id: "#BM-9851", customer: "วิภาดา สวยงาม", date: "11 มี.ค. 2024", total: "฿2,500", payment: "โอนเงิน", status: "รอดำเนินการ" },
  { id: "#BM-9850", customer: "ธนา มั่งคั่ง", date: "10 มี.ค. 2024", total: "฿890", payment: "บัตรเครดิต", status: "ยกเลิก" },
  { id: "#BM-9849", customer: "ณิชา พัฒนา", date: "10 มี.ค. 2024", total: "฿15,900", payment: "โอนเงิน", status: "สำเร็จ" },
  { id: "#BM-9848", customer: "วรรณนา ใส่ใจ", date: "09 มี.ค. 2024", total: "฿3,450", payment: "บัตรเครดิต", status: "กำลังจัดส่ง" },
];

export default function AdminOrders() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">จัดการคำสั่งซื้อ</h1>
          <p className="text-slate-500">ติดตามและจัดการรายการสั่งซื้อทั้งหมดจากลูกค้า</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-900 font-bold rounded-xl hover:bg-slate-50 transition-all shadow-sm">
          <Download className="w-5 h-5" />
          ส่งออกข้อมูล
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">ทั้งหมด</p>
            <p className="text-lg font-black text-slate-900">1,245</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">รอดำเนินการ</p>
            <p className="text-lg font-black text-slate-900">12</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">สำเร็จ</p>
            <p className="text-lg font-black text-slate-900">1,180</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
            <XCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">ยกเลิก</p>
            <p className="text-lg font-black text-slate-900">53</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาหมายเลขคำสั่งซื้อ หรือชื่อลูกค้า..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
            <Filter className="w-4 h-4" />
            ตัวกรอง
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
            วันที่
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4 font-bold">หมายเลขสั่งซื้อ</th>
                <th className="px-6 py-4 font-bold">ลูกค้า</th>
                <th className="px-6 py-4 font-bold">วันที่</th>
                <th className="px-6 py-4 font-bold">ยอดเงิน</th>
                <th className="px-6 py-4 font-bold">ชำระเงิน</th>
                <th className="px-6 py-4 font-bold">สถานะ</th>
                <th className="px-6 py-4 font-bold text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{order.customer}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{order.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{order.total}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{order.payment}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      order.status === "สำเร็จ" ? "bg-emerald-100 text-emerald-700" :
                      order.status === "รอดำเนินการ" ? "bg-amber-100 text-amber-700" :
                      order.status === "กำลังจัดส่ง" ? "bg-blue-100 text-blue-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { ShoppingCart } from "lucide-react";
