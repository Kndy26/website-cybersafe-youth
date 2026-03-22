import { useState, useMemo } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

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

const feedbackQuestions = [
  {
    id: 'self_assessment',
    type: 'multiple-choice',
    question: "Apakah kamu merasa lebih siap mengenali jebakan predator online setelah mencoba simulasi ini?",
    options: ["Sangat Siap", "Cukup Siap", "Tidak Berubah"]
  },
  {
    id: 'essay_feedback',
    type: 'textarea',
    question: "Apa satu hal baru yang kamu pelajari dari simulasi ini? (Tuliskan kesan atau pesan singkatmu)",
    placeholder: "Ketik jawabanmu di sini..."
  }
];

const currentPostTestQuestions = [...knowledgeQuestions, ...feedbackQuestions];

export default function ExitPage({ preTestData, simulationData, onPostTestComplete, postTestAnswers, onRestartSimulation, onGoHome, isCompleted }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(
    !!postTestAnswers || isCompleted || localStorage.getItem('hasCompletedCyberTest') === 'true'
  );

  const allAnswered = useMemo(
    () => currentPostTestQuestions.every((q) => {
      const ans = answers[q.id];
      if (ans === undefined) return false;
      if (typeof ans === 'string' && ans.trim() === '') return false;
      return true;
    }),
    [answers]
  );

  const handleSelect = (qId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
  };

  const handleSubmit = async () => {
    if (allAnswered) {
      try {
        const finalData = {
          preTest: preTestData || {},
          simulation: simulationData || [],
          postTest: answers,
          timestamp: new Date()
        };
        await addDoc(collection(db, "campaignResults"), finalData);
        
        localStorage.setItem('hasCompletedCyberTest', 'true');
        onPostTestComplete(answers);
        setSubmitted(true);
      } catch (error) {
        console.error("Error saving document to Firestore: ", error);
        // Fallback for user experience
        localStorage.setItem('hasCompletedCyberTest', 'true');
        onPostTestComplete(answers);
        setSubmitted(true);
      }
    }
  };

  /* --- Stats from simulator --- */
  const safeCount = (simulationData || []).filter((r) => r.choseSafe).length;
  const riskyCount = (simulationData || []).filter((r) => !r.choseSafe).length;
  const totalScenarios = (simulationData || []).length;
  const scorePercent = totalScenarios > 0 ? Math.round((safeCount / totalScenarios) * 100) : 0;

  const getScoreMessage = () => {
    if (scorePercent === 100) return { text: "Sempurna! Tingkat kewaspadaanmu sangat tinggi! 🏆", color: "text-emerald-400" };
    if (scorePercent >= 60) return { text: "Bagus! Kamu cukup waspada, sedikit lagi jadi ahli keamanan. 💪", color: "text-amber-400" };
    return { text: "Perlu berlatih lagi. Jangan mudah percaya di internet! 🚨", color: "text-rose-400" };
  };

  const scoreMsg = getScoreMessage();

  return (
    <div className="min-h-screen w-full bg-[#0b0c10] text-slate-200 relative overflow-x-hidden font-sans selection:bg-cyan-500/30">
      
      {/* Global Background Accents (Cyber-Safety Theme) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#0b0c10] to-[#0b0c10]"></div>
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-cyan-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-indigo-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-24 px-6 sm:px-8">
        <div className="max-w-3xl w-full mx-auto space-y-16">

          {/* ===== Empowerment Hero Centered ===== */}
          <section className="text-center relative py-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 animate-fadeIn flex flex-col items-center">
              <div className="text-6xl mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">🛡️</div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-xl text-balance">
                Kamu <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Lebih Tangguh</span> <br className="hidden sm:block" /> dari yang Kamu Kira
              </h1>
              <p className="text-center mx-auto max-w-2xl text-slate-300 text-xl leading-relaxed text-pretty">
                Selamat karena telah menyelesaikan simulasi. Kini kamu tahu cara mengenali predator dan melindungi diri serta teman-temanmu secara mandiri.
              </p>
            </div>
          </section>

          {/* ===== Post-Test Form Centered ===== */}
          {!submitted && (
            <section className="w-full max-w-2xl mx-auto animate-slideUp">
              <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/60 rounded-3xl p-10 shadow-[0_0_30px_rgba(0,0,0,0.3)] space-y-8 relative overflow-hidden">
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5 pb-8 border-b border-slate-700/50">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex flex-shrink-0 items-center justify-center text-2xl shadow-inner">
                    📝
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Post-Test</h2>
                    <p className="text-slate-400 text-base">Uji pemahamanmu setelah simulasi</p>
                  </div>
                </div>

                <div className="space-y-8">
                  {currentPostTestQuestions.map((q, qi) => (
                    <div key={q.id} className="animate-fadeIn" style={{ animationDelay: `${qi * 0.1}s` }}>
                      <p className="text-slate-200 font-semibold mb-4 leading-relaxed text-lg">
                        <span className="text-emerald-400 font-bold mr-3">{qi + 1}.</span>
                        {q.question}
                      </p>
                      {q.type === 'textarea' ? (
                        <textarea
                          className="w-full bg-slate-950/50 border border-slate-600 rounded-2xl p-5 text-slate-300 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-y min-h-[140px]"
                          placeholder={q.placeholder}
                          value={answers[q.id] || ''}
                          onChange={(e) => setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                        />
                      ) : (
                        <div className="space-y-4">
                          {q.options?.map((opt, oi) => {
                            const isSelected = answers[q.id] === oi;
                            return (
                              <div
                                key={oi}
                                onClick={() => handleSelect(q.id, oi)}
                                className={`group flex items-center p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                                  isSelected
                                    ? 'bg-emerald-600/20 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)] text-white'
                                    : 'bg-slate-950/40 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-500'
                                }`}
                              >
                                <div className={`w-6 h-6 flex-shrink-0 rounded-full border-2 mr-5 flex items-center justify-center transition-colors ${
                                  isSelected ? 'border-emerald-400 bg-emerald-500/20' : 'border-slate-500 group-hover:border-slate-400'
                                }`}>
                                  {isSelected && <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>}
                                </div>
                                <span className={isSelected ? 'font-bold' : 'font-medium group-hover:text-slate-200'}>{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-slate-700/50">
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-slate-400 text-base font-medium">
                      Progres: <strong className="text-white">{Object.keys(answers).filter(k => answers[k] !== undefined && answers[k] !== '').length}</strong> / {currentPostTestQuestions.length}
                    </span>
                    <div className="flex gap-2">
                      {currentPostTestQuestions.map((q) => (
                        <div
                          key={q.id}
                          className={`w-10 h-2 rounded-full transition-colors duration-500 ${
                            answers[q.id] !== undefined && answers[q.id] !== '' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={handleSubmit}
                    disabled={!allAnswered}
                    className={`group relative w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 flex items-center justify-center gap-3 ${
                      allAnswered
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)]'
                        : 'bg-slate-800/80 text-slate-500 cursor-not-allowed border border-slate-700'
                    }`}
                  >
                    {allAnswered ? (
                      <>
                        Lihat Hasil Interaksi <span className="text-2xl group-hover:scale-110 transition-transform">📊</span>
                      </>
                    ) : (
                      'Jawab semua pertanyaan untuk lanjut'
                    )}
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* ===== Results Summary Dashboard Card ===== */}
          {submitted && (
            <section className="w-full max-w-3xl mx-auto animate-slideUp">
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/60 rounded-[2.5rem] p-8 sm:p-12 shadow-[0_0_50px_rgba(0,0,0,0.4)] relative overflow-hidden">
                {/* Decorative glow behind the report card internals */}
                <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
                
                <div className="relative z-10 space-y-10">
                  <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white flex flex-col sm:flex-row items-center justify-center gap-4 drop-shadow-md">
                      <span className="text-5xl drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">📊</span> Rapor Simulator Cyber
                    </h2>
                  </div>

                  {/* Score Circle at Top/Center */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="relative w-48 h-48 mb-8 drop-shadow-[0_0_20px_rgba(0,0,0,0.3)]">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="50" fill="transparent" stroke="#1e293b" strokeWidth="12" />
                        <circle
                          cx="60" cy="60" r="50" fill="transparent"
                          stroke={scorePercent === 100 ? '#10b981' : scorePercent >= 60 ? '#f59e0b' : '#ef4444'}
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeDasharray={`${scorePercent * 3.14} 314`}
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-5xl font-black text-white drop-shadow-md">{scorePercent}%</span>
                        <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">Skor Aman</span>
                      </div>
                    </div>
                    <p className={`${scoreMsg.color} font-bold text-center text-xl max-w-lg bg-slate-950/60 px-8 py-4 rounded-3xl border border-slate-700/50 shadow-xl backdrop-blur-sm`}>
                      {scoreMsg.text}
                    </p>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-2 gap-6 sm:gap-8">
                    <div className="bg-emerald-950/30 rounded-3xl p-6 sm:p-8 text-center border border-emerald-900/50 shadow-inner backdrop-blur-sm">
                      <p className="text-5xl font-black text-emerald-400 mb-3 drop-shadow-md">{safeCount}</p>
                      <p className="text-emerald-500/80 text-sm font-bold uppercase tracking-widest">Pilihan Aman</p>
                    </div>
                    <div className="bg-red-950/30 rounded-3xl p-6 sm:p-8 text-center border border-red-900/50 shadow-inner backdrop-blur-sm">
                      <p className="text-5xl font-black text-rose-400 mb-3 drop-shadow-md">{riskyCount}</p>
                      <p className="text-rose-500/80 text-sm font-bold uppercase tracking-widest">Pilihan Berisiko</p>
                    </div>
                  </div>

                  {/* Detailed Results with Alternating BG and Right-Aligned Labels */}
                  <div className="bg-slate-950/60 rounded-3xl border border-slate-700/60 overflow-hidden shadow-2xl backdrop-blur-sm">
                    <div className="bg-slate-900/80 px-8 py-5 border-b border-slate-700/60">
                      <h3 className="text-white font-bold tracking-wider text-lg">Rincian Per Skenario</h3>
                    </div>
                    <div className="divide-y divide-slate-700/50 flex flex-col">
                      {(simulationData || []).map((r, i) => (
                        <div
                          key={i}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-8 py-6 even:bg-slate-800/20 odd:bg-transparent hover:bg-slate-800/40 transition-colors group cursor-default"
                        >
                          <div className="flex-1 min-w-0 pr-4">
                            <p className="text-slate-200 text-base font-bold mb-2 group-hover:text-white transition-colors">{i+1}. {r.phase}</p>
                            <p className="text-slate-400 text-sm italic border-l-2 border-slate-600 pl-4 leading-relaxed line-clamp-2 sm:line-clamp-none">"{r.chosenLabel}"</p>
                          </div>
                          
                          {/* Right Aligned Badge */}
                          <div className="flex-shrink-0 flex sm:justify-end mt-2 sm:mt-0">
                            <span className={`inline-flex items-center justify-center font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl min-w-[100px] shadow-sm ${
                              r.choseSafe
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                            }`}>
                              {r.choseSafe ? 'AMAN ✅' : 'RISIKO ❌'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Closing & Restart */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-10 border-t border-slate-700/60">
                     <button
                       onClick={onRestartSimulation}
                       className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:-translate-y-1 text-lg"
                     >
                       <span className="text-xl">🔄</span> Coba Skenario Lain
                     </button>
                     <button
                       onClick={onGoHome}
                       className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-800/50 border border-slate-600 hover:border-slate-400 hover:bg-slate-800 text-slate-300 font-bold rounded-xl transition-all duration-300 hover:-translate-y-1 hover:text-white text-lg backdrop-blur-sm"
                     >
                       <span className="text-xl">🏠</span> Kembali ke Beranda
                     </button>
                  </div>
                </div>
              </div>
            </section>
          )}

        </div>
      </div>
    </div>
  );
}
