import { useState, useRef } from "react";
// Mengimpor logo dari folder imports sesuai struktur proyek Anda
import logoImg from "./imports/image.png";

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
    id: "line-array",
    name: "Line Array Speaker",
    category: "Sound System",
    desc: "Speaker line array profesional daya tinggi untuk event skala besar. Coverage merata hingga 300+ meter.",
    images: [
      "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=600&h=400&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop&auto=format"
    ],
    pricing: [
      { duration: "Paket 1 Hari (8 Jam)", price: "Rp 3.500.000", desc: "Termasuk setup, teknisi standby, dan kabel standar." },
      { duration: "Paket 2 Hari (Full Event)", price: "Rp 6.000.000", desc: "Cocok untuk festival atau pameran akhir pekan." },
      { duration: "Paket Mingguan", price: "Rp 17.500.000", desc: "Solusi hemat untuk event jangka panjang / ekshibisi." }
    ]
  },
  {
    id: "led-videotron-p3",
    name: "LED Videotron P3",
    category: "Video",
    desc: "Videotron LED modul P3 indoor/outdoor dengan kecerahan 6000 nit. Tampilan tajam di segala kondisi cahaya.",
    images: [
      "https://images.unsplash.com/photo-1604355714851-c1d5990e1696?w=600&h=400&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1614508568879-876f2cde2237?w=600&h=400&fit=crop&auto=format"
    ],
    pricing: [
      { duration: "Sewa per Meter Persegi (1 Hari)", price: "Rp 500.000 / m²", desc: "Minimum order berlaku, termasuk video processor & rigging." },
      { duration: "Paket Backdrop Panggung (3x4m)", price: "Rp 6.500.000", desc: "Sudah termasuk operator profesional selama acara." }
    ]
  },
  {
    id: "moving-head-beam",
    name: "Moving Head Beam",
    category: "Lighting",
    desc: "Moving head beam 230W dengan efek prisma, gobo, dan DMX control untuk atmosfer panggung dramatis.",
    images: [
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1670028514318-0ac718c0590d?w=600&h=400&fit=crop&auto=format"
    ],
    pricing: [
      { duration: "Unit Satuan (1 Hari)", price: "Rp 400.000 / unit", desc: "Minimal penyewaan 4 unit." },
      { duration: "Paket Lighting Konser (8 Unit + Controller)", price: "Rp 3.000.000", desc: "Termasuk lightingman profesional." }
    ]
  },
  {
    id: "subwoofer-18",
    name: "Subwoofer 18\"",
    category: "Sound System",
    desc: "Subwoofer 18 inci aktif 2000W RMS. Bass yang dalam dan bertenaga untuk konser, pesta, dan festival.",
    images: [
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop&auto=format"
    ],
    pricing: [
      { duration: "Per Unit / Hari", price: "Rp 350.000", desc: "Suara menggelegar dan bertenaga." }
    ]
  },
  {
    id: "truss-stage-set",
    name: "Truss Stage Set",
    category: "Stage",
    desc: "Struktur truss aluminium modular untuk rigging lighting, banner, dan backdrop event profesional.",
    images: [
      "https://images.unsplash.com/photo-1563841930606-67e2bce48b78?w=600&h=400&fit=crop&auto=format"
    ],
    pricing: [
      { duration: "Per Meter / Event", price: "Rp 150.000 / meter", desc: "Pemasangan aman oleh tim bersertifikat." }
    ]
  },
  {
    id: "fog-machine",
    name: "Fog Machine Pro",
    category: "Efek Khusus",
    desc: "Mesin kabut profesional 3000W dengan output cepat dan remote DMX. Efek dramatis untuk setiap event.",
    images: [
      "https://images.unsplash.com/photo-1515175192010-cf3250992719?w=600&h=400&fit=crop&auto=format"
    ],
    pricing: [
      { duration: "Sewa Harian + Cairan Asap", price: "Rp 500.000", desc: "Termasuk 1 liter cairan asap gratis." }
    ]
  },
  {
    id: "follow-spot",
    name: "Follow Spot 2000W",
    category: "Lighting",
    desc: "Follow spot 2000W HMI dengan zoom variabel dan filter warna untuk highlight performer di panggung.",
    images: [
      "https://images.unsplash.com/photo-1670028514318-0ac718c0590d?w=600&h=400&fit=crop&auto=format"
    ],
    pricing: [
      { duration: "Per Hari + Operator", price: "Rp 1.200.000", desc: "Pencahayaan fokus sempurna untuk bintang tamu." }
    ]
  },
  {
    id: "videotron-p6-outdoor",
    name: "LED Videotron P6 Outdoor",
    category: "Video",
    desc: "Videotron outdoor P6 tahan cuaca IP65, ideal untuk acara outdoor, pameran, dan stadion.",
    images: [
      "https://images.unsplash.com/photo-1614508568879-876f2cde2237?w=600&h=400&fit=crop&auto=format"
    ],
    pricing: [
      { duration: "Sewa Outdoor per m² / Hari", price: "Rp 650.000 / m²", desc: "Tahan panas dan hujan, visibilitas tinggi di siang hari." }
    ]
  },
];

