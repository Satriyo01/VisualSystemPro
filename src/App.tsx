import React, { useState, useRef } from "react";

// Helper untuk menyesuaikan path gambar dengan base URL (Vite + GitHub Pages)
const getAssetPath = (path: string) => {
  const base = import.meta.env.BASE_URL || "/";
  // Hilangkan leading slash jika base sudah punya atau path punya, agar tidak double slash
  return `${base === "/" ? "" : base}${path.startsWith("/") ? path : `/${path}`}`;
};

const NAV_LINKS = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang Kami", href: "#about" },
  { label: "Kenapa Kami", href: "#why" },
  { label: "Katalog Alat", href: "#catalog" },
  { label: "Galeri Event", href: "#testimonials" },
  { label: "Klien Kami", href: "#clients" },
  { label: "Kontak", href: "#footer" },
];

const EQUIPMENT = [
  {
    id: "led-p26",
    name: "LED Videotron P2.6",
    category: "Video",
    desc: "Kualitas Indoor Premium. Visual sangat tajam dan jernih, sangat cocok untuk event indoor, rapat, dan eksibisi jarak pandang dekat.",
    images: [getAssetPath("led-p26-ind.jpeg")],
    pricing: [{ duration: "Sewa Harian per m²", price: "Hubungi Kami", desc: "Kualitas Indoor Premium, termasuk setup." }]
  },
  {
    id: "led-p29",
    name: "LED Videotron P2.9",
    category: "Video",
    desc: "Outdoor High Definition. Menawarkan kecerahan tinggi dan ketahanan untuk berbagai kondisi event outdoor.",
    images: [getAssetPath("led-p29-outdor.jpeg")],
    pricing: [{ duration: "Sewa Harian per m²", price: "Hubungi Kami", desc: "Outdoor High Definition." }]
  },
  {
    id: "led-p39-outdoor",
    name: "LED Videotron P3.9 Outdoor",
    category: "Video",
    desc: "Solusi layar tangguh untuk event panggung besar, festival, dan konser di luar ruangan yang tahan segala cuaca.",
    images: [getAssetPath("led-p39-outdor.jpeg")],
    pricing: [{ duration: "Sewa Harian per m²", price: "Hubungi Kami", desc: "Tahan panas dan hujan, visibilitas tinggi." }]
  },
  {
    id: "led-p39-indoor",
    name: "LED Videotron P3.9 Indoor",
    category: "Video",
    desc: "Visual tajam untuk kebutuhan panggung indoor, pernikahan, dan presentasi perusahaan berskala besar.",
    images: [getAssetPath("led-p39.jpeg")],
    pricing: [{ duration: "Sewa Harian per m²", price: "Hubungi Kami", desc: "Kualitas visual maksimal untuk dalam ruangan." }]
  },
  {
    id: "led-screen",
    name: "LED Screen Multi-purpose",
    category: "Video",
    desc: "Layar LED serbaguna yang bisa dikonfigurasi ukurannya sesuai dengan berbagai kebutuhan panggung.",
    images: [getAssetPath("led-screen.jpeg")],
    pricing: [{ duration: "Custom Size", price: "Hubungi Kami", desc: "Disesuaikan dengan ukuran venue Anda." }]
  },
  {
    id: "genset",
    name: "Genset Silent & Open",
    category: "Power",
    desc: "Dukungan suplai daya listrik bertenaga, stabil, dan senyap untuk memastikan seluruh kelistrikan event aman tanpa kendala.",
    images: [getAssetPath("genset.jpeg")],
    pricing: [{ duration: "Per Shift / Event", price: "Hubungi Kami", desc: "Kapasitas bervariasi, termasuk operator & BBM." }]
  },
];

const REASONS = [
  { icon: "🎯", title: "Pengalaman 10+ Tahun", desc: "Lebih dari satu dekade melayani berbagai event nasional dari konser, pameran, hingga pernikahan VIP." },
  { icon: "⚡", title: "Peralatan Standar International", desc: "Semua alat adalah brand internasional tier-1: d&b Audiotechnik, Robe, ROE Visual, dan lainnya." },
  { icon: "🛠️", title: "Teknisi Berpengalaman", desc: "Tim teknisi bersertifikat siap mendampingi setup, operasional, hingga teardown di lokasi Anda." },
  { icon: "📦", title: "Paket Fleksibel", desc: "Sewa per item atau ambil paket bundling event — kami menyesuaikan dengan kebutuhan dan anggaran." },
  { icon: "🚚", title: "Layanan Antar Jemput", desc: "Pengiriman dan pengambilan alat ke seluruh Jabodetabek tanpa biaya tambahan untuk area tertentu." },
  { icon: "📞", title: "Support 24/7", desc: "Tim kami siap dihubungi kapan saja — sebelum, selama, dan sesudah event untuk ketenangan Anda." },
];

