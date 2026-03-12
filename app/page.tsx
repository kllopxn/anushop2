"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const PRODUCTS = [
  {
    id: "1",
    title: "หูฟังไร้สาย Bluetooth Noise Cancelling",
    category: "อิเล็กทรอนิกส์",
    price: 1290,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhoaK1FKv3ChJ5UFXPGAAJEq5-YX9Hy25aQbPANZEnIt8iqb0v8iS5dRA8Ijxo6QBdoOaDr-9714_p_a32UtQ-yCXDt790AU8k9bHTnfcuZVFBGWWNGsRLV9nnBWoz1g4WUA0XeR1Xs3N6Z4njO67bkNn-6VPsWwCinA97YSCEdlcgWdht6uWYJQxQE_IXi17WEGjTg4wu8c7GGxlSlsldlxmHc6kcReKKdX-KEkhTk2slyqEizrnXnFHCQGdRm7BcrjqZ2sWzN40",
    tag: "HOT"
  },
  {
    id: "2",
    title: "นาฬิกาสมาร์ทวอทช์ รุ่น Limited Edition",
    category: "อุปกรณ์เสริม",
    price: 2500,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrAt6-GOrO9LTltjGNFIvsvqGGhXdAqsmmvNZ5DVONsBIqTtTga9nO7UBWbT0BoIQcefwwLAUjL_0qlIR5M3_0gHtphHV9mz4HZ6KRY4gkUCi5URlpZ-ZkfnTNxPZrPx9gqulyni_musD7qV8CoZXxaktPJNi3HSizGdbJ3NSy_kE3HR3UoxZTVXizrBAwO2gy6Ygikw9VVuRvcCiVJCjFkxXqe9dLdzSOWCebcQZaj0Y6JXcFg0uEORo7f3cszcjMHCWwsnrrPt8"
  },
  {
    id: "3",
    title: "ลำโพงบลูทูธพลังเสียงสเตอริโอ",
    category: "อิเล็กทรอนิกส์",
    price: 890,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiBTXkswhm3sT1bBvOl5hQltcr_9vMBzrXcbAHeQ9UqBkqMoIe6hsvlYTKzPg4glEA6BZG01F0jFz_N410KdcnwB6ZoJeJ78lB-hK1MRD90xiLZ8OWOt7N12765zblLlyK8sKQGoWpgROD3-iNDtaeFUybZV-uN3Ek5WRKBu5Bc1Lqkt9Bl6uhsFknu-oJF_tBD9TRfREhvA4JFPEltkoPtvcVtodWgAY_3D-CCaiL9KG4d2_r0a3DmKHrMkRNMP30zLQpzjcWsQE",
    tag: "NEW"
  },
  {
    id: "4",
    title: "กล้องดิจิทัล Mirrorless สำหรับมืออาชีพ",
    category: "กล้อง",
    price: 15900,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBl3W6__XrrAMvXxGUuFabJ83QMTPcBMBay5vPqu6E--X2n8Y8mG0hJODWg9LDLk0bBgG16JdRWJw4QQ9TJrUCcdaYyhJZXFil6p_4cYe-svw-6ruXyoybXJCyQlOiujwnPpHAKGmWZtSfM-FgMx4N3mfd6jJAHoG-rNaA5DYJdWapPBA12ON7pfwGqOWFmg-fGef1ek8tdVxQctsV6QBtMEZ_ZXFh7XtvDnrwT9gMAVjpE5lv7pVFxvW6tuFKYHL9itI4I8UYMaQ8"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl bg-slate-900 aspect-[21/9] sm:aspect-[21/7]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent z-10"></div>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAtfSpSoeZYQO1zoW1lBykweM6FYE-y1iIKn1u_PSejps7iMA2xyoyDVpR4nFOTVz9Qg9WVkLs_FPIAlcWKdDFMj7hx8N46v88ziTqodQJkJWGgifNrJtoyLgLW4RiY_U8JSPepl0ncjnl_OsLFiydF0tXTgdKKHMnKYvVL9Jgw8MoivzT8CxeZw7AyzWfX_kx3YOLD-mmhKz7SNhRTlExs95qqjC3rJox1ghczp4NaMKWA0GRHueAdDJoV9wARcw2LCP536fddy14")`
              }}
            ></div>
            <div className="relative z-20 flex h-full flex-col justify-center px-8 sm:px-16 max-w-2xl">
              <h1 className="text-3xl font-black text-white sm:text-5xl leading-tight">
                ช้อปสนุกกับสินค้าคุณภาพที่ <span className="text-primary">BlueMart</span>
              </h1>
              <p className="mt-4 text-lg text-slate-200">
                พบกับโปรโมชั่นสุดพิเศษและสินค้าใหม่ล่าสุดทุกสัปดาห์ พร้อมจัดส่งรวดเร็วทั่วประเทศ
              </p>
              <div className="mt-8 flex gap-4">
                <button className="rounded-lg bg-primary px-8 py-3 text-base font-bold text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/30">
                  ช้อปเลย
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Category Chips */}
        <section className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 overflow-x-auto">
          <div className="flex items-center gap-3 no-scrollbar pb-2">
            <button className="whitespace-nowrap rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white">ทั้งหมด</button>
            <button className="whitespace-nowrap rounded-full bg-white border border-slate-200 px-6 py-2 text-sm font-medium hover:border-primary transition-colors">อิเล็กทรอนิกส์</button>
            <button className="whitespace-nowrap rounded-full bg-white border border-slate-200 px-6 py-2 text-sm font-medium hover:border-primary transition-colors">เสื้อผ้า</button>
            <button className="whitespace-nowrap rounded-full bg-white border border-slate-200 px-6 py-2 text-sm font-medium hover:border-primary transition-colors">ของใช้ในบ้าน</button>
            <button className="whitespace-nowrap rounded-full bg-white border border-slate-200 px-6 py-2 text-sm font-medium hover:border-primary transition-colors">อุปกรณ์กีฬา</button>
          </div>
        </section>

        {/* Featured Products */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight">สินค้าแนะนำ</h2>
            <Link href="/search" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
              ดูทั้งหมด <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
