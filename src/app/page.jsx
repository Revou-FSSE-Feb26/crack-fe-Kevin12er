"use client";
import Link from "next/link";
import Marquee from "./components/ui/Marquee";
import Card from "./components/ui/Card";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";

export default function HeroPage() {
  return (
    <main className="bg-base overflow-x-clip font-jakarta selection:bg-brand/30 selection:text-brand">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-base px-4 pt-20 pb-24 text-white md:px-8 lg:px-12 min-h-[90vh] flex items-center">
        {/* Abstract Background Glows */}
        <div className="pointer-events-none absolute left-[-10%] top-[-10%] z-0 h-[600px] w-[600px] rounded-full bg-brand/10 blur-[120px] opacity-50" />
        <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] z-0 h-[500px] w-[500px] rounded-full bg-av-blue/5 blur-[100px] opacity-30" />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="flex flex-col items-center text-center gap-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/50 px-4 py-2 text-xs font-bold text-brand backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-brand animate-pulse" />
              PLATFORM BELAJAR MATEMATIKA SMK #1
            </div>

            {/* Main Heading */}
            <div className="flex flex-col gap-6 max-w-5xl">
              <h1 className="font-jakarta text-5xl font-extrabold leading-[1.05] sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white drop-shadow-sm">
                Bikin Matematika <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-400">Jadi Lebih Asik.</span>
              </h1>
              
              <p className="mx-auto max-w-2xl font-jakarta text-lg text-secondary/80 leading-relaxed md:text-xl md:leading-loose">
                Solusi belajar interaktif untuk siswa dan sistem tracking real-time untuk guru. 
                Selesaikan tantangan, raih skor tertinggi, dan kuasai materi dengan cara yang modern.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                className="w-full sm:w-auto rounded-2xl bg-brand px-10 py-5 text-center font-jakarta font-extrabold text-base text-primary transition-all active:scale-95 hover:bg-brand-hover shadow-[0_0_40px_rgba(16,185,129,0.2)]"
                href="/login"
              >
                Mulai Belajar Sekarang
              </Link>
              <Link
                className="w-full sm:w-auto rounded-2xl border border-line bg-surface/40 px-10 py-5 text-center font-jakarta font-extrabold text-base text-primary transition-all hover:bg-surface hover:border-brand/30 active:scale-95"
                href="/register"
              >
                Daftar Akun Baru
              </Link>
            </div>

            {/* Hero Stats/Social Proof */}
            <div className="mt-10 pt-10 border-t border-line w-full grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white">100+</span>
                <span className="text-xs font-bold text-muted uppercase tracking-widest">Materi SMK</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white">1k+</span>
                <span className="text-xs font-bold text-muted uppercase tracking-widest">Siswa Aktif</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white">Real-time</span>
                <span className="text-xs font-bold text-muted uppercase tracking-widest">Tracking Guru</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white">Gamified</span>
                <span className="text-xs font-bold text-muted uppercase tracking-widest">Kuis Interaktif</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="py-10 bg-surface/20 border-y border-line">
        <Marquee />
      </div>

      {/* Features Section */}
      <section className="px-4 py-32 md:px-8 lg:px-12 bg-base relative overflow-hidden">
        {/* Subtle decorative grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-line-strong) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="flex flex-col items-center text-center mb-20">
            <span className="mb-4 inline-block font-jakarta text-sm font-black uppercase tracking-[0.3em] text-brand">
              FITUR UTAMA
            </span>
            <h2 className="font-jakarta text-4xl font-extrabold text-primary md:text-5xl lg:text-6xl max-w-3xl">
              Didesain untuk Memaksimalkan Potensi Belajar.
            </h2>
            <div className="mt-8 h-1.5 w-24 rounded-full bg-gradient-to-r from-brand to-transparent" />
          </div>
          
          <Card />
        </div>
      </section>

      {/* Simple CTA Section before footer */}
      <section className="px-4 py-24 md:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-5xl rounded-[2.5rem] bg-gradient-to-br from-brand/20 to-surface border border-brand/20 p-10 md:p-20 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Siap Untuk Jadi Jagoan Matematika?</h2>
          <p className="text-secondary text-lg mb-10 max-w-2xl mx-auto">Gabung sekarang dan rasakan pengalaman belajar yang berbeda dari biasanya.</p>
          <Link
            href="/register"
            className="inline-block rounded-2xl bg-brand px-12 py-5 font-jakarta font-black text-primary shadow-xl shadow-brand/20 hover:scale-105 transition-transform"
          >
            GABUNG SEKARANG — GRATIS
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
