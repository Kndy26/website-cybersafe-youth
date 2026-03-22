import { useState, useMemo, useEffect } from 'react';
import RisikoSection from './RisikoSection';
import CaraLaporSection from './CaraLaporSection';
const FooterModal = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} aria-label="Tutup Overlay"></div>
      <div className="bg-[#111214] border border-slate-700/50 rounded-2xl max-w-lg w-full p-8 shadow-2xl relative space-y-4 max-h-[80vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="sticky top-0 float-right z-10 text-slate-400 hover:text-white transition-colors bg-[#111214] p-1 rounded-md mb-2"
          aria-label="Tutup"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        {title && <h2 className="text-2xl font-bold text-white mb-4 pr-8">{title}</h2>}
        <div className="text-slate-300">
          {children}
        </div>
      </div>
    </div>
  );
};

const profilingQuestions = [
  {
    id: 'age',
    type: 'slider',
    question: "Berapa usiamu saat ini?",
    min: 10,
    max: 25,
    defaultValue: 15
  },
  {
    id: 'exposure',
    type: 'multiple-choice',
    question: "Apakah kamu pernah menerima tawaran hadiah virtual (Robux/Skin) dari orang yang tidak dikenal di game?",
    options: ["Pernah", "Tidak Pernah", "Tidak Yakin"]
  }
];

const knowledgeQuestions = [
  {
    id: 'k1',
    type: 'multiple-choice',
    question: "Menurutmu, apa bahaya terbesar membagikan informasi pribadi atau pindah ke chat pribadi (DM) dengan orang asing di game online?",
    options: [
      "Bisa di-hack akun gamenya.",
      "Membuka jalan untuk manipulasi dan cyber grooming.",
      "Tidak terlalu berbahaya asalkan tidak memberikan password."
    ]
  },
  {
    id: 'k2',
    type: 'multiple-choice',
    question: "Jika ada seseorang yang memberimu hadiah virtual gratis dan meminta agar pertemanan kalian dirahasiakan dari orang tua, apa niat sebenarnya?",
    options: [
      "Dia adalah pemain sultan yang baik hati.",
      "Dia ingin membuat kejutan.",
      "Dia sedang melakukan taktik isolasi agar bisa memanipulasi tanpa ketahuan."
    ]
  },
  {
    id: 'k3',
    type: 'multiple-choice',
    question: "Langkah pertama dan paling tepat jika kamu merasa obrolan dengan seseorang mulai tidak nyaman atau mengarah ke hal negatif adalah...",
    options: [
      "Abaikan saja dan langsung Log Out.",
      "Screenshot percakapan, lalu blokir dan laporkan akun tersebut.",
      "Memarahi orang tersebut agar dia takut."
    ]
  },
  {
    id: 'k4',
    type: 'multiple-choice',
    question: "Jika teman online yang baru kamu kenal marah dan mengancam akan membenci kamu karena kamu menolak mengirimkan foto, apa yang sebenarnya terjadi?",
    options: [
      "Dia benar-benar peduli padaku dan merasa terluka.",
      "Dia sedang menggunakan taktik manipulasi rasa bersalah (guilt-tripping) untuk mengontrolku.",
      "Aku yang salah karena tidak menghargai pertemanannya."
    ]
  },
  {
    id: 'k5',
    type: 'multiple-choice',
    question: "Seseorang di game mengaku seumuran denganmu dan membagikan foto profil remaja yang menarik. Bagaimana sikap yang paling aman?",
    options: [
      "Langsung percaya karena dia sudah mengirimkan foto.",
      "Menyadari bahwa di internet siapa saja bisa memalsukan identitas (catfishing), sehingga harus tetap waspada.",
      "Mengajaknya bertemu secara langsung agar lebih akrab."
    ]
  }
];

const currentPreTestQuestions = [...profilingQuestions, ...knowledgeQuestions];

