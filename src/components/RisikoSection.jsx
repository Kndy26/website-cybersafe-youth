import React from 'react';

const groomingStages = [
  {
    id: 1,
    title: "Pendekatan (Trust Building)",
    description: "Mencari kesamaan hobi (game/anime) dan memberikan pujian berlebih (love bombing).",
    icon: (
      <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" /></svg>
    ),
    color: "from-emerald-500/20 to-emerald-500/0",
    borderColor: "border-emerald-500/30"
  },
  {
    id: 2,
    title: "Isolasi (Isolation)",
    description: "Mengajak pindah dari obrolan publik/grup ke Private Chat (DM) agar tidak diawasi.",
    icon: (
      <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
    ),
    color: "from-blue-500/20 to-blue-500/0",
    borderColor: "border-blue-500/30"
  },
  {
    id: 3,
    title: "Ketergantungan (Dependency)",
    description: "Memberikan hadiah virtual (Robux/Skin) gratis untuk membangun \"utang budi\" emosional.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>
    ),
    color: "from-purple-500/20 to-purple-500/0",
    borderColor: "border-purple-500/30"
  },
  {
    id: 4,
    title: "Eksploitasi (Exploitation)",
    description: "Meminta foto, informasi pribadi, atau memaksa merahasiakan pertemanan dengan ancaman.",
    icon: (
      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
    ),
    color: "from-red-500/20 to-red-500/0",
    borderColor: "border-red-500/30"
  }
];

export default function RisikoSection() {
  return (
    <section id="risiko" className="py-24 px-6 relative z-10 bg-[#0b0c10] border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
            Kenali Polanya: Tahapan <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Manipulasi Digital</span>
          </h2>
          <p className="text-slate-400 text-lg">Predator tidak langsung menyerang. Mereka menggunakan taktik psikologis (Grooming) yang sangat halus. Waspadai keempat tahap ini sedini mungkin.</p>
        </div>

        {/* Vertical Timeline / Zig-zag Layout */}
        <div className="relative w-full max-w-5xl mx-auto">
          {/* Vertical Line Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500/50 via-indigo-500/50 to-purple-500/50 -translate-x-1/2 rounded-full"></div>
          
          <div className="space-y-12 md:space-y-24">
            {groomingStages.map((stage, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={stage.id} className={`relative flex flex-col md:flex-row items-center justify-between ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Node (Circle in middle) */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-slate-900 border-4 border-slate-800 z-10 items-center justify-center font-bold text-slate-300 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                    {stage.id}
                  </div>

                  {/* Empty space for connecting zig-zag layout desktop */}
                  <div className="hidden md:block w-[45%]"></div>

                  {/* Card Content */}
                  <div className={`w-full md:w-[45%] relative group`}>
                    <div className={`
                      bg-slate-900/60 border border-slate-800 p-8 rounded-2xl backdrop-blur-sm 
                      transition-all duration-300 hover:-translate-y-2
                      hover:shadow-[0_0_15px_rgba(56,189,248,0.2)] hover:border-slate-600
                    `}>
                      {/* Decorative Gradient Background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${stage.color} opacity-50 rounded-2xl pointer-events-none`}></div>
                      
                      <div className="relative z-10 flex flex-col items-start">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-slate-950 border ${stage.borderColor} mb-6 shadow-lg`}>
                          {stage.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                          <span className="md:hidden text-slate-500 text-lg">0{stage.id}.</span>
                          {stage.title}
                        </h3>
                        <p className="text-slate-300 leading-relaxed text-lg">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