const REASONS = [
  {
    icon: "🎯",
    title: "Pengalaman 10+ Tahun",
    desc: "Lebih dari satu dekade melayani berbagai event nasional dari konser, pameran, hingga pernikahan VIP.",
  },
  {
    icon: "⚡",
    title: "Peralatan Standar International",
    desc: "Semua alat adalah brand internasional tier-1: d&b Audiotechnik, Robe, ROE Visual, dan lainnya.",
  },
  {
    icon: "🛠️",
    title: "Teknisi Berpengalaman",
    desc: "Tim teknisi bersertifikat siap mendampingi setup, operasional, hingga teardown di lokasi Anda.",
  },
  {
    icon: "📦",
    title: "Paket Fleksibel",
    desc: "Sewa per item atau ambil paket bundling event — kami menyesuaikan dengan kebutuhan dan anggaran.",
  },
  {
    icon: "🚚",
    title: "Layanan Antar Jemput",
    desc: "Pengiriman dan pengambilan alat ke seluruh Jabodetabek tanpa biaya tambahan untuk area tertentu.",
  },
  {
    icon: "📞",
    title: "Support 24/7",
    desc: "Tim kami siap dihubungi kapan saja — sebelum, selama, dan sesudah event untuk ketenangan Anda.",
  },
];

const EVENT_TESTIMONIALS = [
  {
    title: "Konser Musik Outdoor Nasional",
    location: "Jakarta International Stadium",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=400&fit=crop&auto=format",
    desc: "Pemasangan full set Line Array Speaker & LED Videotron P6 untuk panggung utama konser.",
  },
  {
    title: "Gala Dinner Korporat & Pameran",
    location: "The Ritz-Carlton, Mega Kuningan",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop&auto=format",
    desc: "Setup panggung elegan dengan pencahayaan Moving Head Beam dan backdrop Videotron P3.",
  },
  {
    title: "Festival Seni & Panggung Budaya",
    location: "Jakarta Fair Kemayoran",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop&auto=format",
    desc: "Konfigurasi tata suara bertenaga tinggi dan efek khusus Fog Machine.",
  },
];