export default function LandingPage({ onComplete }) {
  const [answers, setAnswers] = useState({ age: 15 });
  const [showForm, setShowForm] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const allAnswered = useMemo(
    () => currentPreTestQuestions.every((q) => answers[q.id] !== undefined),
    [answers]
  );

  const handleSelect = (qId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
  };

  const handleStartClick = () => {
    if (localStorage.getItem('hasCompletedCyberTest') === 'true') {
      const savedAge = localStorage.getItem('cyberTestUserAge') || 15;
      onComplete({ age: parseInt(savedAge) });
    } else {
      setShowForm(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = () => {
    if (allAnswered) {
      localStorage.setItem('cyberTestUserAge', answers.age);
      onComplete(answers);
    }
  };

  const scrollToOverview = (e) => {
    e.preventDefault();
    const overviewSection = document.getElementById('overview');
    if (overviewSection) {
      overviewSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToRisiko = (e) => {
    e.preventDefault();
    const section = document.getElementById('risiko');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCaraLapor = (e) => {
    e.preventDefault();
    const section = document.getElementById('cara-lapor');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0c10] text-slate-200 relative overflow-x-hidden font-sans selection:bg-cyan-500/30">
      {/* Global Background Accents (Cyber-Safety Theme) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle dark gradient background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#0b0c10] to-[#0b0c10]"></div>
        
        {/* Subtle SVG Grid/Circuit Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>
        
        {/* Glowing orbs for futuristic feel */}
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-cyan-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-indigo-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {!showForm ? (
          <>
            {/* 2. Header / Navigation Bar (Sticky) */}
            <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50 py-4 shadow-lg shadow-cyan-900/5' : 'bg-transparent py-5'}`}>
              <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
                {/* Logo Area */}
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex flex-shrink-0 items-center justify-center p-[2px]">
                    <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                      <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    </div>
                  </div>
                  <span className="font-bold text-xl tracking-tight text-white hidden sm:block">
                    CyberSafe <span className="text-cyan-400">Youth</span>
                  </span>
                </div>

                {/* Navigation Links */}
                <nav className="hidden md:flex items-center gap-8">
                  <a href="#overview" onClick={scrollToOverview} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Tentang Campaign</a>
                  <a href="#risiko" onClick={scrollToRisiko} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Risiko</a>
                  <a href="#cara-lapor" onClick={scrollToCaraLapor} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Cara Lapor</a>
                </nav>

                {/* Call to Action Button */}
                <button
                  onClick={handleStartClick}
                  className="px-5 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 text-sm font-bold rounded-lg transition-all hover:scale-105 active:scale-95"
                >
                  Mulai Simulasi
                </button>
              </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-grow flex flex-col">
              
              {/* 3. Hero Section (First Screen) */}
              <section className="min-h-[100vh] flex items-center justify-center pt-20 pb-12 px-6 sm:px-8 relative">
                <div className="max-w-4xl mx-auto text-center z-10 animate-fadeIn fade-in-up">
                  
                  {/* Badge */}
                  <div className="mb-8 inline-flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs sm:text-sm font-medium backdrop-blur-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                      </span>
                      Kampanye Edukasi Cyberpsychology
                    </span>
                  </div>

                  {/* Headline */}
                  <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight mb-6">
                    WASPADA RISIKO <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-500 to-pink-500">
                      ONLINE RELATIONSHIPS
                    </span>
                  </h1>

                  {/* Sub-headline */}
                  <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Lindungi Diri dari <span className="text-red-400 font-semibold">Predator Digital</span>. Kenali manipulasi, pelajari tanda bahaya (red flags), dan hadapi simulasi interaktif untuk membekali dirimu di dunia maya.
                  </p>

                  {/* Main Action Area */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                    <button
                      onClick={handleStartClick}
                      className="group relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-lg rounded-xl transition-all duration-300 shadow-xl shadow-cyan-900/40 hover:shadow-cyan-500/30 hover:-translate-y-1 w-full sm:w-auto"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        COBA SIMULASI <span className="hidden sm:inline">& PELAJARI</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                      </span>
                    </button>
                    <a href="#overview" onClick={scrollToOverview} className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 font-semibold text-lg rounded-xl transition-all duration-300 w-full sm:w-auto backdrop-blur-sm shadow-xl hover:shadow-slate-900/40 hover:-translate-y-1">
                      Pelajari Dulu
                    </a>
                  </div>

                  {/* Trust Indicators / Info */}
                  <div className="mt-12">
                    <p className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg> Usia 10-25 Tahun</span>
                      <span className="hidden sm:inline text-slate-700">•</span>
                      <span className="flex items-center gap-1"><svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> Durasi ~5 Menit</span>
                      <span className="hidden sm:inline text-slate-700">•</span>
                      <span className="flex items-center gap-1"><svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg> 100% Anonim</span>
                    </p>
                  </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
                  <a href="#overview" onClick={scrollToOverview} className="text-slate-500 hover:text-cyan-400 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                  </a>
                </div>
              </section>

              {/* 4. Scrollable Overview Section */}
              <section id="overview" className="py-24 px-6 relative z-10 bg-slate-950/40 backdrop-blur-xl border-t border-slate-800/50">
                <div className="max-w-7xl mx-auto">
                  
                  <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Tentang Kampanye: Mengapa Kita Butuh Ini?</h2>
                    <p className="text-slate-400 text-lg">Di balik layar layar ponsel, ancaman seringkali bersembunyi dalam bentuk "teman baru" yang sangat ramah. Pahami mengapa edukasi ini krusial untuk keselamatan digitalmu.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="group bg-slate-900/60 border border-slate-800/80 hover:border-red-500/30 rounded-2xl p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-900/20">
                      <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">Bahaya Tersembunyi</h3>
                      <p className="text-slate-400 leading-relaxed">Platform game dan komunitas seperti Discord, Roblox, dan lainnya sering dimanfaatkan predator untuk eksploitasi dan manipulasi emosional secara halus kepada remaja.</p>
                    </div>

                    {/* Card 2 */}
                    <div className="group bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/30 rounded-2xl p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-900/20">
                      <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">Belajar dari Pengalaman</h3>
                      <p className="text-slate-400 leading-relaxed">Melalui simulasi chat interaktif ini, kamu diajak mengenali pola-pola percakapan manipulatif secara langsung, sehingga dapat mengidentifikasi "Red Flags" sejak dini.</p>
                    </div>

                    {/* Card 3 */}
                    <div className="group bg-slate-900/60 border border-slate-800/80 hover:border-indigo-500/30 rounded-2xl p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-900/20">
                      <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">Remaja Berdaya Digital</h3>
                      <p className="text-slate-400 leading-relaxed">Tujuan kampanye kami adalah memberdayakan generasi muda dengan pengetahuan ekstra untuk berselancar, bermain, dan berteman di dunia maya secara aman dan mandiri.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Risiko Section */}
              <RisikoSection />

              {/* Cara Lapor Section */}
              <CaraLaporSection />

              {/* Bottom CTA (Call to action) */}
              <section className="py-20 px-6 bg-gradient-to-b from-slate-950/20 to-[#0b0c10] border-t border-slate-800/50 relative">
                <div className="max-w-4xl mx-auto text-center">
                  <h2 className="text-3xl font-bold text-white mb-6">Sudah Siap Menguji Kewaspadaanmu?</h2>
                  <p className="text-slate-400 mb-8 max-w-xl mx-auto">Masuk ke dalam simulasi peran anonim ini dan lihat apakah kamu bisa mengenali niat sebenarnya dari seorang pengguna asing online.</p>
                  <button
                    onClick={handleStartClick}
                    className="px-10 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-lg rounded-xl transition-all duration-300 shadow-xl shadow-cyan-900/40 hover:shadow-cyan-500/30 hover:-translate-y-1"
                  >
                    Mulai Pre-Test & Simulasi
                  </button>
                </div>
              </section>
            </main>

            {/* 5. Footer */}
            <footer className="bg-[#0b0c10] border-t border-slate-800 py-12 px-6">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                <div className="md:col-span-2">
                   <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex flex-shrink-0 items-center justify-center p-[1px]">
                      <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                        <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      </div>
                    </div>
                    <span className="font-bold text-lg text-white">CyberSafe Youth</span>
                  </div>
                  <p className="text-slate-500 text-sm max-w-sm mb-6">Membekali remaja dengan kewaspadaan digital tingkat tinggi dalam menghadapi manipulasi dan cyber grooming di era internet borderless.</p>
                  
                  {/* Dummy Social Icons */}
                  <div className="flex gap-4">
                    <a href="https://twitter.com/home" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-cyan-400 transition-colors" target="_blank" rel="noopener noreferrer">
                      <span className="sr-only">Twitter</span>
                      <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/></svg>
                    </a>
                    <a href="https://www.instagram.com/" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-cyan-400 transition-colors" target="_blank" rel="noopener noreferrer">
                      <span className="sr-only">Instagram</span>
                      <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                    </a>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-bold mb-4">Navigasi</h4>
                  <ul className="space-y-2">
                    <li><a href="#" className="text-sm text-slate-500 hover:text-cyan-400 transition-colors">Beranda</a></li>
                    <li><a href="#overview" onClick={scrollToOverview} className="text-sm text-slate-500 hover:text-cyan-400 transition-colors">Tentang Kami</a></li>
                    <li><a href="#" className="text-sm text-slate-500 hover:text-cyan-400 transition-colors">Materi Edukasi</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-white font-bold mb-4">Layanan Bantuan</h4>
                  <ul className="space-y-2">
                    <li><a href="https://www.kpai.go.id/hubungi-kami" className="text-sm text-slate-500 hover:text-cyan-400 transition-colors" target="_blank" rel="noopener noreferrer">KPAI Hotline</a></li>
                    <li><a href="https://aduankonten.id/" className="text-sm text-slate-500 hover:text-cyan-400 transition-colors" target="_blank" rel="noopener noreferrer">Kominfo Aduan</a></li>
                    <li><a href="https://polri.go.id/110" className="text-sm text-slate-500 hover:text-cyan-400 transition-colors" target="_blank" rel="noopener noreferrer">Lapor Polisi</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-slate-600 text-sm">© {(new Date().getFullYear())} Kampanye Cyberpsychology. All rights reserved.</p>
                <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600">
                  <button onClick={() => setActiveModal('privacy')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">Privacy Policy</button>
                  <button onClick={() => setActiveModal('terms')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">Terms of Service</button>
                  <button onClick={() => setActiveModal('developer')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">Tentang Pengembang</button>
                </div>
              </div>
            </footer>
          </>
        ) : (
          /* PRE-TEST FORM SECTION */
          <div className="flex flex-col items-center justify-center min-h-screen p-6 w-full max-w-3xl mx-auto relative z-10 py-20">
            <section className="w-full animate-fadeIn">
              <div className="bg-[#1e1e24]/90 backdrop-blur-xl border border-[#2d2d35]/80 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                {/* Form decorative glowing edge */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500"></div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#2d2d35]/80">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex flex-shrink-0 items-center justify-center text-cyan-400">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Pre-Test Simulasi</h2>
                      <p className="text-slate-400 text-sm mt-1">Jawab {currentPreTestQuestions.length} pertanyaan sebelum memulai</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setShowForm(false)}
                    className="text-slate-500 hover:text-white transition-colors text-sm font-medium px-4 py-2 rounded-lg hover:bg-slate-800 border border-transparent hover:border-slate-700"
                  >
                    Kembali
                  </button>
                </div>

                <div className="space-y-6">
                  {currentPreTestQuestions.map((q, qi) => (
                    <div key={q.id} className="animate-fadeIn" style={{ animationDelay: `${qi * 0.1}s` }}>
                      <p className="text-slate-200 font-medium mb-4 leading-relaxed text-lg">
                        <span className="text-cyan-400 font-bold mr-2">{qi + 1}.</span>
                        {q.question}
                      </p>
                      {q.type === 'slider' ? (
                        <div className="px-2 pt-2 pb-4">
                          <div className="flex justify-center items-center mb-6">
                            <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-md">
                              {answers[q.id] !== undefined ? answers[q.id] : q.defaultValue}
                            </span>
                            <span className="text-xl font-medium text-slate-400 ml-2 mt-2">tahun</span>
                          </div>
                          <input 
                            type="range" 
                            min={q.min} 
                            max={q.max} 
                            value={answers[q.id] !== undefined ? answers[q.id] : q.defaultValue} 
                            onChange={(e) => setAnswers(prev => ({ ...prev, [q.id]: parseInt(e.target.value) }))}
                            className="w-full h-3 bg-slate-800 border border-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400 hover:accent-cyan-300 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                          />
                          <div className="flex justify-between items-center mt-3 text-slate-500 text-sm font-bold px-1">
                            <span>{q.min}</span>
                            <span>{q.max}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {q.options.map((opt, oi) => {
                            const isSelected = answers[q.id] === oi;
                            return (
                            <div
                              key={oi}
                              onClick={() => handleSelect(q.id, oi)}
                              className={`group flex items-center p-4 rounded-xl cursor-pointer transition-all duration-200 border ${
                                isSelected
                                  ? 'bg-cyan-900/40 border-cyan-500 shadow-md shadow-cyan-900/20'
                                  : 'bg-black/20 border-[#33333b] hover:border-slate-600 hover:bg-slate-800/40'
                              }`}
                            >
                              <div className={`w-5 h-5 flex-shrink-0 rounded-full border-2 mr-4 flex items-center justify-center transition-colors ${
                                isSelected ? 'border-cyan-400' : 'border-[#666677] group-hover:border-slate-400'
                              }`}>
                                {isSelected && <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full"></div>}
                              </div>
                              <span className={isSelected ? 'text-white font-medium' : 'text-slate-300 group-hover:text-slate-200'}>{opt}</span>
                            </div>
                          );
                        })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Progress & Submit */}
                <div className="mt-10 pt-6 border-t border-[#2d2d35]/80">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-slate-400 text-sm font-medium">
                      Progres: <span className="text-white">{Object.keys(answers).length}</span> / {currentPreTestQuestions.length}
                    </span>
                    <div className="flex gap-2">
                      {currentPreTestQuestions.map((q) => (
                        <div
                          key={q.id}
                          className={`w-8 h-1.5 rounded-full transition-colors duration-300 ${
                            answers[q.id] !== undefined ? 'bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]' : 'bg-[#33333b]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <button
                    onClick={handleSubmit}
                    disabled={!allAnswered}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                      allAnswered
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-900/40 scale-[1.02]'
                        : 'bg-slate-800/80 text-slate-500 cursor-not-allowed border border-slate-700/50'
                    }`}
                  >
                    {allAnswered ? 'Lanjutkan ke Simulasi' : 'Jawab semua pertanyaan untuk lanjut'}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Legal Modals */}
      <FooterModal 
        isOpen={activeModal === 'privacy'} 
        onClose={() => setActiveModal(null)} 
        title="Kebijakan Privasi CyberSafe Youth"
      >
        <p className="mb-4 text-sm text-slate-400">Terakhir Diperbarui: Maret 2026</p>
        <p className="mb-4">
          Kampanye "CyberSafe Youth" menghargai privasi Anda. Halaman ini menjelaskan bagaimana kami mengumpulkan dan menggunakan data Anda selama Anda mengakses website simulasi ini.
        </p>
        <ul className="list-disc pl-5 space-y-3 text-slate-300">
          <li><strong>Data yang Kami Kumpulkan:</strong> Kami mengumpulkan data secara anonim melalui Pre-Test dan Post-Test untuk mengukur perubahan pengetahuan audiens. Kami juga menggunakan Firebase Analytics untuk melacak analitik dasar (reach, durasi sesi, dan interaksi).</li>
          <li><strong>Penggunaan Data:</strong> Seluruh data yang dikumpulkan digunakan secara eksklusif untuk keperluan evaluasi akademik proyek ujian di Universitas Bunda Mulia. Kami tidak menggunakan data ini untuk keperluan komersial.</li>
          <li><strong>Anonimitas:</strong> Kami TIDAK meminta, mengumpulkan, atau melacak Informasi Identitas Pribadi (PII) seperti nama asli, alamat rumah, nomor telepon, atau alamat email Anda. Simulasi ini 100% anonim.</li>
          <li><strong>Penyimpanan Data:</strong> Data metrik disimpan secara aman dan hanya akan diakses oleh tim peneliti (Kelompok mahasiswa) dan dosen penilai selama periode evaluasi berlangsung.</li>
        </ul>
      </FooterModal>

      <FooterModal 
        isOpen={activeModal === 'terms'} 
        onClose={() => setActiveModal(null)} 
        title="Syarat dan Ketentuan Layanan"
      >
        <p className="mb-4 text-sm text-slate-400">Terakhir Diperbarui: Maret 2026</p>
        <p className="mb-4">
          Dengan mengakses dan menggunakan website simulasi "CyberSafe Youth", Anda menyetujui syarat dan ketentuan berikut:
        </p>
        <ul className="list-disc pl-5 space-y-3 text-slate-300">
          <li><strong>Tujuan Edukasi:</strong> Website ini adalah purwarupa kampanye edukasi yang dirancang oleh mahasiswa untuk memenuhi tugas akademik, bukan sebuah platform komersial.</li>
          <li><strong>Sifat Simulasi:</strong> Fitur "Grooming Simulator" adalah skenario fiktif yang dirancang semata-mata untuk tujuan edukasi. Anda berinteraksi dengan sistem terprogram, BUKAN dengan pengguna atau predator asli.</li>
          <li><strong>Bukan Pengganti Bantuan Profesional:</strong> Informasi dan panduan di website ini bersifat edukatif. Jika Anda atau seseorang yang Anda kenal sedang menghadapi bahaya nyata di dunia maya, segera hubungi otoritas terkait (seperti KPAI atau pihak kepolisian) melalui kontak darurat yang telah kami sediakan.</li>
          <li><strong>Batasan Tanggung Jawab:</strong> Tim pengembang tidak bertanggung jawab atas kerugian langsung maupun tidak langsung yang timbul dari penggunaan atau ketidakmampuan menggunakan website kampanye ini.</li>
        </ul>
      </FooterModal>

      <FooterModal 
        isOpen={activeModal === 'developer'} 
        onClose={() => setActiveModal(null)} 
      >
        <h2 className="text-2xl font-bold text-white mb-2">Dikembangkan Oleh: <br/>Kelompok 3 Cyberpsychology</h2>
        <h3 className="text-lg font-semibold text-slate-400 mb-6">Ujian Tengah Semester - Universitas Bunda Mulia</h3>
        <ul className="list-disc pl-5 space-y-2 text-slate-300">
          <li>32230100 - Marcelino Francisco</li>
          <li>32230119 - Kennedy Wang</li>
          <li>32230121 - Jonathan Wijaya</li>
          <li>32230146 - Nicholas Augustine</li>
          <li>32230164 - Claudio Rafael</li>
        </ul>
      </FooterModal>
    </div>
  );
}
