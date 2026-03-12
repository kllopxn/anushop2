"use client";

import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";

const STATS = [
  { name: "ยอดขายทั้งหมด", value: "฿1,250,000", change: "+12.5%", trend: "up", icon: DollarSign, color: "bg-blue-500" },
  { name: "คำสั่งซื้อใหม่", value: "156", change: "+8.2%", trend: "up", icon: ShoppingCart, color: "bg-emerald-500" },
  { name: "ลูกค้าใหม่", value: "48", change: "-2.4%", trend: "down", icon: Users, color: "bg-purple-500" },
  { name: "อัตราการซื้อซ้ำ", value: "24.5%", change: "+4.1%", trend: "up", icon: TrendingUp, color: "bg-orange-500" },
];

const RECENT_ORDERS = [
  { id: "#BM-9852", customer: "สมชาย มั่นใจ", product: "หูฟังไร้สาย Pro X", amount: "฿1,290", status: "สำเร็จ", date: "10 นาทีที่แล้ว" },
  { id: "#BM-9851", customer: "วิภาดา สวยงาม", product: "สมาร์ทวอทช์ Limited", amount: "฿2,500", status: "รอดำเนินการ", date: "25 นาทีที่แล้ว" },
  { id: "#BM-9850", customer: "ธนา มั่งคั่ง", product: "ลำโพงบลูทูธ", amount: "฿890", status: "ยกเลิก", date: "1 ชม. ที่แล้ว" },
  { id: "#BM-9849", customer: "ณิชา พัฒนา", product: "กล้อง Mirrorless", amount: "฿15,900", status: "สำเร็จ", date: "2 ชม. ที่แล้ว" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900">แดชบอร์ดภาพรวม</h1>
        <p className="text-slate-500">ยินดีต้อนรับกลับมา! นี่คือสรุปผลการดำเนินงานของร้านค้าในวันนี้</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.color} text-white`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-bold ${stat.trend === "up" ? "text-emerald-600" : "text-red-600"}`}>
                {stat.change}
                {stat.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              </div>
            </div>
            <p className="text-sm font-medium text-slate-500">{stat.name}</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">คำสั่งซื้อล่าสุด</h2>
            <button className="text-sm font-bold text-primary hover:underline">ดูทั้งหมด</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-bold">ID</th>
                  <th className="px-6 py-4 font-bold">ลูกค้า</th>
                  <th className="px-6 py-4 font-bold">สินค้า</th>
                  <th className="px-6 py-4 font-bold">ยอดเงิน</th>
                  <th className="px-6 py-4 font-bold">สถานะ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {RECENT_ORDERS.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{order.product}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        order.status === "สำเร็จ" ? "bg-emerald-100 text-emerald-700" :
                        order.status === "รอดำเนินการ" ? "bg-amber-100 text-amber-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">สินค้าขายดี</h2>
          </div>
          <div className="p-6 space-y-6">
            {[
              { name: "หูฟังไร้สาย Pro X", sales: "85 ชิ้น", price: "฿1,290", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhoaK1FKv3ChJ5UFXPGAAJEq5-YX9Hy25aQbPANZEnIt8iqb0v8iS5dRA8Ijxo6QBdoOaDr-9714_p_a32UtQ-yCXDt790AU8k9bHTnfcuZVFBGWWNGsRLV9nnBWoz1g4WUA0XeR1Xs3N6Z4njO67bkNn-6VPsWwCinA97YSCEdlcgWdht6uWYJQxQE_IXi17WEGjTg4wu8c7GGxlSlsldlxmHc6kcReKKdX-KEkhTk2slyqEizrnXnFHCQGdRm7BcrjqZ2sWzN40" },
              { name: "สมาร์ทวอทช์ Limited", sales: "62 ชิ้น", price: "฿2,500", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrAt6-GOrO9LTltjGNFIvsvqGGhXdAqsmmvNZ5DVONsBIqTtTga9nO7UBWbT0BoIQcefwwLAUjL_0qlIR5M3_0gHtphHV9mz4HZ6KRY4gkUCi5URlpZ-ZkfnTNxPZrPx9gqulyni_musD7qV8CoZXxaktPJNi3HSizGdbJ3NSy_kE3HR3UoxZTVXizrBAwO2gy6Ygikw9VVuRvcCiVJCjFkxXqe9dLdzSOWCebcQZaj0Y6JXcFg0uEORo7f3cszcjMHCWwsnrrPt8" },
              { name: "ลำโพงบลูทูธ", sales: "45 ชิ้น", price: "฿890", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiBTXkswhm3sT1bBvOl5hQltcr_9vMBzrXcbAHeQ9UqBkqMoIe6hsvlYTKzPg4glEA6BZG01F0jFz_N410KdcnwB6ZoJeJ78lB-hK1MRD90xiLZ8OWOt7N12765zblLlyK8sKQGoWpgROD3-iNDtaeFUybZV-uN3Ek5WRKBu5Bc1Lqkt9Bl6uhsFknu-oJF_tBD9TRfREhvA4JFPEltkoPtvcVtodWgAY_3D-CCaiL9KG4d2_r0a3DmKHrMkRNMP30zLQpzjcWsQE" },
            ].map((item) => (
              <div key={item.name} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden relative">
                  <img src={item.img} alt={item.name} className="object-cover w-full h-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.sales}</p>
                </div>
                <p className="text-sm font-bold text-primary">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
