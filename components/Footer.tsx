import Link from "next/link";
import { ShoppingBag, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 text-primary mb-6">
              <ShoppingBag className="w-8 h-8" />
              <h2 className="text-xl font-bold tracking-tight text-slate-900">BlueMart</h2>
            </div>
            <p className="text-slate-500 max-w-sm mb-6">
              แพลตฟอร์มอีคอมเมิร์ซที่รวมสินค้าคุณภาพจากแบรนด์ชั้นนำ พร้อมการบริการที่ประทับใจและการจัดส่งที่รวดเร็ว
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-6">เกี่ยวกับ</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-sm text-slate-500 hover:text-primary transition-colors">เกี่ยวกับเรา</Link></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">ร่วมงานกับเรา</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">ข่าวประชาสัมพันธ์</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-6">บริการลูกค้า</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">ศูนย์ช่วยเหลือ</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">การคืนสินค้า</a></li>
              <li><Link href="/track-order" className="text-sm text-slate-500 hover:text-primary transition-colors">การติดตามคำสั่งซื้อ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-6">ช่วยเหลือ</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">ความปลอดภัย</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">เงื่อนไขการใช้งาน</a></li>
              <li><Link href="/contact" className="text-sm text-slate-500 hover:text-primary transition-colors">ติดต่อเรา</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">© 2024 BlueMart Thailand. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-xs text-slate-500">นโยบายความเป็นส่วนตัว</span>
            <span className="text-xs text-slate-500">ข้อกำหนดและเงื่อนไข</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