const EVENT_TESTIMONIALS = [
  { title: "Pementasan Seni Indoor", location: "Event Indoor", image: getAssetPath("instalasiacara.jpeg"), desc: "Instalasi perangkat visual elegan untuk pementasan seni indoor." },
  { title: "Gathering Indoor", location: "Corporate Event", image: getAssetPath("instalasi.jpeg"), desc: "Setup LED Screen untuk acara gathering eksklusif di dalam ruangan." },
  { title: "Konser Soekarno Fest", location: "Stadion Patriot Bekasi", image: getAssetPath("testi-p39-konser.jpeg"), desc: "Support LED Screen P3.9 Outdoor untuk panggung utama berskala stadion." },
  { title: "Acara Outdoor Panggung 3x10 (30SQM)", location: "Event Outdoor", image: getAssetPath("p39out-testi.jpeg"), desc: "Support instalasi LED Screen P3.9 Outdoor yang tahan terhadap kondisi cuaca." },
  { title: "Pertamina Training and Consulting", location: "Acara Rapat", image: getAssetPath("p26-testi.jpeg"), desc: "Instalasi LED Videotron P2.6 Size 4x2 meter untuk visual rapat yang tajam dan jelas." },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<typeof EQUIPMENT[0] | null>(null);
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const amount = 340;
    sliderRef.current.scrollBy({ left: dir === "right" ? amount : -amount, behavior: "smooth" });
  };

  const handleOpenDetail = (eq: typeof EQUIPMENT[0]) => {
    setSelectedEquipment(eq);
    setActiveImgIndex(0);
  };

  return (
    <div 
      className="min-h-screen selection:bg-blue-200 selection:text-blue-900" 
      style={{ 
        '--color-brand': '#2B4CDB', 
        '--color-brand-dark': '#1A36A8', 
        '--color-brand-navy': '#0B0B2A', 
        '--color-brand-silver': '#8D8E93', 
        '--color-surface': '#FFFFFF', 
        '--color-surface-2': '#F8FAFC', 
        '--color-surface-3': '#F1F5F9', 
        '--color-surface-4': '#E2E8F0', 
        '--color-text': '#0F172A', 
        '--color-text-muted': '#64748B', 
        '--color-border': '#E2E8F0', 
        '--font-display': 'Inter, system-ui, sans-serif',
        '--font-body': 'Inter, system-ui, sans-serif',
        background: "var(--color-surface)", 
        color: "var(--color-text)", 
        fontFamily: "var(--font-body)" 
      } as React.CSSProperties}
    >
      {/* ─── SIDEBAR MENU OVERLAY ─── */}
      <div
        className="fixed inset-0 z-40 transition-all duration-300"
        style={{
          pointerEvents: menuOpen ? "all" : "none",
          background: menuOpen ? "rgba(11, 11, 42, 0.5)" : "rgba(0,0,0,0)",
          backdropFilter: menuOpen ? "blur(8px)" : "none",
        }}
        onClick={() => setMenuOpen(false)}
      />
      <aside
        className="fixed top-0 left-0 h-full z-50 flex flex-col transition-transform duration-500 ease-in-out shadow-2xl"
        style={{
          width: 300,
          background: "linear-gradient(to bottom, #ffffff, #f8fafc)",
          borderRight: "1px solid var(--color-border)",
          transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
        }}
      >
        <div className="flex items-center justify-between px-6 py-6" style={{ borderBottom: "1px solid var(--color-border)" }}>
          <div className="flex items-center gap-3">
            <img src={getAssetPath("image.png")} alt="Logo Sidebar" className="h-8 w-auto object-contain" />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14, color: "var(--color-brand-navy)", lineHeight: 1.2 }}>
              VISUAL SYSTEM <span style={{ color: "var(--color-brand)" }}>PRO</span>
            </span>
          </div>
          <button onClick={() => setMenuOpen(false)} className="text-2xl text-gray-400 hover:text-gray-800 transition-colors">✕</button>
        </div>
        <nav className="flex flex-col gap-2 p-5 flex-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3.5 transition-all duration-300 hover:scale-[1.02] active:scale-95"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 15,
                color: "var(--color-text)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "linear-gradient(90deg, #eff6ff, #ffffff)";
                (e.currentTarget as HTMLElement).style.color = "var(--color-brand)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "var(--color-text)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="p-6 bg-slate-50" style={{ borderTop: "1px solid var(--color-border)" }}>
          <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>© {new Date().getFullYear()} Visual System Pro</p>
        </div>
      </aside>

      {/* ─── HEADER ─── */}
      <header
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 transition-all duration-300"
        style={{
          height: 76,
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
          boxShadow: "0 4px 20px -2px rgba(0, 0, 0, 0.05)",
        }}
      >
        <button
          onClick={() => setMenuOpen(true)}
          className="flex flex-col gap-[5px] justify-center items-start w-10 h-10 cursor-pointer rounded-full hover:bg-gray-100 p-2 transition-colors"
          aria-label="Buka menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block rounded-full transition-all duration-300"
              style={{
                height: 2.5,
                background: "var(--color-brand-navy)",
                width: i === 1 ? 16 : 24,
              }}
            />
          ))}
        </button>

        <div className="flex items-center gap-3" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
           <img src={getAssetPath("image.png")} alt="Visual System Pro" className="h-10 w-auto object-contain drop-shadow-sm" />
           <span className="hidden sm:inline-block" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 17, color: "var(--color-brand-navy)", letterSpacing: 0.5 }}>
             VISUAL SYSTEM <span style={{ color: "var(--color-brand)" }}>PRO</span>
           </span>
        </div>

        <a
          href="#footer"
          className="hidden sm:block rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
          style={{
            fontFamily: "var(--font-display)",
            background: "linear-gradient(135deg, var(--color-brand), #4F46E5)",
            color: "#fff",
            textDecoration: "none",
            letterSpacing: 0.5,
          }}
        >
          HUBUNGI KAMI
        </a>
      </header>

      {/* ─── HERO ─── */}
      <section
        id="hero"
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: "100vh", paddingTop: 76 }}
      >
        <img
          src={getAssetPath("logo.jpeg")}
          alt="Event stage with sound and lighting"
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(11,11,42,0.7) 0%, rgba(11,11,42,0.9) 100%)" }}
        />
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-[-5vh]">
          <p
            className="inline-block mb-6 px-4 py-1.5 rounded-full text-xs tracking-widest border border-white/20 shadow-lg backdrop-blur-sm"
            style={{ background: "rgba(43, 76, 219, 0.4)", color: "#fff", fontFamily: "var(--font-display)", fontWeight: 700 }}
          >
            PREMIUM EVENT EQUIPMENT RENTAL
          </p>
          <h1
            className="mb-8 text-white drop-shadow-2xl"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 7vw, 6rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.02em"
            }}
          >
            WUJUDKAN EVENT <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              SPEKTAKULER
            </span> BERSAMA KAMI
          </h1>
          <p
            className="mb-12 mx-auto max-w-2xl font-medium"
            style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)", color: "#E2E8F0", lineHeight: 1.8 }}
          >
            Penyedia sewa LED Screen, Videotron, dan Genset profesional berspesifikasi tinggi untuk memastikan setiap detik event Anda berjalan sempurna.
          </p>
          <div className="flex flex-wrap gap-5 justify-center">
            <a
              href="#catalog"
              className="rounded-full px-8 py-4 font-bold transition-all duration-300 shadow-[0_10px_40px_-10px_rgba(43,76,219,0.8)] hover:shadow-[0_10px_40px_-5px_rgba(43,76,219,1)] hover:-translate-y-1"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: 1,
                fontSize: 14,
                background: "linear-gradient(135deg, var(--color-brand), #4F46E5)",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              LIHAT KATALOG ALAT
            </a>
            <a
              href="#about"
              className="rounded-full px-8 py-4 font-bold transition-all duration-300 hover:-translate-y-1"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: 1,
                fontSize: 14,
                border: "1px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(8px)",
                color: "#fff",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#fff";
                (e.currentTarget as HTMLElement).style.color = "var(--color-brand-navy)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
            >
              TENTANG KAMI
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="absolute bottom-0 left-0 right-0 z-10 grid grid-cols-3 divide-x divide-white/10"
          style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.5)" }}
        >
          {[["200+", "Event Sukses"], ["10+", "Tahun Pengalaman"], ["50+", "Unit Peralatan"]].map(([val, lbl]) => (
            <div key={lbl} className="py-8 flex flex-col items-center hover:bg-white/50 transition-colors">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.2rem)", fontWeight: 900 }}>{val}</span>
              <span style={{ fontSize: 13, color: "var(--color-brand-navy)", fontWeight: 700, letterSpacing: 0.5, marginTop: 4 }}>{lbl}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="py-32 px-6 bg-gradient-to-br from-white via-slate-50 to-blue-50/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>
        
        <div className="max-w-7xl mx-auto grid gap-16 lg:grid-cols-2 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-blue-600"></span>
              <p className="text-sm tracking-[0.2em] uppercase font-bold text-blue-600 font-display">Tentang Visual System Pro</p>
            </div>
            <h2
              className="mb-8 drop-shadow-sm"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 900, lineHeight: 1.15, color: "var(--color-brand-navy)" }}
            >
              SOLUSI TEKNIS EVENT <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">TERPERCAYA</span>
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Visual System Pro adalah perusahaan penyedia jasa sewa perlengkapan audio visual dan panggung profesional yang berbasis di Jakarta. Sejak 2014, kami telah menjadi mitra teknis terpercaya untuk ratusan event — mulai dari konser skala nasional, pameran korporat, gala dinner, hingga pernikahan mewah.
              </p>
              <p className="p-6 bg-white/60 backdrop-blur-md rounded-2xl border border-white shadow-sm font-medium text-slate-700">
                Komitmen kami sederhana: <strong className="text-blue-700">setiap event yang kami tangani harus berjalan sempurna secara teknis.</strong> Dengan armada peralatan kelas dunia dan tim teknisi berpengalaman, kami hadir dari tahap perencanaan hingga eksekusi akhir.
              </p>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-3xl transform rotate-3 scale-[1.02] opacity-20 group-hover:rotate-6 transition-transform duration-500"></div>
            <img
              src={getAssetPath("visualsystem.jpeg")}
              alt="Tim Visual System Pro di lapangan event"
              className="relative rounded-3xl w-full object-cover shadow-2xl border-[6px] border-white z-10 transition-transform duration-500 group-hover:-translate-y-2"
              style={{ height: 500 }}
            />
          </div>
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section id="why" className="py-32 px-6 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="mb-4 text-sm tracking-[0.2em] uppercase font-bold text-blue-600 font-display">
              Kenapa Memilih Kami
            </p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 3.2rem)", fontWeight: 900, color: "var(--color-brand-navy)" }}>
              KEUNGGULAN YANG <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">MEMBEDAKAN KAMI</span>
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r, i) => (
              <div
                key={r.title}
                className="rounded-3xl p-8 transition-all duration-500 bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(43,76,219,0.15)] hover:-translate-y-2 border border-slate-100"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-3xl mb-6 shadow-inner border border-blue-100/50">
                  {r.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>
                  {r.title}
                </h3>
                <p className="text-slate-500 leading-relaxed font-medium">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CATALOG / EQUIPMENT ─── */}
      <section id="catalog" className="py-32 bg-white relative">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="max-w-[90rem] mx-auto px-6 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="mb-4 text-sm tracking-[0.2em] uppercase font-bold text-blue-600 font-display">
                Katalog Alat 2026
              </p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 900, color: "var(--color-brand-navy)", lineHeight: 1.1 }}>
                PERALATAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">PROFESIONAL</span>
              </h2>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => scrollSlider("left")}
                className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 bg-white hover:bg-blue-600 hover:text-white text-blue-600 shadow-[0_4px_15px_-3px_rgba(0,0,0,0.1)] border border-blue-100"
                aria-label="Geser kiri"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <button
                onClick={() => scrollSlider("right")}
                className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 bg-white hover:bg-blue-600 hover:text-white text-blue-600 shadow-[0_4px_15px_-3px_rgba(0,0,0,0.1)] border border-blue-100"
                aria-label="Geser kanan"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-8 overflow-x-auto pb-12 pt-4"
          style={{ paddingLeft: "max(1.5rem, calc((100vw - 90rem) / 2))", paddingRight: "1.5rem", scrollbarWidth: "none", scrollSnapType: "x mandatory" }}
        >
          {EQUIPMENT.map((eq) => (
            <div
              key={eq.name}
              className="flex-none rounded-[2rem] overflow-hidden group transition-all duration-500 bg-white shadow-[0_8px_30px_-5px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_50px_-10px_rgba(43,76,219,0.2)] flex flex-col justify-between border border-gray-100"
              style={{ width: 340, scrollSnapAlign: "start" }}
            >
              <div>
                <div className="relative overflow-hidden" style={{ height: 240, background: "var(--color-surface-3)" }}>
                  <img
                    src={eq.images[0]}
                    alt={eq.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                  <span
                    className="absolute top-5 left-5 px-4 py-1.5 rounded-full text-xs shadow-lg backdrop-blur-md"
                    style={{ background: "rgba(255,255,255,0.9)", color: "var(--color-brand-navy)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: 0.5 }}
                  >
                    {eq.category}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="mb-3 text-2xl font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>
                    {eq.name}
                  </h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{eq.desc}</p>
                </div>
              </div>
              <div className="p-7 pt-0">
                <button
                  onClick={() => handleOpenDetail(eq)}
                  className="w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-300"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: "var(--color-surface-3)",
                    color: "var(--color-brand-navy)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--color-brand)";
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 25px -5px rgba(43,76,219,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--color-surface-3)";
                    (e.currentTarget as HTMLElement).style.color = "var(--color-brand-navy)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  CEK INFO & HARGA
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ─── PANDUAN INFORMASI INSTALASI LED (DI LUAR SLIDER) ─── */}
        <div className="max-w-7xl mx-auto px-6 mt-20">
          <div className="bg-gradient-to-br from-slate-900 via-[#0B0B2A] to-blue-950 rounded-[3rem] p-8 md:p-14 shadow-2xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="grid lg:grid-cols-2 gap-10 items-center relative z-10">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 bg-blue-500/30 text-blue-300 border border-blue-400/30">
                  Panduan Teknis
                </span>
                <h3 className="text-3xl md:text-4xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
                  Panduan Informasi Instalasi LED
                </h3>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  Referensi lengkap mengenai spesifikasi ukuran, pixel pitch, serta klasifikasi penggunaan indoor & outdoor untuk kebutuhan event Anda.
                </p>
                <a
                  href="https://wa.me/6285591157053"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-4 rounded-2xl font-bold text-sm text-white transition-all shadow-lg bg-blue-600 hover:bg-blue-500 hover:-translate-y-0.5"
                >
                  Konsultasikan Kebutuhan LED Anda
                </a>
              </div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 bg-slate-900 group">
                <img 
                  src={getAssetPath("instalation.jpeg")} 
                  alt="Panduan Informasi Instalasi LED" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── VIDEO PROMO ─── */}
      <section className="py-32 px-6 bg-gradient-to-b from-slate-50 to-blue-50/50 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <p className="mb-4 text-sm tracking-[0.2em] uppercase font-bold text-blue-600 font-display">
            Profil Perusahaan
          </p>
          <h2 className="mb-6" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 900, color: "var(--color-brand-navy)", lineHeight: 1.1 }}>
            DOKUMENTASI VISUAL & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">LAYANAN KAMI</span>
          </h2>
          <p className="max-w-2xl mx-auto mb-14 text-slate-600 text-lg leading-relaxed">
            Saksikan dedikasi, kualitas instalasi, dan profesionalitas tim Visual System Pro dalam menghadirkan pengalaman visual terbaik di berbagai skala event.
          </p>
          <div className="relative rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-10px_rgba(0,0,0,0.3)] bg-gray-900 aspect-video max-w-4xl mx-auto border-4 border-white/50">
            <video controls className="w-full h-full object-cover">
              <source src={getAssetPath("Video-compro.mp4")} type="video/mp4" />
              Browser Anda tidak mendukung tag video.
            </video>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS / GALERI DOKUMENTASI EVENT ─── */}
      <section id="testimonials" className="py-32 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="mb-4 text-sm tracking-[0.2em] uppercase font-bold text-blue-600 font-display">
              Dokumentasi Event
            </p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 900, color: "var(--color-brand-navy)", lineHeight: 1.1 }}>
              GALERI INSTALASI <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">DI LAPANGAN</span>
            </h2>
            <p className="mt-6 mx-auto max-w-2xl text-slate-600 text-lg leading-relaxed font-medium">
              Bukti nyata dari komitmen kami. Berikut adalah tangkapan layar langsung dari berbagai instalasi perangkat visual kami di venue klien.
            </p>
          </div>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6 justify-center">
            {EVENT_TESTIMONIALS.map((item, idx) => {
              const isCenteredLastRow = idx >= 3;
              return (
                <div 
                  key={idx}
                  className={`rounded-3xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] bg-white flex flex-col group transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(43,76,219,0.3)] hover:-translate-y-2 border border-slate-100 ${
                    isCenteredLastRow ? "lg:col-span-3 md:col-span-1" : "lg:col-span-2 md:col-span-1"
                  }`}
                >
                  <div className="relative h-64 overflow-hidden bg-gray-900">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                    <span className="absolute bottom-4 left-5 text-xs font-bold px-3 py-1.5 rounded-full bg-blue-600/90 backdrop-blur-sm text-white border border-white/20">
                      {item.location}
                    </span>
                  </div>
                  <div className="p-7 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-bold text-xl text-slate-800 mb-3" style={{ fontFamily: "var(--font-display)" }}>
                        {item.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Company Portfolio Image Section */}
          <div className="mt-32 text-center bg-slate-50 rounded-[3rem] p-10 md:p-16 border border-slate-100 shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 
              className="mb-4 relative z-10" 
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--color-brand-navy)" }}
            >
              PORTFOLIO & <span className="text-blue-600">TESTIMONI KLIEN</span>
            </h3>
            <p className="max-w-3xl mx-auto mb-12 text-slate-600 leading-relaxed text-lg font-medium relative z-10">
              Kepuasan Anda adalah prioritas utama. Lihat rangkuman dari berbagai testimoni klien mengenai kualitas instalasi LED Screen dan pelayanan teknis tim Visual System Pro.
            </p>
            <div className="relative z-10 inline-block">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-[2.5rem] blur-lg opacity-50"></div>
              <img 
                src={getAssetPath("Testimoni.jpeg")} 
                alt="Company Portfolio Testimoni" 
                className="relative mx-auto rounded-2xl shadow-xl w-full max-w-4xl object-contain border-4 border-white bg-white" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CLIENTS ─── */}
      <section id="clients" className="py-32 px-6 bg-gradient-to-b from-white to-blue-50/30">
        <div className="max-w-7xl mx-auto text-center">
          <p className="mb-4 text-sm tracking-[0.2em] uppercase font-bold text-blue-600 font-display">
            Klien & Mitra
          </p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 900, color: "var(--color-brand-navy)" }}>
            DIPERCAYA OLEH <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">BERBAGAI PIHAK</span>
          </h2>
          <p className="mt-6 mx-auto max-w-2xl text-slate-600 text-lg leading-relaxed font-medium">
              Kami bangga telah bekerja sama dengan berbagai institusi pemerintah, perusahaan swasta, dan event organizer ternama di seluruh Indonesia.
          </p>
          <div className="mt-16 inline-block relative">
            <div className="absolute inset-0 bg-blue-100 blur-2xl opacity-40 rounded-full"></div>
            <img 
              src={getAssetPath("clients.jpeg")} 
              alt="Klien Kami" 
              className="relative mx-auto w-full max-w-4xl rounded-[2rem] shadow-xl object-contain bg-white/60 backdrop-blur-sm p-4 border border-white/60" 
            />
          </div>
        </div>
      </section>

      {/* ─── FOOTER / CONTACT ─── */}
      <footer id="footer" className="relative border-t border-slate-200" style={{ background: "var(--color-brand-navy)" }}>
        <div className="grid lg:grid-cols-2" style={{ minHeight: 500 }}>
          
          {/* MAPS SECTION */}
          <div className="relative bg-slate-800" style={{ minHeight: 350 }}>
            <iframe
              title="Lokasi Visual System Pro"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.717142445199!2d106.8732!3d-6.3421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ed03b307452d%3A0x51b8f047547ff57f!2sJl.%20Rawa%20Bola%20Raya%20No.41%2C%20RT.4%2FRW.7%2C%20Klp.%20Dua%20Wetan%2C%20Kec.%20Ciracas%2C%20Kota%20Jakarta%20Timur!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              className="absolute inset-0 grayscale-[20%] contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* CONTACT INFO SECTION */}
          <div className="p-10 lg:p-16 flex flex-col justify-center relative overflow-hidden bg-gradient-to-br from-[#0B0B2A] to-[#11113a]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <p className="mb-3 text-sm tracking-[0.2em] uppercase font-bold text-blue-400 font-display relative z-10">
              Hubungi Kami
            </p>
            <h2
              className="mb-10 text-white relative z-10"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 3vw, 2.8rem)", fontWeight: 900 }}
            >
              SIAP MELAYANI <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">EVENT ANDA</span>
            </h2>
            
            <address className="not-italic flex flex-col gap-6 relative z-10 mb-12">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-blue-900/50 flex items-center justify-center text-xl border border-blue-700/50 flex-shrink-0">📍</div>
                <div>
                  <p className="text-xs text-blue-300 mb-1.5 font-bold tracking-widest font-display uppercase">Alamat Kantor</p>
                  <p className="text-slate-300 leading-relaxed text-base">
                    Jl. Rw. Bola Raya No.41, RT.4/RW.7, Klp. Dua Wetan, Kec. Ciracas, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13730
                  </p>
                </div>
              </div>
            </address>

            <div className="flex flex-wrap gap-6 sm:gap-10 relative z-10">
              <a href="https://instagram.com/visualsystem.pro" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg group-hover:-translate-y-1" style={{ background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </div>
                <span className="mt-3 text-sm text-slate-300 font-bold tracking-wide group-hover:text-pink-400 transition">Instagram</span>
              </a>

              <a href="https://wa.me/6285591157053" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg group-hover:-translate-y-1 bg-[#25D366]">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <span className="mt-3 text-sm text-slate-300 font-bold tracking-wide group-hover:text-green-400 transition">WhatsApp</span>
              </a>

              <a href="mailto:2vsystem3@gmail.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg group-hover:-translate-y-1 bg-[#EA4335]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <span className="mt-3 text-sm text-slate-300 font-bold tracking-wide group-hover:text-red-400 transition">Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-8 py-6 bg-[#060618] border-t border-white/5">
          <div className="flex items-center gap-4">
              <img src={getAssetPath("image.png")} alt="Logo" className="h-6 w-auto opacity-60" />
              <span className="text-sm text-slate-500 font-medium">
                © {new Date().getFullYear()} <span className="text-slate-300 font-bold">Visual System Pro</span>. All rights reserved.
              </span>
          </div>
          <span className="text-sm text-slate-500 font-medium">
            Premium Audio Visual & Stage Equipment
          </span>
        </div>
      </footer>

      {/* ─── MODAL HARGA ALAT ─── */}
      {selectedEquipment && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300"
          style={{ background: "rgba(11, 11, 42, 0.6)", backdropFilter: "blur(12px)" }}
        >
          <div 
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col border border-slate-100"
          >
            <button 
              onClick={() => setSelectedEquipment(null)}
              className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition-colors"
            >
              ✕
            </button>
            <div className="p-8 pb-0">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 bg-blue-100 text-blue-700">
                {selectedEquipment.category}
              </span>
              <h2 className="text-3xl font-black text-slate-800 mb-2" style={{ fontFamily: "var(--font-display)" }}>
                {selectedEquipment.name}
              </h2>
              <p className="text-slate-500 font-medium mb-6">{selectedEquipment.desc}</p>
              
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 h-64 sm:h-80 shadow-inner flex items-center justify-center">
                <img src={selectedEquipment.images[activeImgIndex]} alt={selectedEquipment.name} className="w-full h-full object-cover"/>
              </div>
            </div>

            <div className="p-8">
              <h3 className="font-bold text-lg mb-4 text-slate-800" style={{ fontFamily: "var(--font-display)" }}>Informasi Sewa</h3>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">Durasi / Paket</th>
                      <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">Estimasi</th>
                      <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {selectedEquipment.pricing.map((p, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/50 transition-colors">
                        <td className="p-4 font-semibold text-slate-700">{p.duration}</td>
                        <td className="p-4 font-bold text-blue-600">{p.price}</td>
                        <td className="p-4 text-slate-500 font-medium">{p.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 flex flex-wrap justify-end gap-3">
                <button onClick={() => setSelectedEquipment(null)} className="px-6 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                  Tutup
                </button>
                <a href="https://wa.me/6285591157053" target="_blank" rel="noopener noreferrer" className="px-8 py-3 rounded-xl text-sm font-bold text-white transition-all shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:-translate-y-0.5" style={{ background: "#25D366" }}>
                  Hubungi via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}