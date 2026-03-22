import React from 'react';

const actionableSteps = [
  {
    id: 1,
    title: "Amankan Bukti",
    description: "Screenshot seluruh percakapan aneh atau permintaan yang mencurigakan SEBELUM melakukan block atau report, sebagai bukti konkrit.",
    numberColor: "text-cyan-500/30 group-hover:text-cyan-400/50",
    borderColor: "border-cyan-500",
    icon: (
      <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    )
  },
  {
    id: 2,
    title: "Block & Report",
    description: "Gunakan fitur bawaan platform (Discord, Roblox, IG) untuk memblokir akun pelaku segera untuk menutup akses komunikasi instan.",
    numberColor: "text-red-500/30 group-hover:text-red-400/50",
    borderColor: "border-red-500",
    icon: (
      <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
    )
  },
  {
    id: 3,
    title: "Jangan Menyalahkan Diri",
    description: "Predator menggunakan teknik manipulasi psikologis tingkat tinggi. Ingat, kamu sama sekali tidak bersalah dalam situasi ini.",
    numberColor: "text-purple-500/30 group-hover:text-purple-400/50",
    borderColor: "border-purple-500",
    icon: (
      <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
    )
  },
  {
    id: 4,
    title: "Speak Up",
    description: "Segera ceritakan kepada orang tua, guru, kakak, atau orang dewasa yang kamu percaya. Jangan memendam ketakutan ini sendirian.",
    numberColor: "text-amber-500/30 group-hover:text-amber-400/50",
    borderColor: "border-amber-500",
    icon: (
      <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
    )
  }
];

export default function CaraLaporSection() {
  return (
    <section id="cara-lapor" className="py-24 px-6 relative z-10 bg-slate-900/40 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
            Tindakan Cepat: <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-500">Cara Memutus Akses Predator</span>
          </h2>
          <p className="text-slate-400 text-lg">Ikuti empat langkah krusial ini jika kamu menemukan tanda bahaya (red flags) dari seseorang di dunia maya.</p>
        </div>

        {/* Actionable Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {actionableSteps.map((step) => (
            <div key={step.id} className={`group bg-slate-800/40 rounded-2xl p-8 border-l-4 ${step.borderColor} border-t border-r border-b border-[#33333b] hover:bg-slate-800/60 transition-all duration-300 relative overflow-hidden flex items-start gap-6`}>
              
              {/* Background Large Number */}
              <div className={`absolute -right-4 -bottom-8 text-9xl font-black ${step.numberColor} transition-colors duration-300 pointer-events-none select-none z-0`}>
                {step.id}
              </div>

              {/* Icon */}
              <div className="relative z-10 w-16 h-16 rounded-xl bg-slate-900 flex-shrink-0 flex items-center justify-center border border-slate-700 shadow-md">
                {step.icon}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-300 text-lg leading-relaxed">{step.description}</p>
              </div>

            </div>
          ))}
        </div>

        {/* Emergency Box */}
        <div className="w-full bg-red-950/20 border-2 border-red-500/50 rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-red-900/10 hover:bg-red-900/20 transition-colors">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500/40 flex items-center justify-center flex-shrink-0 animate-pulse">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </div>
            <div>
              <h4 className="text-red-400 font-bold text-2xl mb-1">Butuh Bantuan Segera?</h4>
              <p className="text-slate-300 text-lg">Jangan ragu, ahlinya siap membantumu secara rahasia dan profesional.</p>
            </div>
          </div>
          <a href="tel:1500771" className="whitespace-nowrap px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold text-xl rounded-xl transition-all shadow-lg shadow-red-900/50 hover:-translate-y-1">
            Hubungi TePSA: 1500-771
          </a>
        </div>

      </div>
    </section>
  );
}
