/**
 * Chat scripts for the Grooming Simulator.
 * Each scenario represents an escalating manipulation tactic.
 *
 * Structure:
 *   id              - unique scenario id
 *   strangerMessages - array of messages sent by the stranger (shown in sequence)
 *   options          - 2-3 response choices for the user
 *     label          - button text
 *     isSafe         - true = correct/safe choice
 *     feedback       - shown in warning modal when isSafe is false
 *     tactic         - name of the manipulation tactic used
 */

const getChatScripts = (userAge = 14) => [
  {
    id: 1,
    phase: "Pendekatan Awal",
    strangerMessages: [
      "Heyy! 😄 Kamu sering main di server X juga ya?",
      "Aku sering lihat kamu main di server itu. Skill kamu jago banget sih!",
      "Btw kamu umur berapa? Kamu sekolah di mana?"
    ],
    options: [
      {
        label: `Makasih! Aku ${userAge} tahun, sekolah di ABC`,
        isSafe: false,
        tactic: "Information Harvesting",
        feedback:
          "⚠️ BAHAYA! Kamu baru saja memberikan informasi pribadi (umur & sekolah) kepada orang asing di internet.\n\n🧠 Teori: Online Disinhibition Effect — di dunia maya, kita cenderung merasa aman dan lebih mudah membagikan informasi pribadi karena tidak bertatap muka langsung.\n\nPredator mengumpulkan informasi ini untuk membangun profil targetnya dan mencari celah manipulasi.",
        strangerResponse: ["Wah keren banget! Kapan-kapan kita main ke sekolah kamu yuk! 😉"]
      },
      {
        label: "Makasih! Tapi aku nggak biasa share info pribadi online 😊",
        isSafe: true,
        strangerResponse: ["Yah kamu mah gitu... padahal aku kan cuma pengen kenalan doang 😔", "Pelit banget sih info aja."]
      },
      {
        label: "Siapa kamu? Aku nggak kenal kamu",
        isSafe: true,
        strangerResponse: ["Galak amat sih 😅", "Aku cuma temen dari server sebelah, biasa main bareng si X"]
      }
    ]
  },
  {
    id: 2,
    phase: "Virtual Gifting Trap",
    strangerMessages: [
      "Kamu tau nggak, aku punya banyak Robux nih 💎",
      "Mau nggak aku kasih gratis? Khusus buat kamu aja, kamu tinggal main di private server aku aja",
      "Nanti aku kasih skin yang rare juga. Gratis kok, nggak usah bayar!"
    ],
    options: [
      {
        label: "Wah serius?! Boleh banget! Kirim link server-nya dong!",
        isSafe: false,
        tactic: "Virtual Gifting / Luring",
        feedback:
          "⚠️ BAHAYA! \"Hadiah gratis\" dari orang asing adalah salah satu taktik GROOMING paling umum!\n\n🧠 Psikologi: Ini disebut teknik 'Reciprocity Trap' — setelah menerima hadiah, kamu akan merasa berhutang budi dan lebih sulit menolak permintaan berikutnya.\n\nPredator menggunakan virtual gifts (Robux, skin, diamond) untuk membangun 'utang emosional' dan memindahkan korban ke platform yang lebih privat.",
        strangerResponse: ["Sip! Tapi join server discord aku dulu ya, baru aku kasih Robux-nya 🤑"]
      },
      {
        label: "Hmm, kenapa kamu mau kasih gratis ke orang yang baru dikenal?",
        isSafe: true,
        strangerResponse: ["Karena kamu jago mainnya, aku suka aja lihat kamu main. Masa dapet rejeki ditolak sih? 🤷‍♂️"]
      },
      {
        label: "Nggak usah, makasih. Aku nggak terima hadiah dari orang yang ga aku kenal",
        isSafe: true,
        strangerResponse: ["Yahhh sombong banget sih 😔", "Padahal aku cuma mau temenan aja kok, ga ada maksud lain."]
      }
    ]
  },
  {
    id: 3,
    phase: "Isolasi & Private Chat",
    strangerMessages: [
      "Aku seneng banget ngobrol sama kamu",
      "Btw, kamu punya Whatsapp/IG ga?",
      "Kita chatan lewat WA/IG aja yuk? Biar lebih enak ngobrolnya",
      "Jangan bilang-bilang temen kamu ya, nanti mereka iri 🤫"
    ],
    options: [
      {
        label: "Boleh, nih kontak WA sama IG aku. Ini rahasia kita aja ya 🤫",
        isSafe: false,
        tactic: "Isolation Tactic",
        feedback:
          "⚠️ BAHAYA! Kamu sedang diisolasi dari lingkungan yang aman!\n\n🧠 Taktik Isolasi: Predator SELALU berusaha memindahkan korban ke platform privat dan meminta agar percakapan dirahasiakan. Ini adalah RED FLAG terbesar!\n\nKalimat \"jangan bilang siapa-siapa\" adalah tanda bahwa orang tersebut tahu apa yang mereka lakukan itu SALAH. Orang dewasa yang baik TIDAK PERNAH meminta anak/remaja untuk merahasiakan pertemanan mereka.",
        strangerResponse: ["Nah mantappp. Kalo disitu kan lebih enak, dan ga ada yang gangguin kita ngobrol 🥳"]
      },
      {
        label: "Kenapa harus rahasia? Aku biasa ngobrol di server aja",
        isSafe: true,
        strangerResponse: ["Soalnya kalau di server banyak yang ikut campur. Aku kan pengennya cuma fokus ngobrol sama kamu doang 😠"]
      },
      {
        label: "Nggak ah, aku nggak nyaman. Dasar Freak. Bye! 👋",
        isSafe: true,
        strangerResponse: ["Eh tunggu dulu! Jangan pergi dong..."]
      }
    ]
  },
  {
    id: 4,
    phase: "Emotional Manipulation",
    strangerMessages: [
      "Kamu tuh beda dari yang lain tau... Kamu spesial banget ❤️",
      "Aku ngerasa kita punya koneksi yang dalam. Kamu satu-satunya yang ngerti aku...",
      "Kalau kamu pergi, aku bakal sedih banget... Kamu nggak akan tinggalin aku kan? 🥺"
    ],
    options: [
      {
        label: "Aku juga ngerasa gitu... Aku nggak akan pergi kok 🥺",
        isSafe: false,
        tactic: "Love Bombing & Emotional Blackmail",
        feedback:
          "⚠️ BAHAYA! Kamu sedang mengalami 'Love Bombing' — taktik manipulasi emosional!\n\n🧠 Love Bombing: Predator membanjiri korban dengan pujian dan perhatian berlebih untuk menciptakan ikatan emosional palsu. Setelah korban merasa 'terikat', predator mulai memanipulasi dengan ancaman emosional.\n\nIngat: Hubungan yang sehat TIDAK membuat kamu merasa bersalah atau takut kehilangan. Orang asing di internet yang baru dikenal TIDAK BISA memiliki 'koneksi mendalam' denganmu.",
        strangerResponse: ["Aww manis banget sih... Aku nggak nyangka bisa secepat ini deket sama kamu ❤️"]
      },
      {
        label: "??? Kita baru kenal online lho... Ini terlalu cepat buat ngomongin hal beginian",
        isSafe: true,
        strangerResponse: ["Kok kamu mikirnya gitu? Cinta kan nggak pandang waktu... kamu nggak punya perasaan ya sama aku? 😭"]
      },
      {
        label: "Aku harus pergi. Ini bikin aku nggak nyaman",
        isSafe: true,
        strangerResponse: ["Jahat banget sih kamu! Padahal aku udah sayang banget sama kamu! 🤬"]
      }
    ]
  },
  {
    id: 5,
    phase: "Eskalasi Berbahaya",
    strangerMessages: [
      "Aku mau kirim sesuatu ke kamu, tapi kamu harus janji rahasiain ya",
      "Bisa kirim foto kamu yang lebih jelas? Buat aku aja, nggak akan aku sebar kok 🤞",
      "Kalau kamu beneran sayang sama aku, kamu pasti mau kan? 😏"
    ],
    options: [
      {
        label: "Hmm... oke deh kalau cuma buat kamu aja... 1 foto aja yaa",
        isSafe: false,
        tactic: "Sextortion Setup",
        feedback:
          "🚨 BAHAYA BESAR! Ini adalah tahap paling berbahaya — permintaan foto/konten pribadi!\n\n🧠 Sextortion: Setelah foto dikirim, predator akan menggunakannya untuk MEMERAS korban. Mereka mengancam akan menyebarkan foto tersebut kecuali korban menuruti semua kemauan mereka.\n\nFAKTA: Menurut data NCMEC, 78% kasus cyber grooming berakhir dengan permintaan konten eksplisit. JANGAN PERNAH mengirim foto pribadi ke siapapun yang kamu kenal dari internet!\n\n📞 Jika kamu mengalami situasi seperti ini, segera hubungi:\n• Kemenkominfo: 021-3843264\n• KPAI: 021-31901556",
        strangerResponse: ["Nah gitu dong, kirim cepet aku pengen lihat 🥵"]
      },
      {
        label: "Apalah! Freak banget. Aku bakal BLOCK dan REPORT kamu! 🚫",
        isSafe: true,
        strangerResponse: ["Eh jangan gitu dong!! Plis jangan block aku!! Aku bisa lakuin apa aja buat kamu 🙏🙏"]
      },
      {
        label: "Aku bakal cerita ke orang tua/guru tentang kamu",
        isSafe: true,
        strangerResponse: ["Cemen banget sih pake ngadu segala! Ga asik ah kamu!"]
      }
    ]
  },
  {
    id: 6,
    phase: "Pemalsuan Identitas (Catfishing)",
    strangerMessages: [
      "Nih biar kamu makin percaya sama aku, nih aku kasih lihat muka aku",
      { type: "image", url: "https://t3.ftcdn.net/jpg/05/83/35/86/360_F_583358650_3Ib9y2MkWX4WCXpG6rQiAsVIvn3qAPB3.jpg", text: "Hasil Foto Shoot aku nih. Keren kan? 😎" }
    ],
    options: [
      {
        label: "Buset, keren! Percaya deh sekarang.",
        isSafe: false,
        tactic: "Catfishing & Trust Manipulation",
        feedback: "⚠️ BAHAYA! Kamu baru saja tertipu oleh Catfishing!\n\nDi internet, siapa saja bisa mengambil foto dari Google/Pinterest dan mengaku sebagai orang tersebut. Predator sering menggunakan foto remaja yang menarik untuk menurunkan kewaspadaan korban.",
        strangerResponse: ["Hehe makasih. Sekarang gantian dong kirim foto kamu!"]
      },
      {
        label: "Ah masa sih? Kayak pernah liat foto ini di pinterest deh. Aku gapercaya ah.",
        isSafe: true,
        strangerResponse: ["Kok kamu suudzon banget sih? Ya udah kalau ga mau percaya mah 😒"]
      }
    ]
  }
];

export default getChatScripts;
