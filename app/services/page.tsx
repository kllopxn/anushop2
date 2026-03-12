"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Truck, ShieldCheck, Headphones, Warehouse, ArrowRight, Briefcase } from "lucide-react";

const SERVICES = [
  {
    title: "จัดส่งรวดเร็ว (Fast Delivery)",
    desc: "บริการจัดส่งสินค้าถึงที่ภายใน 24 ชั่วโมง ครอบคลุมพื้นที่ทั่วประเทศ มั่นใจได้ในความรวดเร็วและปลอดภัย",
    icon: Truck,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZGP0NJLHbZbRSglnjakrHO8CXT0zGnWLuQfev-Uw00PtGqPVUCF9S5aQTgoHivUbyt9G9hiGoz6yB8ffxqsbRX-OPwqmrxQAVBzRQzPRltm2tsHBRIgBTt1mgPwXb0NVlHgvknWGXSztRVosogo0NmY9CFMff4gWGohZvEUyCffYMcP2pPV8S4uCS8SMS4EAydis8WZ-454S8D58x7Xi0YbWqJb-2Zmqw-8CE5MTqt5hLD8KgBtXtXET5CjzHNuxI_MVbr2D1I5g"
  },
  {
    title: "ตรวจสอบคุณภาพ (Quality Check)",
    desc: "สินค้าทุกชิ้นผ่านการตรวจสอบมาตรฐานอย่างละเอียดโดยทีม QC ผู้เชี่ยวชาญ เพื่อให้คุณได้รับสิ่งที่ดีที่สุด",
    icon: ShieldCheck,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCcZS35-N3EEWiLt4K5eGf9e9FdJdq0_X59xYYxYLZH7VGdA2AoKKOgj5QpkSreEAKx7hjn9y2rQ-UveV55gig0Y9TGr5QZClHgExd94Zb9cQdLPKnhF6alxggE8JruQdfXk2pF9AzMzdygTMiGL3cCm34sOna3lBaCx4mxvxAtk8YpFFNnNSKOO-u3kPKpNJJDqM84ndwizbixOJCXyYZWH2OpuNi_dExB08wsBFPN52RwgXPLB4otM4BlcFptOFczzi3InMD0UM"
  },
  {
    title: "สนับสนุน 24/7 (24/7 Support)",
    desc: "ทีมงาน Customer Service พร้อมช่วยเหลือและตอบคำถามของคุณในทุกช่วงเวลา ไม่เว้นวันหยุดราชการ",
    icon: Headphones,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYt7ggbS-wsmyVQFHg9qepWW9MfYX93fZGa4fsAGYYiV1jJ4CmiPpZs1OlHjyqhzMJmGtFxvKS3VGxxfRMHUiiDc4dNM5J6I56OJpcKJ95Gs6HbdNMwNu4r24gTqpGdtPO9xn9E0hQbCFu7CyPZ7QR1intaZ8dTpVuC_BguJ3zZ1m5FNJJdlC5PGTXwvjqB0VtsaGXqe8N6JmkRor6hmTmPdLIxAtDT0KpfIpz2roWmmTd42-NVr_AzS96QQ18xObc_Ag1sIKs1mg"
  },
  {
    title: "ขายส่ง (Wholesale)",
    desc: "มอบข้อเสนอราคาพิเศษสำหรับการสั่งซื้อจำนวนมาก เพื่อช่วยลดต้นทุนและเพิ่มกำไรให้กับธุรกิจของคุณ",
    icon: Warehouse,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-k6TiyBxePY3jl0bQO3Rb7XueUnMAmUvgwR3sNSvYWWsfUHNbQPZ5jsnkcaOqP2y4xPhfRPCX-HiEVR_MfHLmxbE9alItPelSQYCjubNs_7kRrCwXTwiv1ADnBcTyTK4xhi5Ez1O62IywH-i2KiCvbRyt2azzyULu4iNp4mz9agabUzbEcFnmSEqnYrZ14R2n3iPsEZb7rGRYB97KMYXXNTgjyxeNh7Fi86u0kHQv3rCHZUEQdM5Vo74yWjBugTfM2XpFgkSkxY0"
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 justify-center py-10">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          {/* Hero Section */}
          <div className="flex flex-col gap-4 mb-12">
            <div className="flex items-center gap-2 text-primary">
              <Briefcase className="w-5 h-5" />
              <span className="text-sm font-bold tracking-widest uppercase">Professional Solutions</span>
            </div>
            <h1 className="text-slate-900 text-4xl md:text-5xl font-black leading-tight tracking-tight">บริการของเรา</h1>
            <p className="text-slate-600 text-lg max-w-2xl">เลือกใช้บริการที่ตอบโจทย์ธุรกิจของคุณด้วยมาตรฐานระดับสากล พร้อมทีมงานมืออาชีพที่พร้อมดูแลคุณในทุกขั้นตอน</p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {SERVICES.map((service) => (
              <div key={service.title} className="group flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-primary transition-all duration-300">
                <div className="h-48 w-full bg-slate-100 relative overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white p-2 rounded-lg shadow-lg">
                    <service.icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-slate-900 text-lg font-bold mb-2">{service.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">{service.desc}</p>
                  <a className="inline-flex items-center text-primary text-sm font-bold gap-1 group-hover:gap-2 transition-all" href="#">
                    ดูรายละเอียด <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-primary p-8 md:p-12 text-white">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-col gap-2 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold">ต้องการบริการพิเศษสำหรับองค์กร?</h2>
                <p className="text-lg opacity-90">สนใจสั่งซื้อจำนวนมากหรือต้องการโซลูชันเฉพาะทางสำหรับธุรกิจของคุณ เราพร้อมให้คำปรึกษา</p>
              </div>
              <button className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 bg-white text-primary text-base font-bold shadow-xl hover:bg-slate-50 transition-colors whitespace-nowrap">
                <span>ติดต่อเพื่อขอใบเสนอราคา</span>
              </button>
            </div>
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-black/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
