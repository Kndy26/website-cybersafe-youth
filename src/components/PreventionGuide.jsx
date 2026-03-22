import { useState, useEffect, useRef } from 'react';

const mythCards = [
  {
    myth: '"Hadiah virtual gratis itu wajar, orang-orang sering bagi-bagi Robux/skin."',
    fact: 'Tidak ada yang benar-benar gratis. Predator menggunakan Virtual Gifting sebagai alat manipulasi membangun "utang emosional" agar korban menuruti hal-hal berbahaya.',
    icon: '🎁',
    type: 'myth'
  },
  {
    myth: '"Orang asing yang baik di internet pasti orang baik juga di dunia nyata."',
    fact: 'Siapapun bisa berpura-pura. 82% predator online memakai identitas palsu. Kebaikan di awal adalah bagian murni dari strategi grooming.',
    icon: '🎭',
    type: 'myth'
  },
  {
    myth: '"Kalau cuma ngobrol di DM, nggak akan terjadi apa-apa."',
    fact: 'Memindahkan korban ke chat privat adalah tahap kritis. Di ruang privat tidak ada saksi, dan predator bebas memanipulasi tanpa pengawasan.',
    icon: '💬',
    type: 'myth'
  },
  {
    myth: '"Remaja yang jadi korban grooming pasti kurang pintar atau ceroboh."',
    fact: 'SALAH BESAR. Grooming menggunakan teknik psikologis licik yang bahkan menipu orang dewasa. Korban TIDAK pernah bersalah.',
    icon: '🧠',
    type: 'myth'
  }
];

const reportSteps = [
  {
    step: 1,
    title: 'Identifikasi Perilaku Mencurigakan',
    description: 'Kenali red flag: minta info pribadi, tawarkan hadiah, minta pindah DM, ajak rahasiakan pertemanan, love bombing.',
    icon: '🔍'
  },
  {
    step: 2,
    title: 'Screenshot Bukti',
    description: 'Ambil screenshot percakapan sebagai bukti SEBELUM menekan tombol block.',
    icon: '📸'
  },
  {
    step: 3,
    title: 'Klik Kanan pada Profil Pengguna',
    description: 'Di Discord, klik kanan pada avatar pengguna nakal untuk membuka menu konteks.',
    icon: '🖱️'
  },
  {
    step: 4,
    title: 'Pilih "Block" & "Report"',
    description: 'Blokir untuk menutup jalur komunikasi, lalu laporkan akun tersebut ke Discord Trust & Safety.',
    icon: '🚫'
  },
  {
    step: 5,
    title: 'Ceritakan ke Orang Dewasa Terpercaya',
    description: 'Jangan pernah hadapi ini sendirian! Kamu tidak bersalah, lapor ke guru atau keluarga.',
    icon: '🤝'
  }
];

function useInView(ref, threshold = 0.2) {
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsInView(true); }, { threshold });
    observer.observe(el);
    return () => observer.unobserve(el);
  }, [ref, threshold]);
  return isInView;
}

