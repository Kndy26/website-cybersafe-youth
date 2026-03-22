/**
 * WarningModal — Full-screen overlay showing psychological danger explanation.
 * Triggered when user picks a risky chat option.
 */
export default function WarningModal({ tactic, feedback, onDismiss }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="animate-modalIn w-full max-w-lg bg-[#2b2d31] rounded-2xl border border-[#ed4245]/30 shadow-2xl shadow-[#ed4245]/20 overflow-hidden">
        {/* Red top bar */}
        <div className="bg-gradient-to-r from-[#ed4245] to-[#a12d2f] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl animate-shake">
              🚨
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Peringatan!</h3>
              <p className="text-white/80 text-sm">Taktik: {tactic}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-5">
          <div className="bg-[#1e1f22] rounded-xl p-4 border border-[#3f4147]">
            {feedback.split('\n\n').map((paragraph, i) => (
              <p key={i} className={`text-sm leading-relaxed ${i > 0 ? 'mt-3' : ''} ${
                paragraph.startsWith('⚠️') || paragraph.startsWith('🚨')
                  ? 'text-[#ed4245] font-bold text-base'
                  : paragraph.startsWith('🧠')
                  ? 'text-[#00a8fc]'
                  : paragraph.startsWith('📞')
                  ? 'text-[#57f287]'
                  : 'text-[#dbdee1]'
              }`}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Dismiss button */}
        <div className="px-6 pb-6">
          <button
            onClick={onDismiss}
            className="w-full py-3.5 bg-[#5865f2] hover:bg-[#4752c4] text-white font-bold rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            ✅ Saya Mengerti — Lanjutkan
          </button>
        </div>
      </div>
    </div>
  );
}
