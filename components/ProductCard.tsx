"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
}

export default function ProductCard({ id, title, category, price, image, tag }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group flex flex-col rounded-xl bg-white border border-slate-200 overflow-hidden transition-shadow hover:shadow-xl"
    >
      <Link href={`/product/${id}`} className="relative aspect-square overflow-hidden bg-slate-100">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {tag && (
          <span className={`absolute top-3 left-3 text-white text-[10px] font-bold px-2 py-1 rounded ${tag === 'HOT' ? 'bg-red-500' : 'bg-primary'}`}>
            {tag}
          </span>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-slate-500 mb-1">{category}</p>
        <h3 className="font-bold text-slate-900 line-clamp-1 mb-2">{title}</h3>
        <p className="text-lg font-black text-primary mb-4">฿{price.toLocaleString()}</p>
        <div className="flex flex-col gap-2 mt-auto">
          <button className="w-full rounded-lg bg-primary py-2 text-sm font-bold text-white hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            เพิ่มลงตะกร้า
          </button>
          <Link
            href={`/product/${id}`}
            className="w-full rounded-lg border border-slate-200 py-2 text-sm font-bold text-center hover:bg-slate-50 transition-colors"
          >
            ดูรายละเอียด
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
