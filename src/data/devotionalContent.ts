export type SessionFlowItem = {
  label: string;
  targetId: string;
};

export type Verse = {
  reference: string;
  text: string;
};

export type ProcessStep = {
  key: string;
  title: string;
  subtitle: string;
  verse: Verse;
  explanation: string;
  practice: string;
};

export type DiscernmentItem = {
  title: string;
  description: string;
};

export type DiscussionQuestion = {
  question: string;
  leaderPrompt: string;
};

export type ChallengeDay = {
  day: string;
  title: string;
  action: string;
};

export type FacilitatorNotes = {
  estimatedDuration: string;
  openingQuestion: string;
  messageToDiscussionTransition: string;
  closingPrayerCue: string;
};

export const devotionalContent = {
  meta: {
    ministry: "Bahan Blesscomn IGNITE",
    month: "Mei 2026",
    theme: "Dipimpin Roh Kudus",
    focus: "Belajar Mendengar Suara Roh Kudus",
  },
  sessionFlow: [
    { label: "Opening", targetId: "opening" },
    { label: "Scripture", targetId: "scripture" },
    { label: "Message", targetId: "message" },
    { label: "Process", targetId: "process" },
    { label: "Discussion", targetId: "discussion" },
    { label: "Challenge", targetId: "challenge" },
    { label: "Closing Prayer", targetId: "closing" },
  ] satisfies SessionFlowItem[],
  hero: {
    title: "TUNE IN",
    subtitle: "Belajar Mendengar Suara Roh Kudus",
    label: "Bahan Blesscomn IGNITE - Mei 2026 - Dipimpin Roh Kudus",
    copy:
      "Di tengah dunia yang penuh suara, tidak semua suara perlu kita ikuti. Pertanyaannya bukan apakah Tuhan berbicara, tetapi apakah hati kita cukup tenang untuk mendengar.",
    primaryCta: "Mulai Renungan",
    secondaryCta: "Buka Pertanyaan Diskusi",
    signalStates: [
      {
        label: "Noise",
        title: "Too many voices",
        description: "Saat semua suara terasa penting, hati mudah kehilangan arah.",
      },
      {
        label: "Stillness",
        title: "Make room",
        description: "Keheningan memberi ruang untuk mengenali tuntunan Roh Kudus.",
      },
      {
        label: "Obey",
        title: "Walk the signal",
        description: "Suara Roh Kudus menjadi jelas saat kita berani taat.",
      },
    ],
  },
  opening: {
    eyebrow: "Opening",
    title: "Banyak Suara, Satu Arah",
    paragraphs: [
      "Anak muda hidup di tengah banyak suara: opini orang, ekspektasi keluarga, tekanan masa depan, media sosial, rasa takut gagal, overthinking, dan keinginan untuk diterima. Semua suara itu bisa sangat keras sampai suara Tuhan terasa jauh.",
      "Masalahnya sering bukan karena Tuhan berhenti berbicara, tetapi karena hati kita penuh sinyal lain. Kita bisa sibuk mencari jawaban, tetapi jarang memberi ruang untuk diam, mendengar, dan mengenali tuntunan Roh Kudus.",
      "Roh Kudus tidak selalu berbicara dengan cara yang dramatis. Sering kali Ia menuntun melalui firman, damai sejahtera, hikmat, teguran lembut, dan dorongan untuk taat.",
    ],
    keyMessage:
      "Di tengah banyak suara, kita belajar kembali kepada satu arah: suara Roh Kudus yang memimpin kita kepada kebenaran.",
    noiseBubbles: [
      "Takut gagal",
      "Harus diterima semua orang",
      "Overthinking",
      "Bandingkan diri",
      "Suara masa lalu",
      "Tekanan masa depan",
    ],
    revealText: "Be still. Listen again.",
  },
  scripture: {
    eyebrow: "Main Scripture",
    main: {
      reference: "Yohanes 16:13",
      text:
        "Tetapi apabila Ia datang, yaitu Roh Kebenaran, Ia akan memimpin kamu ke dalam seluruh kebenaran...",
    },
    explanation:
      "Yesus menyebut Roh Kudus sebagai Roh Kebenaran. Artinya, tuntunan Roh Kudus bukan sekadar perasaan rohani yang lewat, tetapi pimpinan yang membawa kita semakin dekat kepada kebenaran Tuhan.",
    supporting: [
      {
        reference: "Roma 8:14",
        text: "Semua orang, yang dipimpin Roh Allah, adalah anak Allah.",
      },
      {
        reference: "Yesaya 30:21",
        text: "Inilah jalan, berjalanlah mengikutinya...",
      },
      {
        reference: "Galatia 5:25",
        text:
          "Jikalau kita hidup oleh Roh, baiklah hidup kita juga dipimpin oleh Roh.",
      },
    ] satisfies Verse[],
  },
  coreMessage: {
    eyebrow: "Message",
    title: "Mendengar Suara Roh Kudus bukan soal volume, tetapi kepekaan.",
    intro:
      "Banyak orang berpikir suara Roh Kudus harus selalu spektakuler. Padahal dalam kehidupan sehari-hari, Roh Kudus sering menuntun dengan cara yang sederhana namun dalam.",
    points: [
      "Mengingatkan kita pada firman Tuhan.",
      "Memberi damai sejahtera saat kita mengambil keputusan yang benar.",
      "Menegur saat hati mulai menyimpang.",
      "Menguatkan saat kita takut melangkah.",
      "Mengarahkan kita untuk memilih ketaatan, bukan sekadar kenyamanan.",
    ],
    explanation:
      "Kepekaan rohani bertumbuh ketika kita terbiasa membawa pikiran, emosi, keputusan, dan kebiasaan kita ke hadapan Tuhan. Semakin sering kita mengenal karakter Tuhan melalui firman, semakin mudah kita membedakan mana suara yang memimpin kepada hidup dan mana suara yang menjauhkan kita dari Tuhan.",
    keyLine:
      "Roh Kudus bukan hanya hadir untuk membuat kita merasa rohani. Ia hadir untuk menuntun kita hidup benar.",
  },
  process: {
    eyebrow: "The Listening Process",
    title: "Pause. Filter. Align. Obey.",
    intro:
      "Mendengar Roh Kudus bukan formula instan. Ini adalah proses hati yang belajar berhenti, menguji, menyelaraskan diri dengan firman, lalu merespons dalam ketaatan.",
    steps: [
      {
        key: "01",
        title: "PAUSE",
        subtitle: "Berhenti dari kebisingan.",
        verse: {
          reference: "Mazmur 46:11",
          text: "Diamlah dan ketahuilah, bahwa Akulah Allah.",
        },
        explanation:
          "Kita sulit mendengar Tuhan jika hidup kita selalu penuh distraksi. Mendengar suara Roh Kudus sering dimulai dari keberanian untuk berhenti, diam, dan jujur di hadapan Tuhan.",
        practice:
          "Ambil beberapa menit tanpa notifikasi. Tarik napas, tenangkan pikiran, lalu katakan dengan sederhana: Roh Kudus, aku mau mendengar.",
      },
      {
        key: "02",
        title: "FILTER",
        subtitle: "Uji suara yang kita dengar.",
        verse: {
          reference: "1 Yohanes 4:1",
          text: "Janganlah percaya akan setiap roh, tetapi ujilah roh-roh itu...",
        },
        explanation:
          "Tidak semua dorongan berasal dari Tuhan. Suara Roh Kudus tidak akan bertentangan dengan firman Tuhan, tidak membawa kita pada dosa, dan tidak membuat kita semakin jauh dari Kristus.",
        practice:
          "Tanyakan: apakah dorongan ini selaras dengan firman, menghasilkan buah Roh, dan membawa aku semakin dekat kepada Yesus?",
      },
      {
        key: "03",
        title: "ALIGN",
        subtitle: "Selaraskan hati dengan Firman.",
        verse: {
          reference: "Yohanes 14:26",
          text:
            "Roh Kudus... akan mengajarkan segala sesuatu kepadamu dan akan mengingatkan kamu akan semua yang telah Kukatakan kepadamu.",
        },
        explanation:
          "Roh Kudus menuntun kita bukan dengan menggantikan firman, tetapi dengan menghidupkan firman dalam hati kita. Semakin kita mengenal firman, semakin peka kita membedakan tuntunan Tuhan.",
        practice:
          "Baca firman bukan hanya untuk mendapat informasi, tetapi untuk membiarkan hati dikoreksi dan diarahkan oleh Tuhan.",
      },
      {
        key: "04",
        title: "OBEY",
        subtitle: "Melangkah dalam ketaatan.",
        verse: {
          reference: "Galatia 5:25",
          text:
            "Jikalau kita hidup oleh Roh, baiklah hidup kita juga dipimpin oleh Roh.",
        },
        explanation:
          "Mendengar suara Roh Kudus tidak berhenti pada merasa tersentuh. Tuntunan Tuhan selalu mengarah pada respons: mengampuni, berubah, melangkah, berkata benar, menjauhi dosa, atau melakukan hal yang Tuhan taruh di hati kita.",
        practice:
          "Pilih satu langkah kecil yang bisa ditaati minggu ini. Kepekaan bertumbuh ketika respons kita bukan hanya mengerti, tetapi melakukan.",
      },
    ] satisfies ProcessStep[],
  },
  discernment: {
    eyebrow: "Signal vs Noise",
    title: "Bagaimana membedakan suara Roh Kudus?",
    intro:
      "Pembedaan rohani bukan tentang menebak-nebak suara di kepala. Kita belajar menguji arah, buah, dan keselarasan sebuah dorongan dengan firman Tuhan.",
    signalTitle: "Signal - suara yang menuntun dari Tuhan",
    noiseTitle: "Noise - suara yang perlu dipertanyakan",
    signal: [
      {
        title: "Selaras dengan Firman Tuhan",
        description: "Roh Kudus tidak akan menuntun kita melawan karakter dan kebenaran Tuhan.",
      },
      {
        title: "Membawa damai sejahtera yang benar",
        description: "Bukan sekadar nyaman, tetapi damai yang membuat kita berani melakukan yang benar.",
      },
      {
        title: "Mengarahkan pada kekudusan",
        description: "Tuntunan Tuhan membentuk hidup yang makin bersih, jujur, dan setia.",
      },
      {
        title: "Membentuk karakter Kristus",
        description: "Arahnya terlihat dari kasih, sukacita, damai sejahtera, kesabaran, dan penguasaan diri.",
      },
      {
        title: "Dapat diuji dalam komunitas sehat",
        description: "Doa, firman, dan pemimpin rohani yang dewasa menolong kita tidak berjalan sendirian.",
      },
    ] satisfies DiscernmentItem[],
    noise: [
      {
        title: "Mendorong dosa atau kompromi",
        description: "Dorongan yang menormalisasi dosa bukan tuntunan Roh Kudus.",
      },
      {
        title: "Membuat kita menjauh dari Tuhan",
        description: "Jika arahnya menjauhkan dari doa, firman, dan komunitas, suara itu perlu diuji.",
      },
      {
        title: "Menghasilkan ketakutan yang melumpuhkan",
        description: "Roh Kudus dapat menegur, tetapi tidak memimpin kita hidup dikuasai ketakutan.",
      },
      {
        title: "Membuat kita sombong, pahit, atau impulsif",
        description: "Suara yang membesarkan ego sering kali sedang menggeser hati dari ketaatan.",
      },
      {
        title: "Bertentangan dengan firman Tuhan",
        description: "Tidak ada tuntunan rohani yang lebih tinggi dari kebenaran firman.",
      },
    ] satisfies DiscernmentItem[],
  },
  illustration: {
    eyebrow: "Illustration",
    title: "Ilustrasi: Radio yang Tidak Di-tune",
    paragraphs: [
      "Bayangkan sebuah radio. Masalahnya bukan tidak ada siaran. Sinyalnya ada. Tetapi kalau frekuensinya tidak tepat, yang terdengar hanya noise.",
      "Sering kali Tuhan tidak diam. Hati kita yang belum di-tune.",
      "Ketika hati penuh distraksi, luka, dosa yang disimpan, atau kesibukan tanpa ruang hening, suara Roh Kudus menjadi sulit dikenali. Tetapi saat kita kembali ke firman, doa, kejujuran, dan ketaatan, hati kita mulai tune in lagi.",
    ],
    keyLine:
      "Kepekaan rohani bukan dibangun dari satu momen besar, tetapi dari kebiasaan kecil untuk terus kembali kepada Tuhan.",
    reveal: "Tuhan menuntun. Aku belajar mendengar.",
  },
  reflection: {
    buttonLabel: "Refleksi Pribadi",
    title: "Refleksi Pribadi",
    intro:
      "Ambil waktu sebentar. Jawab perlahan, bukan untuk terlihat rohani, tetapi untuk jujur di hadapan Tuhan.",
    questions: [
      "Suara apa yang paling sering menguasai pikiran saya akhir-akhir ini?",
      "Apakah saya lebih sering dipimpin oleh Roh Kudus, emosi, ketakutan, atau validasi orang lain?",
      "Kapan terakhir kali saya benar-benar diam dan memberi ruang untuk mendengar Tuhan?",
      "Apakah ada tuntunan Tuhan yang sudah saya dengar tetapi belum saya taati?",
      "Satu langkah ketaatan apa yang bisa saya lakukan minggu ini?",
    ],
  },
  discussion: {
    eyebrow: "Blesscomn Discussion",
    title: "Pertanyaan Diskusi Blesscomn",
    intro:
      "Gunakan pertanyaan ini untuk membuka percakapan yang jujur. Pemimpin tidak perlu mengejar jawaban yang terdengar sempurna; bantu setiap orang melihat area hidup yang sedang Tuhan sentuh.",
    questions: [
      {
        question:
          "Menurut kamu, kenapa anak muda sering sulit membedakan suara Tuhan dengan suara pikiran sendiri?",
        leaderPrompt:
          "Arahkan peserta untuk menyebut contoh nyata seperti overthinking, luka, kebiasaan membandingkan diri, atau kurang mengenal firman.",
      },
      {
        question:
          "Apa contoh noise yang paling sering mengganggu kepekaan rohani kita?",
        leaderPrompt:
          "Dorong jawaban spesifik dari kehidupan sehari-hari, bukan hanya jawaban umum seperti media sosial.",
      },
      {
        question:
          "Pernahkah kamu merasa Roh Kudus menegur, mengingatkan, atau mengarahkan kamu? Bagaimana kamu merespons?",
        leaderPrompt:
          "Jaga suasana tetap aman. Tidak semua orang harus membagikan pengalaman yang terlalu pribadi.",
      },
      {
        question:
          "Bagaimana komunitas rohani bisa membantu kita menguji dan memahami tuntunan Tuhan?",
        leaderPrompt:
          "Tekankan pentingnya doa, firman, keterbukaan, dan koreksi yang penuh kasih.",
      },
      {
        question:
          "Apa satu area hidup yang perlu kamu serahkan agar lebih mudah dipimpin Roh Kudus?",
        leaderPrompt:
          "Bawa diskusi menuju respons praktis, bukan hanya insight.",
      },
    ] satisfies DiscussionQuestion[],
  },
  challenge: {
    eyebrow: "Practice",
    title: "7-Day Tune In Challenge",
    intro:
      "Kepekaan rohani bertumbuh lewat kebiasaan kecil yang konsisten. Tantangan ini sederhana, tetapi dapat membantu kita memberi ruang untuk mendengar dan menaati Tuhan.",
    days: [
      {
        day: "Day 1",
        title: "Diam tanpa distraksi",
        action: "Ambil 5 menit untuk diam tanpa notifikasi dan serahkan isi pikiran kepada Tuhan.",
      },
      {
        day: "Day 2",
        title: "Baca Yohanes 16:13",
        action: "Tulis satu insight tentang Roh Kudus sebagai Roh Kebenaran.",
      },
      {
        day: "Day 3",
        title: "Doakan keputusan",
        action: "Bawa satu keputusan yang sedang kamu hadapi dalam doa yang jujur.",
      },
      {
        day: "Day 4",
        title: "Uji dengan Firman",
        action: "Tanyakan: apakah pilihan ini selaras dengan firman Tuhan?",
      },
      {
        day: "Day 5",
        title: "Bereskan satu area",
        action: "Minta Roh Kudus menunjukkan satu hal yang perlu dibereskan.",
      },
      {
        day: "Day 6",
        title: "Taat dalam hal kecil",
        action: "Lakukan satu hal sederhana yang Tuhan ingatkan.",
      },
      {
        day: "Day 7",
        title: "Ceritakan prosesmu",
        action: "Bagikan prosesmu ke satu teman rohani atau pemimpin Blesscomn.",
      },
    ] satisfies ChallengeDay[],
  },
  facilitatorNotes: {
    title: "Leader Tips",
    estimatedDuration:
      "45-60 menit. Opening 5 menit, Scripture 8 menit, Message dan Process 15-20 menit, Discussion 15-20 menit, Challenge dan Closing Prayer 5-7 menit.",
    openingQuestion:
      "Kalau hidup kamu minggu ini diibaratkan seperti radio, lebih banyak terdengar sinyal yang jelas atau noise? Kenapa?",
    messageToDiscussionTransition:
      "Setelah menjelaskan Pause, Filter, Align, dan Obey, ajak peserta memilih satu langkah yang paling mereka butuhkan minggu ini. Lalu masuk ke pertanyaan diskusi dari pengalaman mereka, bukan dari teori.",
    closingPrayerCue:
      "Ajak peserta hening 30 detik. Minta mereka menyerahkan satu noise kepada Tuhan dan menyebut satu langkah ketaatan yang ingin dilakukan minggu ini.",
  } satisfies FacilitatorNotes & { title: string },
  closing: {
    eyebrow: "Closing Prayer",
    title: "Dipimpin Roh Kudus dimulai dari hati yang mau mendengar.",
    paragraphs: [
      "Tuhan tidak hanya memanggil kita untuk percaya kepada-Nya, tetapi juga berjalan bersama-Nya. Roh Kudus diberikan bukan sebagai konsep, tetapi sebagai Penolong, Penghibur, Pengajar, dan Penuntun.",
      "Di tengah banyaknya suara dunia, kita tidak perlu berjalan dalam kebingungan. Kita bisa belajar berhenti, menyaring, menyelaraskan hati dengan firman, dan taat.",
    ],
    punchline:
      "Noise will always be loud. But the Spirit leads those who are willing to listen.",
    prayer:
      "Roh Kudus, ajar aku mendengar suara-Mu. Tenangkan hatiku dari kebisingan, selaraskan pikiranku dengan firman-Mu, dan beri aku keberanian untuk taat pada tuntunan-Mu. Amin.",
  },
  share: {
    title: "Bagikan ke teman komsel",
    summary:
      "Tuhan tidak selalu berbicara dengan cara yang dramatis. Sering kali Roh Kudus menuntun lewat firman, damai sejahtera, teguran lembut, dan keberanian untuk taat. Di tengah banyaknya suara dunia, kita belajar untuk pause, filter, align, dan obey.",
    buttonLabel: "Copy Summary",
    copiedLabel: "Copied",
  },
};
