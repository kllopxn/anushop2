"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Star, ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { useState, use } from "react";
import { motion } from "motion/react";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = {
    id: id,
    title: "หูฟังไร้สาย Bluetooth Noise Cancelling รุ่น Pro X",
    category: "อิเล็กทรอนิกส์ > อุปกรณ์เสียง",
    price: 1290,
    originalPrice: 1990,
    rating: 4.8,
    reviews: 124,
    stock: 15,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhoaK1FKv3ChJ5UFXPGAAJEq5-YX9Hy25aQbPANZEnIt8iqb0v8iS5dRA8Ijxo6QBdoOaDr-9714_p_a32UtQ-yCXDt790AU8k9bHTnfcuZVFBGWWNGsRLV9nnBWoz1g4WUA0XeR1Xs3N6Z4njO67bkNn-6VPsWwCinA97YSCEdlcgWdht6uWYJQxQE_IXi17WEGjTg4wu8c7GGxlSlsldlxmHc6kcReKKdX-KEkhTk2slyqEizrnXnFHCQGdRm7BcrjqZ2sWzN40",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiBTXkswhm3sT1bBvOl5hQltcr_9vMBzrXcbAHeQ9UqBkqMoIe6hsvlYTKzPg4glEA6BZG01F0jFz_N410KdcnwB6ZoJeJ78lB-hK1MRD90xiLZ8OWOt7N12765zblLlyK8sKQGoWpgROD3-iNDtaeFUybZV-uN3Ek5WRKBu5Bc1Lqkt9Bl6uhsFknu-oJF_tBD9TRfREhvA4JFPEltkoPtvcVtodWgAY_3D-CCaiL9KG4d2_r0a3DmKHrMkRNMP30zLQpzjcWsQE"
    ],
    description: "หูฟังไร้สายคุณภาพสูงที่มาพร้อมกับเทคโนโลยีตัดเสียงรบกวน Active Noise Cancelling (ANC) ช่วยให้คุณดื่มด่ำกับเสียงเพลงได้อย่างเต็มที่โดยไม่มีเสียงรบกวนจากภายนอก ดีไซน์ทันสมัย สวมใส่สบายตลอดทั้งวัน แบตเตอรี่ใช้งานได้ยาวนานสูงสุด 30 ชั่วโมง"
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <Image
                src={product.images[selectedImage]}
                alt={product.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-primary">{product.category}</p>
              <h1 className="text-3xl font-black text-slate-900">{product.title}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold text-slate-900">{product.rating}</span>
                </div>
                <span className="text-sm text-slate-500 underline cursor-pointer">{product.reviews} รีวิว</span>
                <span className="text-sm text-green-600 font-bold">มีสินค้าในสต็อก ({product.stock})</span>
              </div>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-black text-primary">฿{product.price.toLocaleString()}</span>
              <span className="text-xl text-slate-400 line-through">฿{product.originalPrice.toLocaleString()}</span>
              <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded">ลด 35%</span>
            </div>

            <p className="text-slate-600 leading-relaxed">{product.description}</p>

            <div className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-6">
                <span className="text-sm font-bold text-slate-900">จำนวน:</span>
                <div className="flex items-center border border-slate-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-slate-50 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-bold min-w-[3rem] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-2 hover:bg-slate-50 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="flex-1 rounded-xl bg-primary py-4 text-base font-bold text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  เพิ่มลงตะกร้า
                </button>
                <button className="rounded-xl border border-slate-200 p-4 hover:bg-slate-50 transition-colors">
                  <Heart className="w-6 h-6 text-slate-400" />
                </button>
                <button className="rounded-xl border border-slate-200 p-4 hover:bg-slate-50 transition-colors">
                  <Share2 className="w-6 h-6 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-xs font-medium text-slate-600">จัดส่งฟรีเมื่อซื้อครบ ฿500</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-medium text-slate-600">รับประกันสินค้า 1 ปี</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-primary" />
                <span className="text-xs font-medium text-slate-600">คืนสินค้าได้ภายใน 7 วัน</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