const CLIENTS = [
  { name: "Dinas Kebudayaan DKI Jakarta", type: "Pemerintah" },
  { name: "Telkom Indonesia", type: "Korporat" },
  { name: "Bank Mandiri", type: "Korporat" },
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
      className="min-h-screen" 
      style={{ 
        '--color-brand': '#2B4CDB', 
        '--color-brand-dark': '#1A36A8', 
        '--color-brand-navy': '#0B0B2A', 
        '--color-brand-silver': '#8D8E93', 
        '--color-surface': '#FFFFFF', 
        '--color-surface-2': '#F8FAFC', 
        '--color-surface-3': '#F1F5F9', 
        '--color-surface-4': '#E2E8F0', 
        '--color-text': '#0B0B2A', 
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
          background: menuOpen ? "rgba(11, 11, 42, 0.6)" : "rgba(0,0,0,0)",
          backdropFilter: menuOpen ? "blur(4px)" : "none",
        }}
        onClick={() => setMenuOpen(false)}
      />
      <aside
        className="fixed top-0 left-0 h-full z-50 flex flex-col transition-transform duration-300"
        style={{
          width: 280,
          background: "var(--color-surface)",
          borderRight: "1px solid var(--color-border)",
          transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
        }}
      >
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid var(--color-border)" }}>
          <div className="flex items-center gap-2.5">
            <img src={logoImg} alt="Logo Sidebar" className="h-7 w-auto object-contain" />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, color: "var(--color-brand-navy)", lineHeight: 1.2 }}>
              VISUAL SYSTEM <span style={{ color: "var(--color-brand)" }}>PRO</span>
            </span>
          </div>
          <button onClick={() => setMenuOpen(false)} style={{ color: "var(--color-text-muted)", fontSize: 22, lineHeight: 1 }}>✕</button>
        </div>
        <nav className="flex flex-col gap-1 p-4 flex-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-4 py-3 transition-all duration-150"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 15,
                color: "var(--color-text)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--color-surface-3)";
                (e.currentTarget as HTMLElement).style.color = "var(--color-brand)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "var(--color-text)";
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="p-6" style={{ borderTop: "1px solid var(--color-border)" }}>
          <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>© {new Date().getFullYear()} Visual System Pro</p>
        </div>
      </aside>

      {/* ─── HEADER ─── */}
      <header
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 shadow-sm"
        style={{
          height: 72,
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <button
          onClick={() => setMenuOpen(true)}
          className="flex flex-col gap-[5px] justify-center items-start w-8 h-8 cursor-pointer"
          aria-label="Buka menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block rounded-full transition-all duration-200"
              style={{
                height: 2.5,
                background: "var(--color-brand-navy)",
                width: i === 1 ? 20 : 28,
              }}
            />
          ))}
        </button>

        {/* Logo beserta Teks Nama Perusahaan */}
        <div className="flex items-center gap-3" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
           <img src={logoImg} alt="Visual System Pro" className="h-9 w-auto object-contain" />
           <span className="hidden sm:inline-block" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "var(--color-brand-navy)", letterSpacing: 0.5 }}>
             VISUAL SYSTEM <span style={{ color: "var(--color-brand)" }}>PRO</span>
           </span>
        </div>

        <a
          href="#footer"
          className="hidden sm:block rounded px-5 py-2.5 text-sm font-semibold transition-all duration-150 shadow-md"
          style={{
            fontFamily: "var(--font-display)",
            background: "var(--color-brand)",
            color: "#fff",
            textDecoration: "none",
            fontSize: 13,
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--color-brand-dark)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--color-brand)"; }}
        >
          HUBUNGI KAMI
        </a>
      </header>

      {/* ─── HERO ─── */}
      <section
        id="hero"
        className="relative flex items-center justify-center"
        style={{ minHeight: "100vh", paddingTop: 72 }}
      >
        <img
          src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1600&h=900&fit=crop&auto=format"
          alt="Event stage with sound and lighting"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(11,11,42,0.6) 0%, rgba(11,11,42,0.85) 100%)" }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p
            className="inline-block mb-4 px-3 py-1 rounded text-xs tracking-widest"
            style={{ background: "var(--color-brand)", color: "#fff", fontFamily: "var(--font-display)", fontWeight: 700 }}
          >
            EVENT EQUIPMENT RENTAL
          </p>
          <h1
            className="mb-6 text-white"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            WUJUDKAN EVENT <br/>
            <span style={{ color: "#3B82F6" }}>SPEKTAKULER</span> BERSAMA KAMI
          </h1>
          <p
            className="mb-10 mx-auto max-w-xl"
            style={{ fontSize: 17, color: "#E2E8F0", lineHeight: 1.7 }}
          >
            Penyedia sewa sound system, videotron LED, lighting profesional, dan perlengkapan panggung untuk semua skala event di Indonesia.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#catalog"
              className="rounded px-8 py-4 font-bold transition-all duration-150 shadow-lg"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: 1,
                fontSize: 14,
                background: "var(--color-brand)",
                color: "#fff",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--color-brand-dark)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--color-brand)"; }}
            >
              LIHAT KATALOG
            </a>
            <a
              href="#about"
              className="rounded px-8 py-4 font-bold transition-all duration-150"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: 1,
                fontSize: 14,
                border: "2px solid #fff",
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(4px)",
                color: "#fff",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#fff";
                (e.currentTarget as HTMLElement).style.color = "var(--color-brand-navy)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
            >
              TENTANG KAMI
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="absolute bottom-0 left-0 right-0 z-10 grid grid-cols-3 divide-x"
          style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)", borderColor: "var(--color-border)", borderTop: "1px solid var(--color-border)" }}
        >
          {[["200+", "Event Sukses"], ["10+", "Tahun Pengalaman"], ["50+", "Unit Peralatan"]].map(([val, lbl]) => (
            <div key={lbl} className="py-6 flex flex-col items-center">
              <span style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 800, color: "var(--color-brand)" }}>{val}</span>
              <span style={{ fontSize: 13, color: "var(--color-brand-navy)", fontWeight: 600, letterSpacing: 0.5, marginTop: 4 }}>{lbl}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="py-24 px-6" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p
              className="mb-3 text-sm tracking-widest uppercase"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-brand)", fontWeight: 700 }}
            >
              Tentang Visual System Pro
            </p>
            <h2
              className="mb-6"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, lineHeight: 1.2, color: "var(--color-brand-navy)" }}
            >
              SOLUSI TEKNIS EVENT <span style={{ color: "var(--color-brand)" }}>TERPERCAYA</span>
            </h2>
            <p className="mb-5" style={{ fontSize: 16, color: "var(--color-text-muted)", lineHeight: 1.8 }}>
              Visual System Pro adalah perusahaan penyedia jasa sewa perlengkapan audio visual dan panggung profesional yang berbasis di Jakarta. Sejak 2014, kami telah menjadi mitra teknis terpercaya untuk ratusan event — mulai dari konser skala nasional, pameran korporat, gala dinner, hingga pernikahan mewah.
            </p>
            <p style={{ fontSize: 16, color: "var(--color-text-muted)", lineHeight: 1.8 }}>
              Komitmen kami sederhana: setiap event yang kami tangani harus berjalan sempurna secara teknis. Dengan armada peralatan kelas dunia dan tim teknisi berpengalaman, kami hadir dari tahap perencanaan hingga eksekusi akhir — memastikan setiap detik event Anda berkesan.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1563841930606-67e2bce48b78?w=700&h=520&fit=crop&auto=format"
              alt="Tim Visual System Pro di lapangan event"
              className="rounded-xl w-full object-cover shadow-xl"
              style={{ height: 440, border: "4px solid var(--color-surface-2)" }}
            />
          </div>
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section id="why" className="py-24 px-6" style={{ background: "var(--color-surface-2)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p
              className="mb-3 text-sm tracking-widest uppercase"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-brand)", fontWeight: 700 }}
            >
              Kenapa Harus Sewa Disini
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, color: "var(--color-brand-navy)" }}
            >
              KEUNGGULAN YANG <span style={{ color: "var(--color-brand)" }}>MEMBEDAKAN KAMI</span>
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r) => (
              <div
                key={r.title}
                className="rounded-xl p-8 transition-all duration-300 group bg-white shadow-sm hover:shadow-xl"
                style={{ border: "1px solid var(--color-border)" }}
              >
                <div className="text-4xl mb-5">{r.icon}</div>
                <h3
                  className="mb-3"
                  style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 700, color: "var(--color-brand-navy)" }}
                >
                  {r.title}
                </h3>
                <p style={{ fontSize: 15, color: "var(--color-text-muted)", lineHeight: 1.7 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CATALOG / EQUIPMENT ─── */}
      <section id="catalog" className="py-24" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-6xl mx-auto px-6 mb-12">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <p
                className="mb-3 text-sm tracking-widest uppercase"
                style={{ fontFamily: "var(--font-display)", color: "var(--color-brand)", fontWeight: 700 }}
              >
                Katalog Alat
              </p>
              <h2
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, color: "var(--color-brand-navy)" }}
              >
                PERALATAN <span style={{ color: "var(--color-brand)" }}>PROFESIONAL</span>
              </h2>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => scrollSlider("left")}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-150 bg-white hover:bg-blue-50 cursor-pointer"
                style={{ border: "2px solid var(--color-brand)", color: "var(--color-brand)" }}
                aria-label="Geser kiri"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <button
                onClick={() => scrollSlider("right")}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-150 bg-white hover:bg-blue-50 cursor-pointer"
                style={{ border: "2px solid var(--color-brand)", color: "var(--color-brand)" }}
                aria-label="Geser kanan"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto pb-8 pt-2"
          style={{ paddingLeft: "max(1.5rem, calc((100vw - 72rem) / 2))", paddingRight: "1.5rem", scrollbarWidth: "none", scrollSnapType: "x mandatory" }}
        >
          {EQUIPMENT.map((eq) => (
            <div
              key={eq.name}
              className="flex-none rounded-2xl overflow-hidden group transition-all duration-300 bg-white shadow-md hover:shadow-xl flex flex-col justify-between"
              style={{ width: 320, border: "1px solid var(--color-border)", scrollSnapAlign: "start" }}
            >
              <div>
                <div className="relative overflow-hidden" style={{ height: 220, background: "var(--color-surface-3)" }}>
                  <img
                    src={eq.images[0]}
                    alt={eq.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span
                    className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs shadow-md"
                    style={{ background: "var(--color-brand)", color: "#fff", fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: 0.5 }}
                  >
                    {eq.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3
                    className="mb-3"
                    style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--color-brand-navy)" }}
                  >
                    {eq.name}
                  </h3>
                  <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.7 }}>{eq.desc}</p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button
                  onClick={() => handleOpenDetail(eq)}
                  className="w-full py-3 rounded-lg text-sm font-bold transition-all duration-150 cursor-pointer"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: "var(--color-surface-2)",
                    color: "var(--color-brand-navy)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--color-brand)";
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--color-surface-2)";
                    (e.currentTarget as HTMLElement).style.color = "var(--color-brand-navy)";
                  }}
                >
                  INFO HARGA
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MODAL / HALAMAN DETAIL ALAT & HARGA ─── */}
      {selectedEquipment && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(11, 11, 42, 0.75)", backdropFilter: "blur(6px)" }}
        >
          <div 
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col"
            style={{ border: "1px solid var(--color-border)" }}
          >
            {/* Tombol Tutup */}
            <button 
              onClick={() => setSelectedEquipment(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold cursor-pointer transition"
            >
              ✕
            </button>

            {/* Bagian Slider Gambar di Modal */}
            <div className="p-6 pb-0">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3" style={{ background: "var(--color-brand)", color: "#fff" }}>
                {selectedEquipment.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: "var(--font-display)", color: "var(--color-brand-navy)" }}>
                {selectedEquipment.name}
              </h2>
              <p className="text-sm text-gray-500 mt-1 mb-4">{selectedEquipment.desc}</p>

              {/* Main Image Slider View */}
              <div className="relative rounded-xl overflow-hidden bg-gray-900 h-64 sm:h-80 shadow-inner flex items-center justify-center">
                <img 
                  src={selectedEquipment.images[activeImgIndex]} 
                  alt={selectedEquipment.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                
                {selectedEquipment.images.length > 1 && (
                  <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between">
                    <button 
                      onClick={() => setActiveImgIndex((prev) => (prev === 0 ? selectedEquipment.images.length - 1 : prev - 1))}
                      className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition cursor-pointer"
                    >
                      ‹
                    </button>
                    <button 
                      onClick={() => setActiveImgIndex((prev) => (prev === selectedEquipment.images.length - 1 ? 0 : prev + 1))}
                      className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition cursor-pointer"
                    >
                      ›
                    </button>
                  </div>
                )}
              </div>

              {/* Thumbnail Selector */}
              {selectedEquipment.images.length > 1 && (
                <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                  {selectedEquipment.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIndex(idx)}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 cursor-pointer transition ${activeImgIndex === idx ? 'border-blue-600 scale-105' : 'border-transparent opacity-70'}`}
                    >
                      <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tabel Harga */}
            <div className="p-6">
              <h3 className="font-bold text-lg mb-3" style={{ color: "var(--color-brand-navy)", fontFamily: "var(--font-display)" }}>
                Daftar Tabel Harga & Paket Sewa
              </h3>
              <div className="overflow-x-auto border rounded-xl" style={{ borderColor: "var(--color-border)" }}>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr style={{ background: "var(--color-surface-2)", borderBottom: "1px solid var(--color-border)" }}>
                      <th className="p-3 text-xs font-bold uppercase tracking-wider text-gray-600">Durasi / Paket</th>
                      <th className="p-3 text-xs font-bold uppercase tracking-wider text-gray-600">Harga Estimasi</th>
                      <th className="p-3 text-xs font-bold uppercase tracking-wider text-gray-600">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {selectedEquipment.pricing.map((p, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/50 transition">
                        <td className="p-3 font-semibold text-gray-800">{p.duration}</td>
                        <td className="p-3 font-bold text-blue-600">{p.price}</td>
                        <td className="p-3 text-gray-500">{p.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => setSelectedEquipment(null)}
                  className="px-5 py-2.5 rounded-lg border text-sm font-semibold text-gray-600 hover:bg-gray-100 transition cursor-pointer"
                >
                  Tutup
                </button>
                <a
                  href="https://wa.me/6285591157053"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-lg text-sm font-bold text-white transition shadow-md cursor-pointer"
                  style={{ background: "#25D366" }}
                >
                  Pesan via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── TESTIMONIALS / GALERI DOKUMENTASI EVENT ─── */}
      <section id="testimonials" className="py-24 px-6" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p
              className="mb-3 text-sm tracking-widest uppercase"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-brand)", fontWeight: 700 }}
            >
              Dokumentasi Testimoni
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, color: "var(--color-brand-navy)" }}
            >
              FOTO INSTALASI ALAT <span style={{ color: "var(--color-brand)" }}>DI ACARA</span>
            </h2>
            <p className="mt-4 mx-auto max-w-xl" style={{ fontSize: 16, color: "var(--color-text-muted)", lineHeight: 1.7 }}>
              Berikut adalah beberapa contoh instalasi perangkat sound, lighting, dan videotron kami yang terpasang sempurna di berbagai venue acara.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {EVENT_TESTIMONIALS.map((item, idx) => (
              <div 
                key={idx}
                className="rounded-2xl overflow-hidden shadow-md bg-white flex flex-col group transition-all duration-300 hover:shadow-xl"
                style={{ border: "1px solid var(--color-border)" }}
              >
                <div className="relative h-60 overflow-hidden bg-gray-900">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-4 text-xs font-semibold px-2.5 py-1 rounded bg-blue-600 text-white">
                    {item.location}
                  </span>
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2" style={{ fontFamily: "var(--font-display)" }}>
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CLIENTS ─── */}
      <section id="clients" className="py-24 px-6" style={{ background: "var(--color-surface-2)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p
              className="mb-3 text-sm tracking-widest uppercase"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-brand)", fontWeight: 700 }}
            >
              Klien & Mitra
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, color: "var(--color-brand-navy)" }}
            >
              DIPERCAYA OLEH <span style={{ color: "var(--color-brand)" }}>BERBAGAI PIHAK</span>
            </h2>
            <p className="mt-4 mx-auto max-w-xl" style={{ fontSize: 16, color: "var(--color-text-muted)", lineHeight: 1.7 }}>
              Kami bangga telah bekerja sama dengan berbagai institusi pemerintah, perusahaan multinasional, dan event organizer ternama di Indonesia.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {CLIENTS.map((c) => (
              <div
                key={c.name}
                className="rounded-xl p-6 text-center transition-all duration-300 bg-white shadow-sm"
                style={{ border: "1px solid var(--color-border)" }}
              >
                <span
                  className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: "var(--color-surface-3)", color: "var(--color-brand-silver)", fontFamily: "var(--font-display)" }}
                >
                  {c.type}
                </span>
                <p style={{ fontSize: 15, fontWeight: 700, color: "var(--color-brand-navy)", lineHeight: 1.4 }}>{c.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER / CONTACT ─── */}
      <footer id="footer" style={{ background: "var(--color-surface)", borderTop: "1px solid var(--color-border)" }}>
        <div className="grid lg:grid-cols-2" style={{ minHeight: 450 }}>
          {/* Google Maps dengan koordinat presisi Jl. Rawa Bola Raya, Ciracas, Jakarta Timur */}
          <div className="relative" style={{ minHeight: 320 }}>
            <iframe
              title="Lokasi Visual System Pro"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.717142445199!2d106.8732!3d-6.3421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ed03b307452d%3A0x51b8f047547ff57f!2sJl.%20Rawa%20Bola%20Raya%20No.41%2C%20RT.4%2FRW.7%2C%20Klp.%20Dua%20Wetan%2C%20Kec.%20Ciracas%2C%20Kota%20Jakarta%20Timur!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact Info dengan detail baru */}
          <div className="p-10 lg:p-16 flex flex-col justify-center" style={{ background: "var(--color-brand-navy)" }}>
            <p
              className="mb-2 text-sm tracking-widest uppercase font-bold"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-brand-silver)" }}
            >
              Hubungi Kami
            </p>
            <h2
              className="mb-8"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 3vw, 2.8rem)", fontWeight: 800, color: "#fff" }}
            >
              SIAP MELAYANI <span style={{ color: "var(--color-brand)" }}>EVENT ANDA</span>
            </h2>
            <address className="not-italic flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-0.5">📍</span>
                <div>
                  <p style={{ fontSize: 13, color: "var(--color-brand-silver)", marginBottom: 4, fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: 0.5 }}>ALAMAT KANTOR</p>
                  <p style={{ fontSize: 15, color: "#fff", lineHeight: 1.6 }}>
                    Jl. Rw. Bola Raya No.41, RT.4/RW.7, Klp. Dua Wetan, Kec. Ciracas, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13730
                  </p>
                  <a 
                    href="https://maps.app.goo.gl/e8xDazSgYoMaUa277" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-xs font-bold underline"
                    style={{ color: "#3B82F6" }}
                  >
                    Buka di Google Maps →
                  </a>
                </div>
              </div>
              {[
                { icon: "✉️", label: "EMAIL", value: "2vsystem3@gmail.com", href: "mailto:2vsystem3@gmail.com" },
                { icon: "📱", label: "WHATSAPP", value: "+62 855-9115-7053", href: "https://wa.me/6285591157053" },
                { icon: "📸", label: "INSTAGRAM", value: "@visualsystem.pro", href: "https://instagram.com/visualsystem.pro" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <span className="text-2xl">{c.icon}</span>
                  <div>
                    <p style={{ fontSize: 13, color: "var(--color-brand-silver)", marginBottom: 4, fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: 0.5 }}>{c.label}</p>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 16, color: "#fff", textDecoration: "none", fontWeight: 500 }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--color-brand)")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
                    >
                      {c.value}
                    </a>
                  </div>
                </div>
              ))}
            </address>

            {/* Social icons row */}
            <div className="flex gap-4 mt-10">
              {[
                { label: "WhatsApp", href: "https://wa.me/6285591157053", bg: "#25D366", char: "WA" },
                { label: "Instagram", href: "https://instagram.com/visualsystem.pro", bg: "#E1306C", char: "IG" },
                { label: "Facebook", href: "#", bg: "#1877F2", char: "FB" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    color: "#fff",
                    textDecoration: "none",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = s.bg;
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  {s.char}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 px-8 py-6"
          style={{ background: "#050514" }}
        >
          <div className="flex items-center gap-3">
             <img src={logoImg} alt="Logo" className="h-6 w-auto opacity-70" />
             <span style={{ fontSize: 14, color: "var(--color-brand-silver)" }}>
               © {new Date().getFullYear()} <span style={{ color: "#fff", fontWeight: 600 }}>Visual System Pro</span>. All rights reserved.
             </span>
          </div>
          <span style={{ fontSize: 14, color: "var(--color-brand-silver)" }}>
            Solusi Audio Visual & Stage Equipment Profesional
          </span>
        </div>
      </footer>
    </div>
  );
}