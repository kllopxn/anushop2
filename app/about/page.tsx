"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Lightbulb, Shield, Heart } from "lucide-react";

const TEAM = [
  {
    name: "ดร. สมชาย มั่นใจ",
    role: "Chief Executive Officer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyK3Vz1rLVVG5aNN2ReQSPXiJQiakk5w3Y47wAgLTV3sIqeRmxrmHu82ngB0ArDbmitRIcD4Z9GaVdyVEkPz8BlbVXgHc9_Fv5U0B88qvaifykEdZKE1PK7rR_qMwuN1nbTEhOKPlgM2v7R9n-j6_jTICMyaK_ZxhyGTflGBcCLsfMq2qIUKsWxCGOhJn8LTs72oV-CCApKZ0_Lxv2oE-WkIp5p9w7Cp6i1_xXvmgnRH9fc1d3TL106aFrUzYvUjnPlhbypnZGaGE"
  },
  {
    name: "คุณณิชา พัฒนา",
    role: "Chief Technology Officer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4hVuxqIfecDoQxww-iHfw8h0XseMf5P-hw8QsOle7iInsTpEUgRgPNqf5DYN-sJohuBp3P57KYXCL5jVox0dR2v8phCYVqz_-U6-xcDoyLpC04eq_0h2BZj-5LgVbYf0ZcSxGEm-ny_IxELhlgIHrwsC9BwcziScB4QJd0cW_cB_nYYvZY8advzxu3NkKVZKW5F2_Luq7NrlpI79K9sJ_ceYmv8lwQhp9UUcIQ_q3jx9TwsENuMe6M5aAVcFhwZ_XqGsic-ryYNI"
  },
  {
    name: "คุณธนา มั่งคั่ง",
    role: "Chief Financial Officer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFKPRvOtC_U5GnK48g7Hq_FxsGB9vBZsGP0RddqRIv2EfwOaA0FhZTDmfFEQBS2fAqVTyeB3K7lyEBHghS6lAGCCn6Jf1GeoTJvgOY8kXMJwP8tUYADM-1bZXsNga_KdroHpOXNA9qHYlDytFlRaT9yoeEdgdTNvObQAprpEcBkZxG5e9AheOiFKELPARJ7KznQR0OXYpteO6ItQQD7HHF-BDU74Sb65T4D13lQ6b9nwOh6NW9KuYCI7EAceZR0lkm7p-10TlPaao"
  },
  {
    name: "คุณวรรณนา ใส่ใจ",
    role: "Operations Director",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuANwckP1KlK-4MF-bP3qQ76HeQlmLRkNbl42pFXqDNaGL4tv0lMpKwwTDzOdtlvYE5gwcRoJFCJhHMGxxmEs_P9q9zZakQYRI8k0kYKHw5JoYL4A_qQd6eDkjOAlH9b9uYpMGiEdHWjdZxCkMVrwdibgMqmITXBeVG13NsWGsK3lEUNksaer-xMRGLXVIUJsxbYg-5WTD4k6xjP5R6-18qkQBvW8_amcFBmLOj-ayEDtAmiSwoCTb7Q2U_b8E8lfPrM0O-TjUCvqww"
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="px-6 md:px-20 lg:px-40 py-10 flex-grow">
        <div className="flex flex-col gap-6 md:gap-12 lg:flex-row items-center">
          <div className="w-full lg:w-1/2 aspect-video relative overflow-hidden rounded-xl shadow-lg border border-slate-200">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlMOaeTgWhflpav-2z5RLG9KX3f_ToSkyXDUsuShZ4MwmRwmo4PzHrfoEyN7hcWNMldwD_ELHZ4o0d8iONItRiUAYqUIr0macW1UFb7xvAw2BBVT7RA2qr8tFDEgqwMzcWhFgqqmOW3wPFOr3LUwOLyeyutJYsPfoZ5VF5R1tNjr-3HpzMUeJwM_d225RHF-u6xTPTZkI7W6Bx6ACuKQjgmcR4x7TY426c8NeFtycupkYMQsDDc1el83ssxcW42cS_VDEvn7XGSEA"
              alt="Office"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col gap-6 lg:w-1/2">
            <div className="flex flex-col gap-3">
              <span className="text-primary font-bold tracking-wider text-sm uppercase">รู้จักกับเรา</span>
              <h1 className="text-slate-900 text-4xl md:text-5xl font-black leading-tight tracking-tight">
                เกี่ยวกับเรา
              </h1>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                BlueMart เริ่มต้นจากการเป็นทีมเล็กๆ ที่มีแรงบันดาลใจในการนำเทคโนโลยีมาเปลี่ยนโลกธุรกิจ เรามุ่งมั่นที่จะให้บริการโซลูชันที่ทันสมัยและเชื่อถือได้ เพื่อช่วยให้ธุรกิจของคุณเติบโตในยุคดิจิทัลอย่างยั่งยืน ด้วยทีมงานผู้เชี่ยวชาญและความมุ่งมั่นที่ไม่หยุดยั้ง
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold hover:shadow-lg transition-all">
                ดูบริการ
              </button>
              <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-slate-200 text-slate-900 text-base font-bold hover:bg-slate-300 transition-all">
                ติดต่อเรา
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-slate-900 text-3xl font-bold leading-tight tracking-tight mb-4">พันธกิจและค่านิยมของเรา</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-slate-900 text-xl font-bold">นวัตกรรมล้ำสมัย</h3>
                <p className="text-slate-500 text-sm leading-relaxed">เรานำเสนอและพัฒนาเทคโนโลยีใหม่ล่าสุดอย่างต่อเนื่อง เพื่อให้ลูกค้าของเรานำหน้าคู่แข่งอยู่เสมอ</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <Shield className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-slate-900 text-xl font-bold">ความซื่อสัตย์โปร่งใส</h3>
                <p className="text-slate-500 text-sm leading-relaxed">เราดำเนินงานด้วยจริยธรรมและความโปร่งใสในทุกขั้นตอน เพื่อสร้างความเชื่อมั่นให้กับพันธมิตรทุกราย</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <Heart className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-slate-900 text-xl font-bold">ลูกค้าคือหัวใจ</h3>
                <p className="text-slate-500 text-sm leading-relaxed">เรามุ่งเน้นความพึงพอใจสูงสุดและการบริการที่เป็นเลิศ เพื่อตอบโจทย์ทุกความต้องการของธุรกิจคุณ</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-slate-900 text-3xl font-bold leading-tight tracking-tight mb-4">ทีมบริหารของเรา</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center gap-4">
                <div className="w-40 h-40 rounded-full overflow-hidden bg-slate-200 border-4 border-white shadow-md relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-lg">{member.name}</h4>
                  <p className="text-primary text-sm font-semibold">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
