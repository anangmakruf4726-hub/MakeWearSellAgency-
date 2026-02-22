/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Layout, 
  MessageSquare, 
  TrendingUp, 
  Zap,
  Mail,
  Phone
} from "lucide-react";

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-[#00ffc3] selection:text-black">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-[8%] py-5 bg-black/60 backdrop-blur-md border-b border-white/5">
        <div className="font-extrabold text-xl text-[#00ffc3] tracking-tighter">
          MakeWearSellAgency
        </div>
        <nav className="hidden md:flex gap-8">
          {["Layanan", "Portofolio", "Harga", "Kontak"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-medium text-sm hover:text-[#00ffc3] transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-[10%] bg-gradient-to-br from-[#00ffc3] to-[#0066ff] text-black">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight"
        >
          Scale Your Brand <br /> With Strategy
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mt-6 text-lg md:text-xl font-medium opacity-90"
        >
          Kami membantu bisnis meningkatkan penjualan melalui Landing Page konversi tinggi, Branding Premium, dan Sistem Digital Marketing berbasis data.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="https://wa.me/628978617292?text=Halo%20MakeWearSellAgency,%20saya%20ingin%20konsultasi"
            className="mt-8 px-10 py-4 bg-black text-white rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-900 transition-all hover:scale-105 active:scale-95 shadow-2xl"
          >
            Konsultasi Gratis <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-[8%]">
        <FadeIn>
          <h2 className="text-center mb-16 text-3xl md:text-4xl font-bold text-[#00ffc3]">Kenapa Pilih Kami?</h2>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 text-center">
            {[
              { label: "Project Selesai", value: "150+" },
              { label: "Kepuasan Klien", value: "98%" },
              { label: "Tahun Pengalaman", value: "5+" },
            ].map((stat, i) => (
              <div key={i} className="group">
                <h1 className="text-5xl md:text-6xl font-extrabold text-[#00ffc3] group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </h1>
                <p className="mt-2 text-zinc-400 font-medium uppercase tracking-widest text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-24 px-[8%] bg-white/5">
        <FadeIn>
          <h2 className="text-center mb-16 text-3xl md:text-4xl font-bold text-[#00ffc3]">Layanan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Landing Page High Conversion",
                desc: "Desain modern + copywriting persuasif untuk meningkatkan sales & lead.",
                icon: <Layout className="text-[#00ffc3]" />,
              },
              {
                title: "Company Profile Website",
                desc: "Website profesional yang meningkatkan kredibilitas bisnis Anda.",
                icon: <Zap className="text-[#00ffc3]" />,
              },
              {
                title: "Branding & Visual Identity",
                desc: "Logo, guideline, dan sistem visual premium.",
                icon: <Layers className="text-[#00ffc3]" />,
              },
              {
                title: "Social Media Growth",
                desc: "Strategi konten & manajemen Instagram, TikTok.",
                icon: <TrendingUp className="text-[#00ffc3]" />,
              },
            ].map((service, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5 hover:-translate-y-2 transition-all duration-300 group">
                <div className="mb-4 p-3 bg-[#00ffc3]/10 rounded-lg w-fit group-hover:bg-[#00ffc3]/20 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Portfolio Section */}
      <section id="portofolio" className="py-24 px-[8%]">
        <FadeIn>
          <h2 className="text-center mb-16 text-3xl md:text-4xl font-bold text-[#00ffc3]">Selected Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Fashion Brand Jakarta",
                desc: "Meningkatkan ROAS 3.2x melalui funnel landing page.",
                tag: "E-Commerce",
              },
              {
                title: "Startup SaaS Indonesia",
                desc: "Lead naik 250% dalam 60 hari.",
                tag: "Tech",
              },
              {
                title: "UMKM Kuliner Surabaya",
                desc: "Engagement naik 4x setelah rebranding.",
                tag: "F&B",
              },
            ].map((work, i) => (
              <div key={i} className="relative overflow-hidden rounded-2xl bg-zinc-900 group aspect-[4/5] flex flex-col justify-end p-8 border border-white/5">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#00ffc3]/20 text-[#00ffc3] text-[10px] font-bold uppercase tracking-wider mb-3">
                    {work.tag}
                  </span>
                  <h3 className="text-2xl font-bold mb-2">{work.title}</h3>
                  <p className="text-zinc-400 text-sm">{work.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-[8%] bg-white/5">
        <FadeIn>
          <h2 className="text-center mb-16 text-3xl md:text-4xl font-bold text-[#00ffc3]">Testimoni Klien</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                quote: "MakeWearSellAgency membantu meningkatkan conversion rate kami secara signifikan.",
                author: "PT Digital Kreatif Nusantara",
              },
              {
                quote: "Tim profesional dan hasil kerja sangat premium.",
                author: "CV Global Fashion Indonesia",
              },
            ].map((t, i) => (
              <div key={i} className="p-8 rounded-2xl bg-zinc-900/50 border border-white/5 flex gap-6 items-start">
                <div className="p-3 bg-[#00ffc3]/10 rounded-full">
                  <MessageSquare className="text-[#00ffc3] w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg italic text-zinc-300 mb-4">"{t.quote}"</p>
                  <strong className="text-[#00ffc3] font-bold">— {t.author}</strong>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Pricing Section */}
      <section id="harga" className="py-24 px-[8%]">
        <FadeIn>
          <h2 className="text-center mb-16 text-3xl md:text-4xl font-bold text-[#00ffc3]">Paket Harga</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "Rp1.500.000",
                features: ["Landing Page Basic", "1 Revisi", "Mobile Responsive", "Standard SEO"],
              },
              {
                name: "Business",
                price: "Rp3.500.000",
                features: ["Landing Page + Copywriting", "3 Revisi", "Premium Design", "Speed Optimization", "Analytics Integration"],
                popular: true,
              },
              {
                name: "Premium",
                price: "Custom",
                features: ["Full Branding + Website", "Unlimited Revisions", "Support 30 Hari", "Custom Funnel Strategy"],
              },
            ].map((plan, i) => (
              <div 
                key={i} 
                className={`p-10 rounded-3xl flex flex-col items-center text-center border transition-all duration-300 ${
                  plan.popular 
                    ? "bg-[#00ffc3] text-black border-[#00ffc3] scale-105 shadow-[0_0_50px_rgba(0,255,195,0.2)]" 
                    : "bg-white/5 border-white/10 hover:border-[#00ffc3]/50"
                }`}
              >
                {plan.popular && (
                  <span className="bg-black text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-6">
                    Paling Populer
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-extrabold mb-8">{plan.price}</div>
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm opacity-80">
                      <CheckCircle2 className="w-4 h-4 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.popular ? "bg-black text-white hover:bg-zinc-900" : "bg-[#00ffc3] text-black hover:opacity-90"
                }`}>
                  Pilih Paket
                </button>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-24 px-[8%] bg-[#00ffc3] text-black rounded-t-[40px] md:rounded-t-[80px]">
        <FadeIn>
          <h2 className="text-center mb-16 text-4xl md:text-5xl font-extrabold">Siap Melejitkan Brand Anda?</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
            <a href="mailto:makewearsellagency@gmail.com" className="flex items-center gap-4 group">
              <div className="p-4 bg-black text-white rounded-2xl group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Email Kami</p>
                <p className="text-lg font-bold">makewearsellagency@gmail.com</p>
              </div>
            </a>
            <a href="https://wa.me/628978617292" className="flex items-center gap-4 group">
              <div className="p-4 bg-black text-white rounded-2xl group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">WhatsApp</p>
                <p className="text-lg font-bold">08978617292</p>
              </div>
            </a>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 px-[8%] text-center border-t border-white/5">
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} MakeWearSellAgency — Digital Growth Partner
        </p>
      </footer>
    </div>
  );
}