function RevealCard({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref);
  return (
    <div ref={ref} className={`transition-all duration-700 w-full ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function PreventionGuide({ onComplete }) {
  return (
    <div className="min-h-screen w-full bg-[#0b0c10] text-slate-200 relative overflow-x-hidden font-sans selection:bg-cyan-500/30">
      
      {/* Global Background Accents (Cyber-Safety Theme) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#0b0c10] to-[#0b0c10]"></div>
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-cyan-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-indigo-600/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full min-h-screen py-24 px-8">
        
        {/* Wrapper Utama => max-w-4xl mx-auto untuk centered layout global & space-y-24 untuk spacing super lega */}
        <div className="max-w-4xl flex flex-col items-center justify-center w-full mx-auto space-y-24">
          
          {/* Header Section */}
          <section className="text-center w-full flex flex-col items-center justify-center">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm font-semibold backdrop-blur-sm mb-10 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
               <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
               </span>
               <span className="tracking-wide uppercase">Edukasi Preventif</span>
            </span>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight mb-10 text-center drop-shadow-2xl">
              PREVENTION <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">GUIDE</span>
            </h1>
            
            <p className="text-center mx-auto text-slate-300 text-xl leading-relaxed max-w-2xl bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 backdrop-blur-md shadow-xl text-balance">
              <strong className="text-white block mb-2 text-2xl font-bold">Membongkar Mitos & Panduan Keamanan</strong> 
              Kenali trik licik predator di dunia maya dan pelajari cara ampuh memblokir akses mereka secara instan.
            </p>
          </section>

          {/* Mitos vs Fakta */}
          <section className="w-full flex flex-col items-center justify-center">
            <RevealCard>
              <div className="text-center mb-14 w-full flex flex-col items-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 flex flex-col items-center justify-center gap-4">
                  <span className="text-5xl drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">💣</span> 
                  Mitos VS Fakta
                </h2>
                <p className="text-center mx-auto text-slate-400 text-lg sm:text-xl max-w-xl leading-relaxed text-balance">
                  Banyak asumsi di internet yang berbahaya dan sangat menjerumuskan. Mari kita ketahui fakta medis dan psikologis yang sebenarnya.
                </p>
              </div>
            </RevealCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full mx-auto max-w-4xl">
              {mythCards.map((c, i) => (
                <RevealCard key={i} delay={i * 100}>
                  <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-[2rem] hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 h-full flex flex-col relative w-full group overflow-hidden">
                    {/* Container Mitos */}
                    <div className="p-10 pb-10 bg-gradient-to-br from-red-950/30 to-slate-900/50 border-b border-slate-800 rounded-t-[2rem]">
                       <span className="text-red-400 font-bold text-xs uppercase tracking-widest bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg inline-block mb-6 shadow-sm">Mitos</span>
                       <p className="text-red-100 italic text-xl leading-relaxed flex items-start gap-4">
                         <span className="text-4xl mt-1 opacity-80 drop-shadow-md">{c.icon}</span>
                         "{c.myth.replace(/"/g, '')}"
                       </p>
                    </div>
                    {/* Container Fakta */}
                    <div className="p-10 flex-1 bg-gradient-to-br from-cyan-950/10 to-slate-900/50 rounded-b-[2rem]">
                       <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-lg inline-block mb-5 shadow-sm">Fakta</span>
                       <p className="text-slate-300 leading-relaxed text-lg text-pretty">
                         {c.fact}
                       </p>
                    </div>
                  </div>
                </RevealCard>
              ))}
            </div>
          </section>

          {/* Cara Report */}
          <section className="w-full flex flex-col items-center justify-center max-w-3xl mx-auto">
            <RevealCard>
              <div className="text-center mb-16 w-full flex flex-col items-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 flex flex-col items-center gap-5">
                  <span className="text-6xl drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">🛡️</span> 
                  Cara Lapor & Blokir
                </h2>
                <p className="text-center mx-auto text-slate-400 text-lg sm:text-xl max-w-xl leading-relaxed text-balance">
                  Ambil alih kendali. Proteksi dirimu secara instan dari ancaman di platform Discord.
                </p>
              </div>
            </RevealCard>

            <div className="flex flex-col gap-10 w-full relative">
              {/* Sumbu tegak vertikal stepper */}
              <div className="absolute left-[2.25rem] top-8 bottom-8 w-1 bg-gradient-to-b from-indigo-500/50 via-cyan-500/30 to-slate-800/10 hidden sm:block rounded-full" />
              
              {reportSteps.map((item, i) => (
                <RevealCard key={i} delay={i * 100}>
                   <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-10 relative z-10 w-full group">
                     {/* Balon nomor glowing */}
                     <div className="flex-shrink-0 w-[4.5rem] h-[4.5rem] rounded-2xl bg-slate-900 border border-indigo-500/50 flex items-center justify-center text-indigo-400 font-black text-2xl shadow-[0_0_20px_rgba(99,102,241,0.2)] group-hover:bg-indigo-950 transition-colors z-20 mx-auto sm:mx-0">
                       0{item.step}
                     </div>
                     {/* Kotak konten */}
                     <div className="flex-1 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-8 sm:p-10 hover:bg-slate-800/90 hover:border-indigo-500/30 transition-all duration-300 w-full text-center sm:text-left shadow-xl hover:shadow-indigo-500/10">
                        <h3 className="text-2xl font-bold text-white flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-4">
                          <span className="text-3xl drop-shadow-md">{item.icon}</span> 
                          {item.title}
                        </h3>
                        <p className="text-slate-300 text-lg leading-relaxed text-pretty">
                          {item.description}
                        </p>
                     </div>
                   </div>
                </RevealCard>
              ))}
            </div>
          </section>

          {/* Emergency Contacts */}
          <section className="w-full flex flex-col items-center justify-center max-w-3xl mx-auto">
            <RevealCard>
              <div className="bg-slate-900/80 backdrop-blur-xl border border-red-900/40 rounded-[2.5rem] p-10 sm:p-14 relative overflow-hidden shadow-[0_0_50px_rgba(220,38,38,0.1)] hover:shadow-[0_0_80px_rgba(220,38,38,0.15)] transition-shadow duration-500">
                 {/* Background glow hiasan */}
                 <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
                 
                 <div className="text-center mb-12 relative z-10 flex flex-col items-center">
                   <h3 className="text-3xl sm:text-4xl font-extrabold text-white flex flex-col sm:flex-row items-center justify-center gap-5 mb-5 drop-shadow-md">
                     <span className="text-5xl">🚨</span> Butuh Pertolongan?
                   </h3>
                   <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-lg text-center text-balance">
                     Jangan ragu dan jangan takut. Hubungi kontak siaga keamanan anak di internet berikut:
                   </p>
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                    <div className="bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 flex flex-col items-center text-center hover:border-red-500/40 transition-colors shadow-lg group hover:-translate-y-1">
                       <p className="text-slate-300 font-bold mb-3 text-lg group-hover:text-white transition-colors">Kemenkominfo Anak</p>
                       <p className="text-red-400 font-mono font-bold text-2xl tracking-wider group-hover:text-red-300 transition-colors">021-3504042</p>
                    </div>
                    <div className="bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 flex flex-col items-center text-center hover:border-red-500/40 transition-colors shadow-lg group hover:-translate-y-1">
                       <p className="text-slate-300 font-bold mb-3 text-lg group-hover:text-white transition-colors">KPAI</p>
                       <p className="text-red-400 font-mono font-bold text-2xl tracking-wider group-hover:text-red-300 transition-colors">021-31901556</p>
                    </div>
                    <div className="bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 flex flex-col items-center text-center hover:border-red-500/40 transition-colors shadow-lg group hover:-translate-y-1">
                       <p className="text-slate-300 font-bold mb-3 text-lg group-hover:text-white transition-colors">Polisi Cyber</p>
                       <p className="text-red-400 font-mono font-bold text-2xl tracking-wider group-hover:text-red-300 transition-colors">021-7261234</p>
                    </div>
                    <div className="bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 flex flex-col items-center text-center hover:border-red-500/40 transition-colors shadow-lg group hover:-translate-y-1">
                       <p className="text-slate-300 font-bold mb-3 text-lg group-hover:text-white transition-colors">TePSA Sosial</p>
                       <p className="text-red-400 font-mono font-bold text-2xl tracking-wider group-hover:text-red-300 transition-colors">1500-771</p>
                    </div>
                 </div>
              </div>
            </RevealCard>
          </section>

          {/* CTA Lanjutkan */}
          <div className="text-center w-full pt-16 pb-16 flex justify-center">
            <RevealCard>
              <button
                onClick={onComplete}
                className="group relative inline-flex items-center justify-center gap-4 px-12 py-6 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-extrabold text-xl sm:text-2xl rounded-2xl transition-all duration-300 shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)] hover:-translate-y-1.5"
              >
                <span>Lanjut ke Ujian Akhir</span>
                <span className="text-2xl group-hover:translate-x-2 transition-transform">🚀</span>
              </button>
            </RevealCard>
          </div>

        </div>
      </div>
    </div>
  );
}
