export interface LearnObjective {
  text: string;
  textEn: string;
}

export interface LearnSection {
  h: string;
  hEn: string;
  p: string[];
  pEn: string[];
}

export interface LearnFaq {
  q: string;
  a: string;
  qEn: string;
  aEn: string;
}

export interface LearnLesson {
  slug: string;
  theme: string;
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  minutes: number;
  minutesEn: number;
  level: string;
  levelEn: string;
  objectives: LearnObjective[];
  objectivesEn: LearnObjective[];
  sections: LearnSection[];
  takeaways: string[];
  takeawaysEn: string[];
  danger: string;
  dangerEn: string;
  faqs: LearnFaq[];
  sources: string[];
}

export interface LearnTheme {
  slug: string;
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  icon: string;
  lessons: LearnLesson[];
}

export const learnThemes: LearnTheme[] = [
  {
    slug: "daur-kehamilan",
    title: "Daur Kehamilan dan Kesuburan",
    titleEn: "Pregnancy Cycle and Fertility",
    desc: "Cek ritme haid, hitung masa subur, dan susun persiapan sebelum kehamilan.",
    descEn: "Track your cycle rhythm, fertile window, and readiness before pregnancy.",
    icon: "lucide:calendar-heart",
    lessons: [
      {
        slug: "siklus-haid-masa-subur",
        theme: "daur-kehamilan",
        title: "Siklus Haid, Ovulasi, dan Masa Subur",
        titleEn: "Menstrual Cycle, Ovulation, and Fertile Window",
        desc: "Cara menghitung haid, ovulasi, dan masa subur dari catatan siklus.",
        descEn: "How to read your period, ovulation, and fertile window from cycle notes.",
        minutes: 8,
        minutesEn: 8,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui cara menghitung siklus haid dari hari pertama haid.", textEn: "Knowing how to count the menstrual cycle from the first day of bleeding." },
          { text: "Mengetahui ovulasi dan masa subur yang tepat dalam satu siklus.", textEn: "Knowing the right timing of ovulation and the fertile window in one cycle." },
          { text: "Mengetahui batas metode kalender sebagai alat kontrasepsi.", textEn: "Knowing the limits of the calendar method as a contraceptive tool." },
        ],
        objectivesEn: [
          { text: "Knowing how to count the menstrual cycle from the first day of bleeding.", textEn: "Knowing how to count the menstrual cycle from the first day of bleeding." },
          { text: "Knowing the right timing of ovulation and the fertile window in one cycle.", textEn: "Knowing the right timing of ovulation and the fertile window in one cycle." },
          { text: "Knowing the limits of the calendar method as a contraceptive tool.", textEn: "Knowing the limits of the calendar method as a contraceptive tool." },
        ],
        sections: [
          {
            h: "Haid normal",
            hEn: "Normal period",
            p: [
              "Haid terjadi saat dinding rahim meluruh tanpa kehamilan.",
              "Panjang normal 2 sampai 8 hari. Volume ratarata 30 sampai 80 mililiter per siklus.",
              "Warna merah, merah tua, atau kecoklatan bisa wajar. Gumpalan kecil di hari terberat masih wajar.",
            ],
            pEn: [
              "The period happens when the uterine lining sheds without pregnancy.",
              "Normal length is 2 to 8 days. Average volume is 30 to 80 milliliters per cycle.",
              "Red, dark red, or brown color can be normal. Small clots on heavy days are still normal.",
            ],
          },
          {
            h: "Siklus dan ovulasi",
            hEn: "Cycle and ovulation",
            p: [
              "Siklus dihitung dari hari pertama haid sampai hari pertama haid berikutnya.",
              "Rentang normal 21 sampai 35 hari. Siklus 28 hari dipakai contoh, bukan patokan wajib.",
              "Ovulasi umumnya 14 hari sebelum haid berikutnya. Pada siklus panjang, ovulasi lebih awal.",
            ],
            pEn: [
              "The cycle is counted from the first day of bleeding to the first day of the next period.",
              "The normal range is 21 to 35 days. A 28 day cycle is a common example, not a required standard.",
              "Ovulation usually happens 14 days before the next period. Longer cycles shift it earlier.",
            ],
          },
          {
            h: "Masa subur",
            hEn: "Fertile window",
            p: [
              "Masa subur 5 hari sebelum ovulasi sampai 1 hari sesudahnya.",
              "Hubungan setiap 1 sampai 2 hari dalam masa subur lebih efektif daripada satu hari.",
            ],
            pEn: [
              "The fertile window covers 5 days before ovulation to 1 day after it.",
              "Intimacy every 1 to 2 days within the fertile window works better than a single day.",
            ],
          },
        ],
        takeaways: [
          "Ovulasi dihitung dari haid berikutnya dikurang 14 hari.",
          "Sperma bisa bertahan sampai 5 hari di saluran reproduksi.",
          "Metode kalender tidak cukup aman sebagai alat kontrasepsi.",
        ],
        takeawaysEn: [
          "Ovulation is calculated as 14 days before the next period.",
          "Sperm can survive up to 5 days in the reproductive tract.",
          "The calendar method is not safe enough as a contraceptive method.",
        ],
        danger: "Segera ke faskes bila perdarahan sangat banyak sampai ganti pembalat tiap 1 sampai 2 jam, nyeri hebat sampai pingsan, atau haid berhenti 3 bulan tanpa kehamilan.",
        dangerEn: "Go to a facility right away for heavy bleeding that soaks a pad every 1 to 2 hours, severe pain that does not ease, or 3 months without a period.",
        faqs: [
          { q: "Apakah ovulasi selalu hari ke-14?", a: "Tidak. Angka 14 adalah panjang fase luteal. Ovulasi dihitung dari haid berikutnya dikurang 14 hari.", qEn: "Is ovulation always day 14?", aEn: "No. The number 14 is the luteal phase length. Ovulation is counted as 14 days before the next period." },
          { q: "Bisakah hamil saat haid?", a: "Peluangnya kecil, tapi bisa terjadi. Sperma bisa bertahan 5 hari.", qEn: "Can I get pregnant while bleeding?", aEn: "The chance is small, but it can happen. Sperm can survive 5 days." },
        ],
        sources: [
          "Buku Kesehatan Ibu dan Anak (KIA), Kementerian Kesehatan RI.",
          "NHS, Periods and fertility in the menstrual cycle.",
        ],
      },
      {
        slug: "kesuburan-mengelola",
        theme: "daur-kehamilan",
        title: "Menyiapkan Diri untuk Hamil",
        titleEn: "Preparing for Pregnancy",
        desc: "Asam folat, catatan kesehatan, dan persiapan sebelum kehamilan.",
        descEn: "Folic acid, health notes, and preparation before pregnancy.",
        minutes: 5,
        minutesEn: 5,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui kebutuhan asam folat sebelum dan saat kehamilan.", textEn: "Knowing the folic acid need before and during pregnancy." },
          { text: "Mengetahui catatan medis yang dibawa ke ANC pertama.", textEn: "Knowing which medical notes to bring to the first antenatal visit." },
        ],
        objectivesEn: [
          { text: "Knowing the folic acid need before and during pregnancy.", textEn: "Knowing the folic acid need before and during pregnancy." },
          { text: "Knowing which medical notes to bring to the first antenatal visit.", textEn: "Knowing which medical notes to bring to the first antenatal visit." },
        ],
        sections: [
          {
            h: "Asam folat",
            hEn: "Folic acid",
            p: [
              "Mulai 400 mcg sehari sebelum kehamilan dan awal kehamilan.",
              "Konsultasikan ke tenaga kesehatan bila kebutuhan lebih tinggi. Jangan racik sendiri.",
            ],
            pEn: [
              "Start 400 mcg daily before pregnancy and in early pregnancy.",
              "Ask a healthcare professional if a higher dose is needed. Do not self mix.",
            ],
          },
          {
            h: "Catatan sebelum kehamilan",
            hEn: "Notes before pregnancy",
            p: [
              "Catat riwayat penyakit, obat rutin, dan hasil laboratorium Hb, urine, dan gula.",
              "Bawa catatan ke ANC pertama. Usia di atas 35 atau riwayat risiko butuh ANC lebih awal.",
            ],
            pEn: [
              "Write down past illnesses, routine medicines, and lab results for hemoglobin, urine, and sugar.",
              "Bring the notes to the first antenatal visit. Age above 35 or a risk history needs earlier care.",
            ],
          },
        ],
        takeaways: [
          "Mulai asam folat 400 mcg per hari sebelum hamil.",
          "Catat kondisi medis sebelum kehamilan.",
        ],
        takeawaysEn: [
          "Start folic acid 400 mcg per day before pregnancy.",
          "Record medical conditions before pregnancy.",
        ],
        danger: "Segera ke faskes bila muntah berlebihan, demam, atau kekurangan zat besi berat.",
        dangerEn: "Go to a facility right away for severe vomiting, fever, or heavy iron deficiency.",
        faqs: [
          { q: "Apakah asam folat wajib sebelum hamil?", a: "Pakai dosis sesuai anjuran tenaga kesehatan. 400 mcg sehari adalah dosis dasar untuk kebutuhan umum.", qEn: "Is folic acid required before pregnancy?", aEn: "Use the dose advised by a healthcare professional. 400 mcg daily is the general dose." },
        ],
        sources: [
          "Buku Kesehatan Ibu dan Anak (KIA), Kementerian Kesehatan RI.",
        ],
      },
    ],
  },
  {
    slug: "perkembangan-janin",
    title: "Perkembangan Janin",
    titleEn: "Fetal Development",
    desc: "Jadwal pemeriksaan, ukuran janin, dan detak jantung janin.",
    descEn: "Check schedules, fetal size, and fetal heart rate.",
    icon: "lucide:baby",
    lessons: [
      {
        slug: "jadwal-usg-kehamilan",
        theme: "perkembangan-janin",
        title: "Jadwal dan Cara Membaca USG",
        titleEn: "Ultrasound Schedule and Reading Results",
        desc: "Tiga USG dalam kehamilan dan nilai penting yang perlu dipahami.",
        descEn: "Three ultrasounds during pregnancy and key values to understand.",
        minutes: 6,
        minutesEn: 6,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui jadwal USG tiap trimester.", textEn: "Knowing the ultrasound schedule each trimester." },
          { text: "Mengetahui nilai singkatan penting pada hasil USG.", textEn: "Knowing the key abbreviations on ultrasound results." },
        ],
        objectivesEn: [
          { text: "Knowing the ultrasound schedule each trimester.", textEn: "Knowing the ultrasound schedule each trimester." },
          { text: "Knowing the key abbreviations on ultrasound results.", textEn: "Knowing the key abbreviations on ultrasound results." },
        ],
        sections: [
          {
            h: "Jadwal USG",
            hEn: "Ultrasound schedule",
            p: [
              "USG 8 sampai 12 minggu memastikan usia dan jumlah janin.",
              "USG 18 sampai 22 minggu melihat organ lengkap.",
              "USG akhir 32 sampai 36 minggu menilai posisi, air ketuban, dan perkiraan berat.",
            ],
            pEn: [
              "Ultrasound at 8 to 12 weeks confirms age and fetal count.",
              "Ultrasound at 18 to 22 weeks checks the complete organs.",
              "Late ultrasound at 32 to 36 weeks checks position, amniotic fluid, and weight estimate.",
            ],
          },
          {
            h: "Angka penting",
            hEn: "Key numbers",
            p: [
              "GA usia kehamilan, EDD perkiraan lahir, AFI indeks air ketuban.",
              "AFI normal 8 sampai 18. Di bawah itu perlu pemantauan ketat.",
            ],
            pEn: [
              "GA is gestational age, EDD is estimated due date, AFI is amniotic fluid index.",
              "AFI normal is 8 to 18. Below that needs close monitoring.",
            ],
          },
        ],
        takeaways: [
          "USG 2D sudah cukup untuk skrining.",
          "Perkiraan berat janin bisa meleset 10 sampai 15 persen.",
        ],
        takeawaysEn: [
          "A 2D ultrasound is enough for screening.",
          "The fetal weight estimate can be off by 10 to 15 percent.",
        ],
        danger: "Periksa ke faskes bila USG menyebut ketuban sangat sedikit, plasenta menutupi jalan lahir, atau tidak ada detak jantung janin.",
        dangerEn: "Check with a facility if ultrasound shows very low amniotic fluid, placenta covering the birth path, or no fetal heart beat.",
        faqs: [
          { q: "Apakah USG aman untuk janin?", a: "Ya. USG tanpa radiasi dan aman sesuai studi puluhan tahun. Ikuti jadwal anjuran saja.", qEn: "Is ultrasound safe for the fetus?", aEn: "Yes. Ultrasound without radiation is safe according to decades of studies. Follow the advised schedule." },
        ],
        sources: [
          "Buku Saku Pelayanan Kesehatan Ibu di Fasilitas Kesehatan, Kementerian Kesehatan RI.",
        ],
      },
      {
        slug: "tumbuh-janin",
        theme: "perkembangan-janin",
        title: "Pertumbuhan Janin dari Minggu ke Minggu",
        titleEn: "Fetal Growth From Week to Week",
        desc: "Pola pertumbuhan janin dan tanda janin berkembang normal.",
        descEn: "Growth pattern of the fetus and signs of healthy development.",
        minutes: 5,
        minutesEn: 5,
        level: "Sedang",
        levelEn: "Intermediate",
        objectives: [
          { text: "Mengetahui pola pertumbuhan janin tiap trimester.", textEn: "Knowing the fetal growth pattern each trimester." },
          { text: "Mengetahui tanda janin berkembang normal.", textEn: "Knowing the signs of normal fetal development." },
        ],
        objectivesEn: [
          { text: "Knowing the fetal growth pattern each trimester.", textEn: "Knowing the fetal growth pattern each trimester." },
          { text: "Knowing the signs of normal fetal development.", textEn: "Knowing the signs of normal fetal development." },
        ],
        sections: [
          {
            h: "Pola pertumbuhan",
            hEn: "Growth pattern",
            p: [
              "Di trimester 1 janin berkembang perlahan.",
              "Trimester 2 janin mulai terasa lebih aktif.",
              "Trimester 3 tumbuh cepat. Janin minggu 12 sebesar buah plum.",
            ],
            pEn: [
              "In trimester 1 the fetus grows slowly.",
              "In trimester 2 the fetus becomes more active.",
              "In trimester 3 it grows fast. At week 12 the fetus is about the size of a plum.",
            ],
          },
          {
            h: "Detak jantung janin",
            hEn: "Fetal heart rate",
            p: [
              "Detak jantung janin normal 110 sampai 160 per menit.",
              "Berkurang detak atau tidak ada gerak perlu ke faskes.",
            ],
            pEn: [
              "Normal fetal heart rate is 110 to 160 per minute.",
              "A lower rate or no movement needs a facility check.",
            ],
          },
        ],
        takeaways: [
          "Janin tumbuh lebih cepat di trimester akhir.",
          "Detak jantung normal antara 110 dan 160 per menit.",
        ],
        takeawaysEn: [
          "The fetus grows faster in the last trimester.",
          "Normal heart rate is between 110 and 160 per minute.",
        ],
        danger: "Ke faskes bila detak janin turun di bawah 110 atau gerak janin berkurang.",
        dangerEn: "Go to a facility if the fetal heart rate drops below 110 or movement decreases.",
        faqs: [
          { q: "Berapa usia kehamilan janin berkembang paling cepat?", a: "Tumbuh paling cepat di trimester 3. Tanda perkembangan normal antara lain gerak janin terasa dan detak jantung stabil.", qEn: "Which pregnancy age has the fastest growth?", aEn: "The fastest growth is in the third trimester. Normal development signs include fetal movement and stable heart rate." },
        ],
        sources: [
          "Buku Saku Pelayanan Kesehatan Ibu di Fasilitas Kesehatan, Kementerian Kesehatan RI.",
        ],
      },
    ],
  },
  {
    slug: "nutrisi-ibu-hamil",
    title: "Nutrisi Ibu Hamil",
    titleEn: "Pregnancy Nutrition",
    desc: "Gizi harian, mual, dan pencegahan anemia.",
    descEn: "Daily nutrition, nausea, and anemia prevention.",
    icon: "lucide:leaf",
    lessons: [
      {
        slug: "kebutuhan-gizi-harian",
        theme: "nutrisi-ibu-hamil",
        title: "Kebutuhan Gizi Harian Ibu Hamil",
        titleEn: "Daily Nutritional Needs During Pregnancy",
        desc: "Kalori, protein, mikronutrien, dan batasan yang perlu dipatuhi.",
        descEn: "Calories, protein, micronutrients, and limits to follow.",
        minutes: 6,
        minutesEn: 6,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui kebutuhan energi ekstra ibu hamil.", textEn: "Knowing the extra energy need during pregnancy." },
          { text: "Mengetahui kebutuhan protein, zat besi, kalsium, dan folat.", textEn: "Knowing the needs for protein, iron, calcium, and folate." },
        ],
        objectivesEn: [
          { text: "Knowing the extra energy need during pregnancy.", textEn: "Knowing the extra energy need during pregnancy." },
          { text: "Knowing the needs for protein, iron, calcium, and folate.", textEn: "Knowing the needs for protein, iron, calcium, and folate." },
        ],
        sections: [
          {
            h: "Energi dan protein",
            hEn: "Energy and protein",
            p: [
              "Tambah 300 kalori per hari selama hamil.",
              "Protein hewani tiap hari seperti telur, ikan, ayam, atau daging.",
            ],
            pEn: [
              "Add 300 calories per day during pregnancy.",
              "Animal protein is needed daily such as eggs, fish, chicken, or meat.",
            ],
          },
          {
            h: "Mikronutrien",
            hEn: "Micronutrients",
            p: [
              "Zat besi dari makanan kaya zat besi. Anemia perlu tablet tambah darah.",
              "Kalsium dari susu dan makanan. Vitamin D dari jemur pagi 15 menit.",
              "Asam folat 400 mcg sehari sebelum dan awal kehamilan.",
            ],
            pEn: [
              "Iron comes from iron rich food. Anemia needs iron supplements.",
              "Calcium comes from milk and food. Vitamin D comes from morning sun 15 minutes.",
              "Folic acid 400 mcg daily before and early in pregnancy.",
            ],
          },
        ],
        takeaways: [
          "Tambah 300 kalori per hari selama hamil.",
          "Protein hewani tiap hari.",
        ],
        takeawaysEn: [
          "Add 300 calories per day during pregnancy.",
          "Take animal protein daily.",
        ],
        danger: "Segera ke faskes bila muntah berlebihan, demam, atau kekurangan zat besi berat.",
        dangerEn: "Go to a facility right away for severe vomiting, fever, or heavy iron deficiency.",
        faqs: [
          { q: "Apakah ibu hamil perlu suplemen terus?", a: "Pakai asam folat 400 mcg, tablet tambah darah, dan kalsium bila perlu. Konsultasikan ke tenaga kesehatan.", qEn: "Does a pregnant woman need supplements?", aEn: "Use folic acid 400 mcg, iron supplements, and calcium if needed. Ask a healthcare professional." },
        ],
        sources: [
          "Buku Kesehatan Ibu dan Anak (KIA), Kementerian Kesehatan RI.",
        ],
      },
      {
        slug: "mual-anemia",
        theme: "nutrisi-ibu-hamil",
        title: "Mual Trimester 1 dan Pencegahan Anemia",
        titleEn: "First Trimester Nausea and Anemia Prevention",
        desc: "Atasi mual wajar dan jaga asupan zat besi serta folat.",
        descEn: "Ease normal nausea and protect iron and folate intake.",
        minutes: 5,
        minutesEn: 5,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui penyebab dan cara menghadapi mual trimester 1.", textEn: "Knowing the cause and how to handle first trimester nausea." },
          { text: "Mengetahui kapan mual menjadi bahaya.", textEn: "Knowing when nausea becomes dangerous." },
        ],
        objectivesEn: [
          { text: "Knowing the cause and how to handle first trimester nausea.", textEn: "Knowing the cause and how to handle first trimester nausea." },
          { text: "Knowing when nausea becomes dangerous.", textEn: "Knowing when nausea becomes dangerous." },
        ],
        sections: [
          {
            h: "Mual trimester 1",
            hEn: "First trimester nausea",
            p: [
              "Mual di trimester 1 itu wajar. Makan sedikit tapi sering.",
              "Hindari rokok, alkohol, dan obat bebas.",
            ],
            pEn: [
              "Nausea in the first trimester is normal. Eat small meals often.",
              "Avoid smoking, alcohol, and free drugs.",
            ],
          },
          {
            h: "Anemia",
            hEn: "Anemia",
            p: [
              "Minum 1 tablet tambah darah tiap malam selama hamil dan 40 hari nifas.",
              "Minum dengan jus jeruk agar terserap. Jangan dengan teh, kopi, atau susu.",
              "Kalsium dari susu dan makanan bila asupan kurang.",
            ],
            pEn: [
              "Take 1 iron supplement at night during pregnancy and 40 days after birth.",
              "Take it with orange juice for absorption. Avoid tea, coffee, or milk.",
              "Take calcium from milk and food if intake is low.",
            ],
          },
        ],
        takeaways: [
          "Makan sedikit tapi sering untuk mual.",
          "Minum tablet tambah darah tiap malam.",
        ],
        takeawaysEn: [
          "Eat small meals often to ease nausea.",
          "Take the iron supplement at night.",
        ],
        danger: "Hubungi faskes bila muntah lebih dari 5 kali sehari atau mual tak reda.",
        dangerEn: "Contact a facility if vomiting happens more than 5 times a day or nausea does not ease.",
        faqs: [
          { q: "Bagaimana cara menghindari mual trimester 1?", a: "Makan kecil tapi sering, hindari bau kuat, dan jangan kosong perjalanan panjang.", qEn: "How to avoid first trimester nausea?", aEn: "Eat small meals often, avoid strong smells, and do not go empty on long trips." },
        ],
        sources: [
          "Buku Kesehatan Ibu dan Anak (KIA), Kementerian Kesehatan RI.",
        ],
      },
    ],
  },
  {
    slug: "pantauan-anc",
    title: "Pantauan Ibu dan Tanda Bahaya",
    titleEn: "Care Monitoring and Danger Signs",
    desc: "Jadwal kontrol, pemeriksaan, dan tanda bahaya.",
    descEn: "Visit schedule, checks, and danger signs.",
    icon: "lucide:triangle-alert",
    lessons: [
      {
        slug: "anc-jadwal-kontrol",
        theme: "pantauan-anc",
        title: "Jadwal Kontrol ANC",
        titleEn: "Antenatal Care Visit Schedule",
        desc: "Minimal enam kunjungan ANC dan apa yang dicek tiap kali.",
        descEn: "Minimum six antenatal visits and what is checked each time.",
        minutes: 5,
        minutesEn: 5,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui jumlah kunjungan ANC minimum.", textEn: "Knowing the minimum number of antenatal visits." },
          { text: "Mengetahui pemeriksaan tiap kunjungan ANC.", textEn: "Knowing what is checked at each antenatal visit." },
        ],
        objectivesEn: [
          { text: "Knowing the minimum number of antenatal visits.", textEn: "Knowing the minimum number of antenatal visits." },
          { text: "Knowing what is checked at each antenatal visit.", textEn: "Knowing what is checked at each antenatal visit." },
        ],
        sections: [
          {
            h: "Jadwal ANC",
            hEn: "ANC schedule",
            p: [
              "ANC minimal 6 kali: 1 kali trimester 1, 2 kali trimester 2, 3 kali trimester 3.",
              "Tiap kontrol dicek tekanan darah, berat badan, tinggi fundus, detak jantung janin, dan Hb.",
            ],
            pEn: [
              "Minimum six antenatal visits: 1 in trimester 1, 2 in trimester 2, 3 in trimester 3.",
              "Each visit checks blood pressure, weight, fundus height, fetal heart rate, and hemoglobin.",
            ],
          },
          {
            h: "Bawa buku KIA",
            hEn: "Bring the KIA book",
            p: [
              "Bawa buku KIA setiap kali kontrol. Catat perkembangan janin di sana.",
            ],
            pEn: [
              "Bring the KIA book each visit. Record fetal development there.",
            ],
          },
        ],
        takeaways: [
          "ANC 6 kali untuk kehamilan normal.",
          "Bawa buku KIA tiap kunjungan.",
        ],
        takeawaysEn: [
          "Six antenatal visits for a normal pregnancy.",
          "Bring the KIA book each visit.",
        ],
        danger: "Ke faskes bila ada perdarangan, ketuban pecah, demam tinggi, nyeri hebat, atau gerak janin berkurang.",
        dangerEn: "Go to a facility if bleeding, ruptured membranes, high fever, severe pain, or fetal movement decreases.",
        faqs: [
          { q: "Berapa kali ANC wajib?", a: "Minimal 6 kali untuk kehamilan normal. Bila ada risiko, tenaga kesehatan bisa menambah kunjungan.", qEn: "How many ANC visits are required?", aEn: "Minimum six visits for a normal pregnancy. Risky cases may need more visits." },
        ],
        sources: [
          "Pedoman Pelayanan Antenatal Care, Kementerian Kesehatan RI.",
        ],
      },
      {
        slug: "tanda-bahaya",
        theme: "pantauan-anc",
        title: "Tanda Bahaya Kehamilan",
        titleEn: "Pregnancy Danger Signs",
        desc: "Tanda mana yang butuh ke faskes segera.",
        descEn: "Which signs need a facility check right away.",
        minutes: 5,
        minutesEn: 5,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui tanda bahaya kehamilan yang perlu segera ke faskes.", textEn: "Knowing the pregnancy danger signs that need a facility visit." },
        ],
        objectivesEn: [
          { text: "Knowing the pregnancy danger signs that need a facility visit.", textEn: "Knowing the pregnancy danger signs that need a facility visit." },
        ],
        sections: [
          {
            h: "Tanda bahaya",
            hEn: "Danger signs",
            p: [
              "Perdarangan, ketuban pecah, demam tinggi, nyeri hebat, atau gerak janin berkurang.",
              "Preeklampsia: sakit kepala hebat, pandangan kabur, nyeri ulu hati, bengkak mendadak.",
              "Diabetes gestasional: skrining gula minggu 24 sampai 28.",
            ],
            pEn: [
              "Bleeding, ruptured membranes, high fever, severe pain, or reduced fetal movement.",
              "Preeclampsia: severe headache, blurred vision, right upper pain, sudden swelling.",
              "Gestational diabetes: sugar screening at week 24 to 28.",
            ],
          },
        ],
        takeaways: [
          "Tanda bahaya: perdarangan, ketuban pecah, demam, nyeri hebat, gerak janin berkurang.",
          "Jangan tunggu jadwal kontrol.",
        ],
        takeawaysEn: [
          "Danger signs: bleeding, ruptured membranes, fever, severe pain, fetal movement decrease.",
          "Do not wait for the next visit.",
        ],
        danger: "Segera ke faskes bila ada perdarangan, ketuban pecah, demam tinggi, nyeri hebat, atau gerak janin berkurang.",
        dangerEn: "Go to a facility right away for bleeding, ruptured membranes, high fever, severe pain, or reduced fetal movement.",
        faqs: [
          { q: "Kapan harus ke faskes saat hamil?", a: "Segera bila ada perdarangan, ketuban pecah, demam tinggi, nyeri hebat, atau gerak janin berkurang.", qEn: "When to go to a facility during pregnancy?", aEn: "Go right away for bleeding, ruptured membranes, high fever, severe pain, or reduced fetal movement." },
        ],
        sources: [
          "Buku Saku Pelayanan Kesehatan Ibu di Fasilitas Kesehatan, Kementerian Kesehatan RI.",
        ],
      },
    ],
  },
  {
    slug: "persiapan-proses-persalinan",
    title: "Persiapan dan Proses Persalinan",
    titleEn: "Birth Preparation and Process",
    desc: "Persiapan tas, proses melahirkan, dan kelas oksitosin.",
    descEn: "Birth bag, birth process, and oxytocin class.",
    icon: "lucide:clipboard-check",
    lessons: [
      {
        slug: "persiapan-tas",
        theme: "persiapan-proses-persalinan",
        title: "Persiapan Tas Persalinan",
        titleEn: "Birth Bag Preparation",
        desc: "Isi tas sejak minggu 34 dan bawa persediaan ke faskes.",
        descEn: "Pack the bag from week 34 and bring supplies to the facility.",
        minutes: 4,
        minutesEn: 4,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui daftar barang yang wajib dalam tas persalinan.", textEn: "Knowing the mandatory items for a birth bag." },
          { text: "Mengetahui kapan harus mempersiapkan tas.", textEn: "Knowing when to prepare the bag." },
        ],
        objectivesEn: [
          { text: "Knowing the mandatory items for a birth bag.", textEn: "Knowing the mandatory items for a birth bag." },
          { text: "Knowing when to prepare the bag.", textEn: "Knowing when to prepare the bag." },
        ],
        sections: [
          {
            h: "Isi tas",
            hEn: "Bag contents",
            p: [
              "Siapkan sejak minggu 34. Dokumen dan buku KIA dalam 1 map.",
              "Baju ganti ibu berkancing, pembalut nifas, baju bayi, bedong, popok, selimut, camilan, charger.",
            ],
            pEn: [
              "Pack from week 34. Documents and the KIA book in one folder.",
              "Maternity outfit, postpartum pads, baby outfit, wrap, diaper, blanket, snacks, charger.",
            ],
          },
        ],
        takeaways: [
          "Siapkan tas sejak minggu 34.",
          "Bawa dokumen dan buku KIA dalam 1 map.",
        ],
        takeawaysEn: [
          "Pack the bag from week 34.",
          "Bring documents and the KIA book in one folder.",
        ],
        danger: "Segera ke faskes bila ada kontraksi berlebihan atau perdarangan.",
        dangerEn: "Go to a facility right away for strong contractions or bleeding.",
        faqs: [
          { q: "Berapa hari sebelum persalinan isi tas?", a: "Mulai isi sejak minggu 34. Beberapa item seperti baju ganti ibu perlu 3 pasang.", qEn: "When to pack the birth bag?", aEn: "Start packing from week 34. Some items like maternity outfits need 3 sets." },
        ],
        sources: [
          "Buku Kesehatan Ibu dan Anak (KIA), Kementerian Kesehatan RI.",
        ],
      },
      {
        slug: "teknik-mengejan",
        theme: "persiapan-proses-persalinan",
        title: "Teknik Mengejan yang Aman",
        titleEn: "Safe Pushing Technique",
        desc: "Kapan mengejan, langkah aman, dan tanda yang harus dihentikan.",
        descEn: "When to push, safe steps, and when to stop.",
        minutes: 5,
        minutesEn: 5,
        level: "Sedang",
        levelEn: "Intermediate",
        objectives: [
          { text: "Mengetahui kapan ibu harus mengejan.", textEn: "Knowing when the mother should push." },
          { text: "Mengetahui teknik mengejan yang aman.", textEn: "Knowing the safe pushing technique." },
        ],
        objectivesEn: [
          { text: "Knowing when the mother should push.", textEn: "Knowing when the mother should push." },
          { text: "Knowing the safe pushing technique.", textEn: "Knowing the safe pushing technique." },
        ],
        sections: [
          {
            h: "Kapan mengejan",
            hEn: "When to push",
            p: [
              "Tunggu aba aba tenaga kesehatan: pembukaan 10 dan dorongan kuat seperti ingin buang air besar.",
              "Mengejan terlalu dini bikin ibu lelah dan perut bengkak.",
            ],
            pEn: [
              "Wait for the healthcare professional signal: 10 cm dilation and a strong push like bowel movement.",
              "Pushing too early tires the mother and causes uterine distension.",
            ],
          },
          {
            h: "Langkah aman",
            hEn: "Safe steps",
            p: [
              "Tarik napas dalam, dagu menempel dada, pegang lutut atau tiang.",
              "Tahan napas, dorong ke bawah sekuatnya 10 detik. Ulangi 2 sampai 3 kali per kontraksi.",
            ],
            pEn: [
              "Breathe in deeply, chin to chest, hold the knee or a support point.",
              "Hold the breath and push down with force for 10 seconds. Repeat 2 to 3 times per contraction.",
            ],
          },
        ],
        takeaways: [
          "Dorong saat pembukaan lengkap dan ada dorongan.",
          "Tahan napas lalu hembuskan saat dorong.",
        ],
        takeawaysEn: [
          "Push when dilation is complete and pushing urge appears.",
          "Hold the breath and breathe out while pushing.",
        ],
        danger: "Tenaga kesehatan akan bertindak bila detak janin menurun, ibu kelelahan berat, atau pembukaan macet.",
        dangerEn: "The healthcare professional will act if the fetal heart rate drops, the mother is severely exhausted, or dilation is stuck.",
        faqs: [
          { q: "Berapa lama mengejan normal?", a: "Anak pertama 1 sampai 2 jam, anak berikutnya 15 sampai 60 menit. Lebih dari itu perlu evaluasi.", qEn: "How long is normal pushing?", aEn: "First child 1 to 2 hours, later children 15 to 60 minutes. Longer needs evaluation." },
        ],
        sources: [
          "WHO recommendations: intrapartum care for a positive childbirth experience, 2018.",
        ],
      },
      {
        slug: "kelas-oksitosin",
        theme: "persiapan-proses-persalinan",
        title: "Pijat Oksitosin oleh Suami",
        titleEn: "Oxytocin Massage by Husband",
        desc: "Panduan langkah demi langkah untuk membantu istri melancarkan ASI pada masa nifas. Modul khusus suami atau pendamping.",
        descEn: "Step-by-step guide for husbands to help his wife with milk flow during the postpartum period. A module for husbands or partners.",
        minutes: 45,
        minutesEn: 45,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Menjelaskan dengan kata-kata sendiri apa itu pijat oksitosin dan mengapa pijatan ini bisa membantu ASI mengalir.", textEn: "Explaining in his own words what oxytocin massage is and why it can help milk flow." },
          { text: "Menyebutkan manfaat dan batasan pijat oksitosin berdasarkan hasil penelitian.", textEn: "Naming the benefits and limits of oxytocin massage based on research findings." },
          { text: "Menyiapkan tempat, posisi istri, dan diri sendiri sebelum memijat.", textEn: "Preparing the room, the wife's position, and himself before massaging." },
          { text: "Mempraktikkan pijat oksitosin dengan teknik yang benar selama 3-5 menit.", textEn: "Practicing oxytocin massage with correct technique for 3-5 minutes." },
          { text: "Mengenali tanda bahaya masa nifas dan tahu kapan harus menghubungi bidan atau dokter.", textEn: "Recognizing postpartum warning signs and knowing when to contact a midwife or doctor." },
        ],
        objectivesEn: [
          { text: "Explaining in his own words what oxytocin massage is and why it can help milk flow.", textEn: "Explaining in his own words what oxytocin massage is and why it can help milk flow." },
          { text: "Naming the benefits and limits of oxytocin massage based on research findings.", textEn: "Naming the benefits and limits of oxytocin massage based on research findings." },
          { text: "Preparing the room, the wife's position, and himself before massaging.", textEn: "Preparing the room, the wife's position, and himself before massaging." },
          { text: "Practicing oxytocin massage with correct technique for 3-5 minutes.", textEn: "Practicing oxytocin massage with correct technique for 3-5 minutes." },
          { text: "Recognizing postpartum warning signs and knowing when to contact a midwife or doctor.", textEn: "Recognizing postpartum warning signs and knowing when to contact a midwife or doctor." },
        ],
        sections: [
          {
            h: "Mengapa dukungan suami penting",
            hEn: "Why husband's support matters",
            p: [
              "Menyusui adalah proses alami, tetapi bukan berarti selalu mudah. Di hari-hari awal setelah melahirkan, ibu sering lelah, kurang tidur, nyeri jahitan atau luka operasi, dan cemas apakah ASI-nya cukup. Perasaan tegang dan cemas ini justru dapat membuat ASI sulit keluar.",
              "WHO menyarankan bayi mendapat ASI eksklusif selama 6 bulan pertama, lalu dilanjutkan ASI bersama makanan pendamping hingga usia 2 tahun atau lebih. WHO juga menegaskan bahwa hampir semua ibu dapat menyusui bila mendapat informasi yang tepat dan dukungan dari keluarga, tenaga kesehatan, dan lingkungan. Pedoman perawatan nifas WHO menyarankan agar ibu diberi dukungan menyusui pada setiap kunjungan nifas.",
              "Tinjauan penelitian tentang peran ayah menunjukkan bahwa ayah yang memahami manfaat ASI cenderung mendukung istrinya, dan dukungan itu menambah rasa percaya diri ibu untuk mulai dan terus menyusui. Dukungan yang paling sering berdampak baik adalah dukungan yang nyata dan disampaikan dengan kata-kata penyemangat.",
              "Inti: ibu yang merasa didukung lebih percaya diri menyusui. Suami bukan penonton. Anda bisa menjadi bagian tim menyusui. Pijat oksitosin adalah salah satu cara dukungan yang konkret dan murah.",
            ],
            pEn: [
              "Breastfeeding is a natural process, but that does not mean it is always easy. In the first days after birth, the mother is often tired, sleeping poorly, sore from stitches or surgery, and anxious whether her milk is enough. This tension and anxiety can actually make milk harder to come out.",
              "WHO recommends exclusive breastfeeding for the first 6 months, continued alongside complementary foods until age 2 or beyond. WHO also stresses that almost every mother can breastfeed given accurate information and support from family, health workers, and the community. WHO postnatal care guidance suggests mothers receive breastfeeding support at every postnatal visit.",
              "Reviews of fathers' roles show that fathers who understand the benefits of breastfeeding tend to support their partners, and that support increases the mother's confidence to start and continue breastfeeding. The kind of support most often helpful is concrete support delivered with encouraging words.",
              "Key point: a mother who feels supported is more confident breastfeeding. The husband is not a spectator. You can be part of the breastfeeding team. Oxytocin massage is one concrete, low-cost form of support.",
            ],
          },
          {
            h: "Apa itu pijat oksitosin",
            hEn: "What is oxytocin massage",
            p: [
              "Pijat oksitosin adalah pijatan lembut di punggung, di kiri dan kanan tulang belakang, dari area leher bagian bawah sampai batas bawah tulang belikat. Tujuannya merangsang tubuh ibu melepaskan hormon oksitosin dan membuat ibu merasa tenang.",
              "Ibarat keran: prolaktin mengisi bak air, oksitosin membuka kerannya. Pijat oksitosin bertujuan membantu keran itu terbuka lebih mudah, terutama saat ibu lelah atau tegang.",
              "Pijat oksitosin adalah pendukung, bukan pengganti. Cara utama melancarkan ASI tetap menyusui sesering mungkin dengan perlekatan yang benar.",
              "Pijat dilakukan atas izin dan kenyamanan istri. Bila istri tidak nyaman, hentikan.",
              "Perlu diingat: mekanisme ini adalah penjelasan fisiologi yang dipakai dalam literatur kebidanan. Pijatan juga memberi rasa nyaman dan dekat dengan suami, yang ikut membantu ibu rileks.",
            ],
            pEn: [
              "Oxytocin massage is a gentle massage on the back, on the left and right of the spine, from the lower neck down to the bottom of the shoulder blades. Its aim is to stimulate the mother's body to release the hormone oxytocin and help her feel calm.",
              "Like a tap: prolactin fills the water tank, oxytocin opens the tap. Oxytocin massage aims to help that tap open more easily, especially when the mother is tired or tense.",
              "Oxytocin massage is a support, not a replacement. The main way to increase milk is to breastfeed as often as possible with correct latch.",
              "Massage is done with the wife's permission and comfort. If she is not comfortable, stop.",
              "Keep in mind: this mechanism is a physiological explanation used in midwifery literature. The massage also brings comfort and closeness with her husband, which helps the mother relax.",
            ],
          },
          {
            h: "Dua hormon yang bekerja saat menyusui",
            hEn: "Two hormones at work during breastfeeding",
            p: [
              "Prolaktin - membuat/memproduksi ASI di kelenjar payudara. Yang membuatnya bekerja: isapan bayi yang sering dan efektif.",
              "Oksitosin - mendorong ASI keluar dari payudara ke mulut bayi (disebut refleks let-down atau refleks pengaliran). Juga membantu rahim berkontraksi kembali ke ukuran semula. Yang membuatnya bekerja: isapan bayi, sentuhan, perasaan tenang, dan rasa sayang. Stres dan nyeri dapat menghambatnya.",
            ],
            pEn: [
              "Prolactin - makes/produces breast milk in the breast glands. What makes it work: frequent and effective suckling by the baby.",
              "Oxytocin - pushes milk out from the breast into the baby's mouth (called the let-down or milk-ejection reflex). Also helps the uterus contract back to its original size. What makes it work: suckling, touch, calm feelings, and affection. Stress and pain can inhibit it.",
            ],
          },
          {
            h: "Apa kata penelitian?",
            hEn: "What does research say?",
            p: [
              "Sebelum mempraktikkan sesuatu, wajar bila kita bertanya: apakah ini terbukti? Berikut ringkasan hasil penelitian yang dapat dipahami secara awam.",
              "Apreliasari dkk. (tinjauan pustaka artikel 2015-2025): pijat oksitosin umumnya meningkatkan produksi ASI, hasilnya sama atau lebih baik dibanding teknik marmet, pijat effleurage, atau perawatan payudara saja. Gabungan dengan teknik lain tampak memberi hasil lebih baik.",
              "Handayani dkk., 2022 (tinjauan sistematis 17 studi eksperimen): pijat oksitosin termasuk intervensi yang efektif untuk produksi ASI pada ibu nifas.",
              "Muhsanatia & Sulastri, 2024 (tinjauan pustaka 2019-2023): pijat oksitosin berpengaruh positif pada produksi ASI. Kombinasi dengan aromaterapi lavender, musik, akupresur, atau sari kurma tampak menambah hasil.",
              "Pacific Rim Int. J. Nurs. Res., 2021 (tinjauan sistematis teknik pijat pada ibu Asia): beberapa teknik pijat, termasuk pijat oksitosin dan pijat punggung, dilaporkan membantu meningkatkan produksi ASI.",
              "Tinjauan naratif kebidanan (JAKASAKTI): pijat oksitosin konsisten meningkatkan produksi dan pengeluaran ASI, dan dikaitkan dengan involusi rahim lebih cepat serta kecemasan ibu yang berkurang. Dosis dan durasi terbaik masih perlu diteliti.",
              "Jurnal Keperawatan Silampari, 2019 (kuasi-eksperimen, pijat oleh suami): produksi ASI dan istirahat tidur ibu meningkat bermakna (p<0,05) pada ibu yang dipijat suaminya.",
              "Indanah dkk., 2023 (penelitian pada ibu nifas): pijat OKE (oksitosin dikombinasikan dengan endorfin) menghasilkan produksi ASI lebih baik daripada pijat oksitosin saja (p=0,046).",
              "Kabar baiknya: hampir semua kajian melaporkan arah hasil yang sama, yaitu pijat oksitosin membantu produksi dan kelancaran ASI, aman, murah, dan tidak menyakitkan.",
              "Catatan kejujuran: banyak penelitian melibatkan jumlah ibu yang kecil (puluhan ibu) dan desainnya kuasi-eksperimen. Para penulis tinjauan menyarankan penelitian yang lebih kuat. Jadi pijat oksitosin sebaiknya dipandang sebagai pelengkap yang bermanfaat, bukan jaminan ASI pasti melimpah.",
              "Belum ada kepastian tentang dosis dan durasi paling ideal. Beberapa rujukan menyebut pijat dilakukan sekitar dua kali sehari selama 3-5 menit, dan modul ini mengikuti anjuran tersebut.",
              "Pengetahuan suami tentang pijat oksitosin pada suatu studi deskriptif (30 suami) tergolong cukup baik, dan peneliti menyarankan penyuluhan serta pelatihan bagi ibu dan suami. Itulah tujuan modul ini.",
              "Inti: bukti yang ada menunjukkan pijat oksitosin bermanfaat dan aman bila dilakukan dengan benar. Manfaat terbaik diperoleh bersama menyusui sering, perlekatan benar, istirahat, dan dukungan keluarga.",
            ],
            pEn: [
              "Before practicing anything, it is fair to ask: is this proven? Here is a plain-language summary of research findings.",
              "Apreliasari et al. (literature review of 2015-2025 articles): oxytocin massage generally increases milk production, equal to or better than marmet, effleurage, or breast care alone. Combining with other techniques appears to give better results.",
              "Handayani et al., 2022 (systematic review of 17 experimental studies): oxytocin massage is an effective intervention for milk production in postpartum mothers.",
              "Muhsanatia & Sulastri, 2024 (literature review 2019-2023): oxytocin massage has a positive effect on milk production. Combining with lavender aromatherapy, music, acupressure, or date syrup appears to add results.",
              "Pacific Rim Int. J. Nurs. Res., 2021 (systematic review of massage techniques in Asian mothers): several massage techniques, including oxytocin and back massage, are reported to help increase milk production.",
              "Narrative midwifery review (JAKASAKTI): oxytocin massage consistently increases milk production and output, and is associated with faster uterine involution and reduced maternal anxiety. Optimal dose and duration still need research.",
              "Jurnal Keperawatan Silampari, 2019 (quasi-experiment, husband massage): milk production and maternal sleep rest increased significantly (p<0.05) in mothers massaged by their husbands.",
              "Indanah et al., 2023 (research on postpartum mothers): OKE massage (oxytocin combined with endorphin) produced better milk production than oxytocin massage alone (p=0.046).",
              "Good news: nearly all studies report the same direction, namely oxytocin massage helps milk production and flow, is safe, cheap, and painless.",
              "Honest note: many studies involve small numbers of mothers (dozens) and quasi-experimental designs. Review authors suggest stronger research. So oxytocin massage is best seen as a useful add-on, not a guarantee of abundant milk.",
              "There is no certainty about the ideal dose and duration. Some references mention massage about twice daily for 3-5 minutes, and this module follows that recommendation.",
              "Husbands' knowledge of oxytocin massage in one descriptive study (30 husbands) was good, and researchers suggested counseling and training for mothers and husbands. That is the aim of this module.",
              "Key point: existing evidence shows oxytocin massage is beneficial and safe when done correctly. The best results come with frequent breastfeeding, correct latch, rest, and family support.",
            ],
          },
          {
            h: "Kapan dan berapa lama memijat?",
            hEn: "When and how long to massage?",
            p: [
              "Frekuensi: sekitar 2 kali sehari, misalnya pagi dan sore.",
              "Lama: 3-5 menit per sesi. Tidak perlu lebih lama.",
              "Waktu terbaik: sebelum ibu menyusui atau memerah ASI, agar ASI mudah mengalir saat bayi menyusu.",
              "Mulai kapan? Setelah ibu cukup pulih dan merasa mampu duduk nyaman. Bila ibu pasca operasi caesar atau ada keluhan khusus, tanyakan dulu kepada bidan atau dokter.",
            ],
            pEn: [
              "Frequency: about 2 times a day, for example morning and evening.",
              "Duration: 3-5 minutes per session. No need to go longer.",
              "Best time: before the mother breastfeeds or pumps, so milk flows easily when the baby suckles.",
              "When to start? Once the mother has recovered enough and can sit comfortably. If she had a cesarean or has specific complaints, ask a midwife or doctor first.",
            ],
          },
          {
            h: "Yang perlu disiapkan",
            hEn: "What to prepare",
            p: [
              "Kursi dengan sandaran, atau kursi menghadap meja.",
              "Bantal atau handuk tebal untuk tumpuan lengan dan kepala ibu di atas meja.",
              "Kain atau selendang untuk menutupi bagian depan tubuh ibu agar privasi terjaga.",
              "Handuk kecil. Baby oil atau lotion boleh dipakai bila ibu suka, agar tangan mudah bergerak. Bila ibu pernah alergi, jangan dipakai.",
              "Ruangan tenang, hangat, dan tidak ramai. Matikan TV atau musik keras.",
              "Segelas air putih untuk ibu setelah pijat.",
              "Persiapan diri Anda: cuci tangan dengan sabun, kuku pendek dan bersih, lepas cincin atau jam tangan. Hangatkan tangan dengan menggosokkan kedua telapak. Minta izin dan tanyakan: \"Boleh Ayah pijat punggungnya sekarang?\"",
            ],
            pEn: [
              "A chair with a backrest, or a chair facing a table.",
              "A pillow or thick towel to support the mother's arms and head on the table.",
              "A cloth or shawl to cover the mother's front to keep her private.",
              "A small towel. Baby oil or lotion may be used if the mother likes, to move the hands easily. If she has had allergies, do not use it.",
              "A quiet, warm, uncrowded room. Turn off the TV or loud music.",
              "A glass of water for the mother after the massage.",
              "Prepare yourself: wash hands with soap, keep nails short and clean, remove rings or watches. Warm your hands by rubbing palms together. Ask permission and say: \"May I massage your back now?\"",
            ],
          },
          {
            h: "Posisi ibu dan suami",
            hEn: "Mother and husband position",
            p: [
              "Ibu duduk, badan condong ke depan, lengan dilipat di atas bantal di meja, kepala bersandar pada lengan. Punggung dibuka, bagian depan tubuh ditutup kain. Anda berdiri atau duduk di belakang ibu dengan posisi yang membuat tangan Anda sejajar dengan punggungnya.",
            ],
            pEn: [
              "The mother sits, leans forward, folds her arms on a pillow on the table, and rests her head on her arms. Her back is open, the front covered with a cloth. You stand or sit behind her so your hands are level with her back.",
            ],
          },
          {
            h: "Kenali area pijat",
            hEn: "Find the massage area",
            p: [
              "Raba tonjolan tulang di pangkal leher istri (disebut C7). Dari sana, area pijat berada di sisi kiri dan kanan tulang belakang, turun hingga batas bawah tulang belikat. Jangan menekan tepat di atas tulang belakangnya.",
            ],
            pEn: [
              "Find the bony bump at the base of her neck (called C7). From there, the massage area is on the left and right of the spine, down to the bottom of the shoulder blades. Do not press directly on top of the spine.",
            ],
          },
          {
            h: "Bentuk tangan dan gerakan",
            hEn: "Hand shape and movement",
            p: [
              "Kepalkan kedua tangan dengan ibu jari menghadap ke atas. Tekan dengan sisi ibu jari, buat gerakan melingkar kecil, dan geser perlahan ke bawah di kiri dan kanan tulang belakang secara bersamaan.",
            ],
            pEn: [
              "Make fists with thumbs pointing up. Press with the thumb side, make small circular movements, and slide slowly downward on both sides of the spine at the same time.",
            ],
          },
          {
            h: "Langkah demi langkah",
            hEn: "Step by step",
            p: [
              "1. Siapkan. Cuci tangan, minta izin, atur posisi ibu. Tutupi bagian depan tubuh ibu.",
              "2. Mulai dengan usapan. Usap punggung ibu dengan telapak tangan beberapa kali agar ibu terbiasa dengan sentuhan Anda.",
              "3. Temukan titik awal. Raba tonjolan tulang di pangkal leher. Letakkan kedua ibu jari di kiri dan kanan tulang belakang, kira-kira selebar dua jari dari tulang tersebut.",
              "4. Pijat melingkar. Dengan kedua ibu jari, buat lingkaran kecil sambil menekan dengan tekanan sedang. Geser perlahan ke bawah sepanjang sisi tulang belakang sampai batas bawah tulang belikat.",
              "5. Ulangi. Setelah sampai di bawah, kembali ke atas dan ulangi gerakan yang sama selama 3-5 menit. Tanyakan: \"Tekanannya sudah pas?\"",
              "6. Akhiri dengan usapan lembut di seluruh punggung, lalu bantu ibu membetulkan posisi dan berikan segelas air. Segera susui. Ibu dapat langsung menyusui atau memerah ASI. Bantu menggendong bayi dan menyiapkan bantal menyusui.",
            ],
            pEn: [
              "1. Prepare. Wash hands, ask permission, set the mother's position. Cover the front of her body.",
              "2. Start with stroking. Stroke the mother's back with your palms several times so she gets used to your touch.",
              "3. Find the start point. Find the bony bump at the base of the neck. Place both thumbs on the left and right of the spine, about two fingers' width from that bone.",
              "4. Circular massage. With both thumbs, make small circles while pressing with medium pressure. Slide slowly downward along both sides of the spine to the bottom of the shoulder blades.",
              "5. Repeat. Once at the bottom, go back up and repeat the same motion for 3-5 minutes. Ask: \"Is the pressure just right?\"",
              "6. Finish with gentle stroking over the whole back, help the mother readjust, and give a glass of water. Breastfeed right away. She can breastfeed or pump directly. Help hold the baby and prepare a breastfeeding pillow.",
            ],
          },
          {
            h: "Tips agar pijatan terasa nyaman",
            hEn: "Tips for a comfortable massage",
            p: [
              "Tekanan harus mantap tetapi tidak menyakitkan. Bila ibu meringis, kurangi tekanan.",
              "Gerakan lambat dan teratur lebih menenangkan daripada gerakan cepat.",
              "Ajak ibu bernapas dalam dan pelan. Suasana yang tenang membantu oksitosin bekerja.",
              "Sampaikan kata-kata yang menguatkan, misalnya: \"Kamu sudah hebat, ASI-nya akan keluar pelan-pelan.\"",
              "Bila bayi menangis, dekatkan bayi dan biarkan ibu mendengar atau melihatnya. Banyak ibu justru ASI-nya mengalir saat memikirkan bayinya.",
            ],
            pEn: [
              "Pressure must be firm but not painful. If she winces, reduce pressure.",
              "Slow, steady movements are more calming than fast ones.",
              "Invite her to breathe deeply and slowly. A calm atmosphere helps oxytocin work.",
              "Say encouraging words, for example: \"You're doing great, your milk will come out slowly.\"",
              "If the baby cries, bring the baby close so she can hear or see him. Many mothers find milk flows when thinking of their baby.",
            ],
          },
          {
            h: "Kapan berhenti dan menghubungi bidan",
            hEn: "When to stop and contact a midwife",
            p: [
              "Hentikan pijat dan tanyakan bidan atau dokter bila: punggung ibu terasa nyeri bila disentuh, ada luka, ruam, bengkak, atau infeksi kulit di area pijat; ibu pernah mengalami masalah atau operasi tulang belakang, atau nyeri punggung berat; ibu pusing, lemas, atau berkeringat dingin saat dipijat; ibu merasa tidak nyaman atau tidak ingin dipijat. Hormati keputusan ibu.",
              "Pijat oksitosin tidak mengobati penyakit. Bila ASI tetap sangat sedikit setelah beberapa hari, atau bayi tidak naik berat badan, mintalah pemeriksaan bidan, dokter, atau konselor menyusui.",
            ],
            pEn: [
              "Stop massaging and ask a midwife or doctor if: her back is painful to touch, there is a wound, rash, swelling, or skin infection in the massage area; she has had spinal problems or surgery, or severe back pain; she feels dizzy, weak, or cold-sweaty while being massaged; she is uncomfortable or does not want massage. Respect her decision.",
              "Oxytocin massage does not treat disease. If milk is still very little after several days, or the baby is not gaining weight, ask a midwife, doctor, or lactation counselor for a check-up.",
            ],
          },
          {
            h: "Tanda bahaya masa nifas",
            hEn: "Postpartum warning signs",
            p: [
              "Segera ke fasilitas kesehatan bila: perdarahan banyak dari jalan lahir (membasahi pembalut dalam waktu singkat) atau bergumpal besar; demam tinggi, menggigil, atau keluar cairan berbau dari jalan lahir; payudara merah, bengkak keras, nyeri hebat, disertai demam; sakit kepala hebat, pandangan kabur, atau kejang; nyeri dada, sesak napas, atau bengkak dan nyeri di satu kaki; ibu sangat sedih, cemas berlebihan, atau tidak mampu mengurus diri atau bayi; bayi tidak mau menyusu, sangat mengantuk, demam, atau tampak kuning.",
            ],
            pEn: [
              "Go to a health facility immediately if: heavy bleeding from the birth canal (soaking a pad quickly) or large clots; high fever, chills, or foul-smelling discharge from the birth canal; red, hard-swollen, very painful breast with fever; severe headache, blurred vision, or convulsions; chest pain, shortness of breath, or swelling and pain in one leg; the mother is very sad, excessively anxious, or unable to care for herself or the baby; the baby refuses to suckle, is very sleepy, has fever, or looks yellow.",
            ],
          },
          {
            h: "Dukungan lain yang bisa Anda berikan",
            hEn: "Other support you can give",
            p: [
              "Pijat hanya salah satu bentuk dukungan. Sering kali hal sederhana di bawah ini sama pentingnya karena mengurangi kelelahan dan stres ibu.",
              "Tenaga dan waktu: mengambil alih pekerjaan rumah, menyiapkan makanan, menggendong dan menyendawakan bayi, mengganti popok.",
              "Istirahat ibu: menjaga bayi agar ibu bisa tidur siang, membatasi tamu yang terlalu lama.",
              "Makan dan minum: menyediakan makanan bergizi dan air putih di dekat ibu saat menyusui.",
              "Dukungan emosi: mendengarkan tanpa menghakimi, memuji usaha ibu, tidak membandingkan dengan ibu lain.",
              "Menyusui: menemani saat ibu menyusui, membantu posisi bayi, mendorong menyusui sesering yang bayi mau, tanpa memaksa ibu.",
              "Mencari bantuan: mengantar ibu kontrol nifas dan imunisasi bayi, menghubungi bidan bila ada tanda bahaya.",
            ],
            pEn: [
              "Massage is only one form of support. Often simple things below are equally important because they reduce the mother's fatigue and stress.",
              "Energy and time: taking over housework, preparing meals, holding and soothing the baby, changing diapers.",
              "Mother's rest: keeping the baby so she can nap, limiting overly long visits.",
              "Food and drink: providing nutritious food and water near the mother while breastfeeding.",
              "Emotional support: listening without judging, praising her effort, not comparing with other mothers.",
              "Breastfeeding: accompanying her, helping the baby's position, encouraging feeding as often as the baby wants, without forcing.",
              "Seeking help: taking her to postnatal check-ups and baby immunizations, contacting a midwife if there are warning signs.",
            ],
          },
          {
            h: "Bagaimana tahu ASI cukup?",
            hEn: "How to tell milk is enough?",
            p: [
              "Tanda-tanda umum bahwa bayi mendapat ASI cukup: bayi tampak puas dan tenang setelah menyusu, lalu tidur; bayi sering buang air kecil (umumnya sekitar 6 kali atau lebih per hari setelah beberapa hari pertama) dan buang air besar teratur; berat badan bayi naik sesuai yang dipantau bidan atau posyandu.",
              "Bila Anda ragu, jangan langsung memberi susu formula. Konsultasikan dulu dengan bidan atau konselor menyusui.",
            ],
            pEn: [
              "Common signs a baby is getting enough milk: the baby seems satisfied and calm after feeding, then sleeps; the baby urinates often (usually about 6 or more times a day after the first few days) and has regular bowel movements; the baby's weight gains as tracked by a midwife or posyandu.",
              "If you are unsure, do not immediately give formula. Consult a midwife or lactation counselor first.",
            ],
          },
          {
            h: "Latihan: Kuis singkat",
            hEn: "Practice: Short quiz",
            p: [
              "Pilih jawaban yang paling tepat. Kunci jawaban ada di akhir.",
              "1. Hormon yang berperan mendorong ASI keluar dari payudara adalah... a. Prolaktin b. Oksitosin c. Insulin d. Estrogen",
              "2. Pijat oksitosin dilakukan pada... a. Perut ibu b. Payudara ibu c. Punggung di kiri dan kanan tulang belakang d. Telapak kaki",
              "3. Area pijat dimulai dari... a. Pinggang b. Tonjolan tulang pangkal leher c. Bahu paling luar d. Tulang ekor",
              "4. Lama pijat yang dianjurkan tiap sesi adalah sekitar... a. 30 detik b. 3-5 menit c. 1 jam d. Sampai ibu tertidur",
              "5. Setelah pijat, sebaiknya ibu... a. Langsung tidur b. Mandi air dingin c. Segera menyusui atau memerah ASI d. Berpuasa",
              "6. Bila ibu meringis kesakitan saat dipijat, suami harus... a. Menekan lebih kuat b. Mengurangi tekanan atau menghentikan c. Terus sampai selesai d. Memijat lebih cepat",
              "7. Manakah yang termasuk tanda bahaya nifas? a. Ibu haus b. Perdarahan banyak dan demam tinggi c. Bayi sendawa d. Ibu mengantuk setelah menyusui",
              "8. Pernyataan yang paling tepat tentang pijat oksitosin adalah... a. Menjamin ASI pasti banyak b. Pengganti menyusui c. Pendukung yang bermanfaat bersama menyusui sering dan dukungan keluarga d. Wajib dilakukan setiap jam",
              "Kunci jawaban: 1-b, 2-c, 3-b, 4-b, 5-c, 6-b, 7-b, 8-c.",
            ],
            pEn: [
              "Choose the best answer. Answer key at the end.",
              "1. The hormone that pushes milk out of the breast is... a. Prolactin b. Oxytocin c. Insulin d. Estrogen",
              "2. Oxytocin massage is done on... a. Mother's belly b. Mother's breast c. Back on the left and right of the spine d. Soles of the feet",
              "3. The massage area starts from... a. Waist b. Bony bump at the base of the neck c. Outer shoulder d. Tailbone",
              "4. Recommended session length is about... a. 30 seconds b. 3-5 minutes c. 1 hour d. Until she falls asleep",
              "5. After massage, the mother should... a. Sleep immediately b. Take a cold bath c. Breastfeed or pump right away d. Fast",
              "6. If the mother winces in pain, the husband should... a. Press harder b. Reduce pressure or stop c. Continue to finish d. Massage faster",
              "7. Which is a postpartum warning sign? a. Thirst b. Heavy bleeding and high fever c. Baby passing gas d. Sleepiness after feeding",
              "8. The most accurate statement about oxytocin massage is... a. Guarantees abundant milk b. Replaces breastfeeding c. A helpful add-on together with frequent breastfeeding and family support d. Must be done every hour",
              "Answer key: 1-b, 2-c, 3-b, 4-b, 5-c, 6-b, 7-b, 8-c.",
            ],
          },
          {
            h: "Lembar observasi keterampilan",
            hEn: "Skills observation sheet",
            p: [
              "Minta bidan, kader, atau anggota keluarga mengamati Anda saat berlatih, lalu beri tanda centang.",
              "1. Mencuci tangan dan menyiapkan alat/tempat.",
              "2. Meminta izin dan menjelaskan tujuan pijat kepada ibu.",
              "3. Mengatur posisi ibu (condong ke depan, lengan bertumpu bantal).",
              "4. Menjaga privasi (bagian depan tubuh ibu tertutup kain).",
              "5. Menemukan titik awal di tonjolan tulang pangkal leher.",
              "6. Meletakkan ibu jari di kiri dan kanan tulang belakang (bukan di atas tulang).",
              "7. Membuat gerakan melingkar kecil dengan tekanan sedang.",
              "8. Bergerak dari atas ke bawah sampai batas bawah tulang belikat.",
              "9. Memijat selama 3-5 menit dan menanyakan kenyamanan ibu.",
              "10. Mengakhiri dengan usapan lembut dan memberi minum.",
              "11. Membantu ibu segera menyusui atau memerah ASI.",
              "12. Menyebutkan minimal 3 tanda bahaya nifas.",
            ],
            pEn: [
              "Ask a midwife, cadre, or family member to observe you practicing, then tick.",
              "1. Washing hands and preparing tools/space.",
              "2. Asking permission and explaining the massage purpose to the mother.",
              "3. Setting the mother's position (leaning forward, arms on pillow).",
              "4. Keeping privacy (front of body covered).",
              "5. Finding the start point at the bony bump at the base of the neck.",
              "6. Placing thumbs on the left and right of the spine (not on the bone).",
              "7. Making small circular movements with medium pressure.",
              "8. Moving from top to bottom to the bottom of the shoulder blades.",
              "9. Massaging for 3-5 minutes and asking about comfort.",
              "10. Finishing with gentle stroking and giving water.",
              "11. Helping the mother breastfeed or pump right away.",
              "12. Naming at least 3 postpartum warning signs.",
            ],
          },
          {
            h: "Catatan harian pijat (7 hari)",
            hEn: "Daily massage journal (7 days)",
            p: [
              "Isi setiap hari agar Anda dan ibu bisa melihat perkembangan. Catatan ini bukan alat diagnosis.",
              "Hari 1-7: pagi, sore, bayi buang air kecil (kali/hari), catatan (kenyamanan ibu, perilaku bayi).",
              "Modul ini bersifat edukasi dan tidak menggantikan pemeriksaan serta nasihat tenaga kesehatan. Bila ada keluhan atau tanda bahaya, segera ke bidan, dokter, atau fasilitas kesehatan terdekat.",
            ],
            pEn: [
              "Fill in daily so you and the mother can see progress. This record is not a diagnostic tool.",
              "Days 1-7: morning, afternoon, baby wet diapers (times/day), note (mother's comfort, baby's behavior).",
              "This module is educational and does not replace examination or advice from health workers. If there is any complaint or warning sign, go immediately to a midwife, doctor, or nearest health facility.",
            ],
          },
        ],
        takeaways: [
          "Pijat oksitosin adalah pendukung, bukan pengganti. Cara utama melancarkan ASI tetap menyusui sesering mungkin dengan perlekatan yang benar.",
          "Pijat dilakukan atas izin dan kenyamanan istri. Bila istri tidak nyaman, hentikan.",
          "Bukti yang ada menunjukkan pijat oksitosin bermanfaat dan aman bila dilakukan dengan benar; pandang sebagai pelengkap, bukan jaminan ASI pasti melimpah.",
          "Manfaat terbaik diperoleh bersama menyusui sering, perlekatan benar, istirahat, dan dukungan keluarga.",
          "Sekitar 2 kali sehari selama 3-5 menit, sebelum menyusui atau memerah ASI; tekanan mantap tetapi tidak menyakitkan.",
          "Kenali tanda bahaya masa nifas dan bayi; bila ragu, konsultasikan bidan, dokter, atau konselor menyusui.",
        ],
        takeawaysEn: [
          "Oxytocin massage is a support, not a replacement. The main way to increase milk is frequent breastfeeding with correct latch.",
          "Massage is done with the wife's permission and comfort. If she is not comfortable, stop.",
          "Existing evidence shows oxytocin massage is beneficial and safe when done correctly; see it as an add-on, not a guarantee of abundant milk.",
          "The best results come with frequent breastfeeding, correct latch, rest, and family support.",
          "About 2 times a day for 3-5 minutes, before breastfeeding or pumping; firm but painless pressure.",
          "Know postpartum and baby warning signs; if unsure, consult a midwife, doctor, or lactation counselor.",
        ],
        danger: "Hentikan pijat bila ibu nyeri, punggung ada luka/ruam/bengkak/infeksi, ibu pusing atau berkeringat dingin, atau ibu tidak nyaman. Segera ke fasilitas kesehatan bila perdarahan banyak atau bergumpal besar, demam tinggi + menggigil + keluar cairan berbau dari jalan lahir, payudara merah bengkak keras nyeri hebat + demam, sakit kepala hebat + pandangan kabur atau kejang, nyeri dada + sesak napas, bengkak nyeri satu kaki, ibu sangat sedih atau tidak mampu mengurus diri/bayi, atau bayi tidak mau menyusu + sangat mengantuk + demam + tampak kuning. Bila ASI tetap sangat sedikit setelah beberapa hari atau bayi tidak naik berat badan, minta pemeriksaan bidan, dokter, atau konselor menyusui. Pijat oksitosin tidak mengobati penyakit.",
        dangerEn: "Stop massaging if she is in pain, her back has a wound/rash/swelling/infection, she feels dizzy or cold-sweaty, or she is not comfortable. Go to a health facility immediately for heavy bleeding or large clots, high fever + chills + foul discharge from the birth canal, red hard-swollen very painful breast + fever, severe headache + blurred vision or convulsions, chest pain + shortness of breath, swelling and pain in one leg, the mother is very sad or cannot care for herself/baby, or the baby refuses to suckle + is very sleepy + has fever + looks yellow. If milk is still very little after several days or the baby is not gaining weight, ask a midwife, doctor, or lactation counselor for a check-up. Oxytocin massage does not treat disease.",
        faqs: [
          { q: "Apakah pijat oksitosin menggantikan menyusui?", a: "Tidak. Pijat oksitosin adalah pendukung, bukan pengganti. Cara utama melancarkan ASI tetap menyusui sesering mungkin dengan perlekatan yang benar.", qEn: "Does oxytocin massage replace breastfeeding?", aEn: "No. Oxytocin massage is a support, not a replacement. The main way to increase milk is frequent breastfeeding with correct latch." },
          { q: "Apakah pijat oksitosin mengobati penyakit?", a: "Tidak. Pijat oksitosin membantu melancarkan ASI dan merelaksasi ibu, tidak mengobati penyakit. Bila ada keluhan atau tanda bahaya, konsultasikan bidan atau dokter.", qEn: "Does oxytocin massage treat disease?", aEn: "No. Oxytocin massage helps milk flow and relaxes the mother, it does not treat disease. If there is any complaint or warning sign, consult a midwife or doctor." },
          { q: "Berapa sering dan berapa lama memijat?", a: "Sekitar 2 kali sehari, misalnya pagi dan sore, selama 3-5 menit per sesi, sebelum ibu menyusui atau memerah ASI.", qEn: "How often and how long to massage?", aEn: "About 2 times a day, for example morning and evening, for 3-5 minutes per session, before breastfeeding or pumping." },
          { q: "Siapa yang bisa memijat?", a: "Suami atau pendamping yang diberi izin ibu, tanpa latar belakang kesehatan. Pijat dilakukan atas izin dan kenyamanan istri.", qEn: "Who can massage?", aEn: "A husband or partner given permission by the mother, no health background needed. Massage is done with the wife's permission and comfort." },
          { q: "Apakah aman bila ibu pasca operasi caesar?", a: "Tanyakan dulu kepada bidan atau dokter, dan hentikan bila punggung terasa nyeri, ada luka, atau ibu tidak nyaman.", qEn: "Is it safe if the mother had a cesarean?", aEn: "Ask a midwife or doctor first, and stop if her back hurts, there is a wound, or she is not comfortable." },
          { q: "Apakah pijat oksitosin berpengaruh pada produksi ASI?", a: "Hampir semua kajian melaporkan pijat oksitosin membantu produksi dan kelancaran ASI, aman, dan tidak menyakitkan, tetapi bukan jaminan ASI pasti melimpah. Manfaat terbaik diperoleh bersama menyusui sering dan dukungan keluarga.", qEn: "Does oxytocin massage affect milk production?", aEn: "Nearly all studies report oxytocin massage helps milk production and flow, is safe and painless, but it is not a guarantee of abundant milk. Best results come with frequent breastfeeding and family support." },
        ],
        sources: [
          "Agrawal, J., Chakole, S., & Sachdev, C. (2022). The role of fathers in promoting exclusive breastfeeding. Cureus. https://doi.org/10.7759/cureus.30363",
          "Apreliasari, H., Risnawati, & Soejarwo, F. K. Pengaruh pijat oksitosin dibandingkan intervensi lain terhadap produksi ASI pada ibu nifas: literature review. Indonesian Journal of Midwifery (IJM). jurnal.unw.ac.id/index.php/ijm",
          "Handayani, Djamil, M., Wahyuni, S., & Wigya M, S. (2022). Massage and back massage on breast milk production of postpartum mothers: systematic literature review. Journal of Research in Social Science, Economics, and Management (JRSSEM), 1(9), 1302-1315.",
          "Indanah, Karyati, S., & Widyawati, F. S. A. (2023). Pijat OKE (oksitosin kombinasi endorfin) mampu meningkatkan produksi ASI ibu nifas. Jurnal Ilmu Keperawatan dan Kebidanan, 14(2), 403-410.",
          "Muhsanatia, K., & Sulastri. (2024). The effectiveness of oxytocin massage on breast milk production: a literature review. Malahayati International Journal of Nursing and Health Science, 7(2), 214-223. https://doi.org/10.33024/minh.v7i2.245",
          "Pengaruh pijat oksitosin oleh suami terhadap peningkatan produksi ASI pada ibu nifas. (2019). Jurnal Keperawatan Silampari, 2(2), 66-. https://doi.org/10.31539/jks.v2i2.529",
          "Pengetahuan dan sikap suami tentang pijat oksitosin pada ibu menyusui. Jurnal Oksitosin. journal.ibrahimy.ac.id",
          "Tinjauan naratif: Efektivitas pijat oksitosin dalam asuhan kebidanan pada masa nifas dan menyusui. Jurnal JAKASAKTI. jurnal.undhirabali.ac.id",
          "Wahyuningsih, S., Hayati, N., Musviro, & Agustiana, R. Oxytocin massage streamlining breast milk: literature review. Universitas Jember (repository.unej.ac.id).",
          "Effectiveness of different massage techniques for breastfeeding mothers to increase milk production: a systematic review. (2021). Pacific Rim International Journal of Nursing Research, Januari-Maret 2021. Mahidol University.",
          "World Health Organization. (2014). WHO recommendations on postnatal care of the mother and newborn; dan WHO recommendations on maternal and newborn care for a positive postnatal experience (2022).",
          "World Health Organization, Western Pacific. Breastfeeding (health topics). who.int/westernpacific/health-topics/detail/breastfeeding",
          "Catatan penyusun: ilustrasi dibuat khusus untuk modul ini sebagai skema belajar. Modul bersifat edukasi dan tidak menggantikan pemeriksaan serta nasihat tenaga kesehatan.",
        ],
      },
    ],
  },
  {
    slug: "nifas-menyusui",
    title: "Nifas dan Menyusui",
    titleEn: "Postpartum and Breastfeeding",
    desc: "Pemulihan ibu dan laktasi.",
    descEn: "Mother recovery and lactation.",
    icon: "lucide:flower-2",
    lessons: [
      {
        slug: "nifas-42-hari",
        theme: "nifas-menyusui",
        title: "Masa Nifas 42 Hari",
        titleEn: "The 42 Day Postpartum Period",
        desc: "Jadwal kunjungan nifas dan perubahan lokia.",
        descEn: "Postpartum visit schedule and lochia changes.",
        minutes: 5,
        minutesEn: 5,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui lamanya masa nifas di Indonesia.", textEn: "Knowing the postpartum period length in Indonesia." },
          { text: "Mengetahui jadwal kunjungan nifas KF1 sampai KF4.", textEn: "Knowing the KF1 to KF4 postpartum visit schedule." },
        ],
        objectivesEn: [
          { text: "Knowing the postpartum period length in Indonesia.", textEn: "Knowing the postpartum period length in Indonesia." },
          { text: "Knowing the KF1 to KF4 postpartum visit schedule.", textEn: "Knowing the KF1 to KF4 postpartum visit schedule." },
        ],
        sections: [
          {
            h: "Masa nifas",
            hEn: "Postpartum period",
            p: [
              "Masa nifas di Indonesia 42 hari.",
              "Lokia normal 2 sampai 6 minggu. Awal merah terang, lalu coklat dan kekuningan.",
            ],
            pEn: [
              "Postpartum in Indonesia lasts 42 days.",
              "Lochia is normal for 2 to 6 weeks. It starts bright red, then brown and yellow.",
            ],
          },
          {
            h: "Jadwal kunjungan",
            hEn: "Visit schedule",
            p: [
              "KF1 6 sampai 48 jam, KF2 hari 3 sampai 7, KF3 hari 8 sampai 28, KF4 hari 29 sampai 42.",
            ],
            pEn: [
              "KF1 at 6 to 48 hours, KF2 day 3 to 7, KF3 day 8 to 28, KF4 day 29 to 42.",
            ],
          },
        ],
        takeaways: [
          "Masa nifas 42 hari.",
          "Kunjung KF1 6 sampai 48 jam pasca persalinan.",
        ],
        takeawaysEn: [
          "Postpartum lasts 42 days.",
          "KF1 visit at 6 to 48 hours after birth.",
        ],
        danger: "Periksa bila perdarahan membasuki lebih dari 1 pembalat per jam selama 2 jam.",
        dangerEn: "Check for bleeding soaking more than 1 pad per hour for 2 hours.",
        faqs: [
          { q: "Berapa hari nifas di Indonesia?", a: "42 hari. Kunjungan minimal 4 kali sesuai Kemenkes.", qEn: "How many postpartum days in Indonesia?", aEn: "42 days. Minimum 4 visits according to Kemenkes." },
        ],
        sources: [
          "Buku Panduan Asuhan Nifas, Kementerian Kesehatan RI.",
        ],
      },
      {
        slug: "menyusui-asi-lancar",
        theme: "nifas-menyusui",
        title: "ASI dan Menyusui Lancar",
        titleEn: "Breastfeeding and Milk Supply",
        desc: "Pelekatan, frekuensi menyusui, dan tanda ASI cukup.",
        descEn: "Latch, feeding frequency, and signs of sufficient milk.",
        minutes: 6,
        minutesEn: 6,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui tanda ASI cukup dari frekuensi menyusui.", textEn: "Knowing the signs of sufficient breast milk from feeding frequency." },
          { text: "Mengetahui cara menyusui yang benar.", textEn: "Knowing the correct breastfeeding technique." },
        ],
        objectivesEn: [
          { text: "Knowing the signs of sufficient breast milk from feeding frequency.", textEn: "Knowing the signs of sufficient breast milk from feeding frequency." },
          { text: "Knowing the correct breastfeeding technique.", textEn: "Knowing the correct breastfeeding technique." },
        ],
        sections: [
          {
            h: "Pelekatan",
            hEn: "Latch",
            p: [
              "Perut bayi menempel perut ibu. Mulut terbuka lebar, bibir dower, dagu menempel payudara.",
              "Susui 8 sampai 12 kali sehari tiap 2 sampai 3 jam.",
            ],
            pEn: [
              "The baby presses the mother's belly. Mouth opens wide, lips flanged, chin on the breast.",
              "Breastfeed 8 to 12 times a day every 2 to 3 hours.",
            ],
          },
          {
            h: "ASI cukup",
            hEn: "Enough milk",
            p: [
              "BAK 6 kali sehari tanda ASI cukup. Susui 8 sampai 12 kali sehari tiap 2 sampai 3 jam.",
              "Kolostrum kental hari 1 sampai 3 sudah cukup untuk bayi.",
            ],
            pEn: [
              "Six feeds a day is the sign of enough milk. Breastfeed 8 to 12 times a day every 2 to 3 hours.",
              "Thick colostrum in days 1 to 3 is enough for the baby.",
            ],
          },
        ],
        takeaways: [
          "Susui 8 sampai 12 kali sehari.",
          "Pelekatan benar mendorong ASI keluar.",
        ],
        takeawaysEn: [
          "Breastfeed 8 to 12 times a day.",
          "A correct latch helps milk release.",
        ],
        danger: "Segera ke faskes bila payudara bengkak keras disertai demam.",
        dangerEn: "Go to a facility right away for hard breast swelling with fever.",
        faqs: [
          { q: "Berapa frekuensi menyusui yang normal?", a: "8 sampai 12 kali sehari tiap 2 sampai 3 jam. BAK 6 kali sehari tanda ASI cukup.", qEn: "How often is normal breastfeeding?", aEn: "8 to 12 times a day every 2 to 3 hours. Six feeds a day is enough." },
        ],
        sources: [
          "Buku Kesehatan Ibu dan Anak (KIA), Kementerian Kesehatan RI.",
        ],
      },
    ],
  },
  {
    slug: "bayi-baru-lahir",
    title: "Bayi Baru Lahir",
    titleEn: "Newborn Care",
    desc: "Perawatan tali pusat, IMD, dan imunisasi awal.",
    descEn: "Umbilical cord care, early initiation, and early vaccines.",
    icon: "lucide:milk",
    lessons: [
      {
        slug: "tali-pusat",
        theme: "bayi-baru-lahir",
        title: "Perawatan Tali Pusat",
        titleEn: "Caring for the Umbilical Cord",
        desc: "Cara menjaga tali pusat kering, bersih, dan lepas tepat waktu.",
        descEn: "How to keep the cord dry, clean, and cut on time.",
        minutes: 4,
        minutesEn: 4,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui cara menjaga tali pusat.", textEn: "Knowing how to care for the umbilical cord." },
          { text: "Mengetahui kapan tali pusat harus lepas.", textEn: "Knowing when the cord should be cut." },
        ],
        objectivesEn: [
          { text: "Knowing how to care for the umbilical cord.", textEn: "Knowing how to care for the umbilical cord." },
          { text: "Knowing when the cord should be cut.", textEn: "Knowing when the cord should be cut." },
        ],
        sections: [
          {
            h: "Perawatan",
            hEn: "Care",
            p: [
              "Biarkan tali pusat kering dan terbuka. Lipat popok di bawahnya.",
              "Bersihkan dengan air matang bila kotor.",
            ],
            pEn: [
              "Let the cord dry and stay open. Fold the diaper below it.",
              "Clean with clean water if it is dirty.",
            ],
          },
          {
            h: "Lepas",
            hEn: "Cutting",
            p: [
              "Lepas normal hari ke 5 sampai 15. Periksa bila merah meluas, bernanah, atau berbau.",
            ],
            pEn: [
              "Normal to cut at day 5 to 15. Check for spreading redness, pus, or smell.",
            ],
          },
        ],
        takeaways: [
          "Biarkan tali pusat kering.",
          "Lepas hari ke 5 sampai 15.",
        ],
        takeawaysEn: [
          "Let the cord dry.",
          "Cut at day 5 to 15.",
        ],
        danger: "Tunda pemeriksaan bila tali pusat bernanah atau bayi demam.",
        dangerEn: "Delay checks if the cord gets infected or the baby has a fever.",
        faqs: [
          { q: "Berapa hari lepas tali pusat normal?", a: "Hari ke 5 sampai 15 setelah lahir. Periksa bila ada tanda infeksi.", qEn: "When is cord cutting normal?", aEn: "At day 5 to 15 after birth. Check for signs of infection." },
        ],
        sources: [
          "Buku Saku Pelayanan Kesehatan Neonatal Esensial, Kementerian Kesehatan RI.",
        ],
      },
      {
        slug: "kebutuhan-bayi",
        theme: "bayi-baru-lahir",
        title: "IMD, ASI, dan Imunisasi Awal",
        titleEn: "Early Initiation, Breastfeeding, and Vaccines",
        desc: "Inisiasi menyusui dini, kolostrum, dan vaksin hari pertama.",
        descEn: "Early breastfeeding initiation, colostrum, and first day vaccines.",
        minutes: 5,
        minutesEn: 5,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui tujuan IMD dalam 1 jam pertama.", textEn: "Knowing the purpose of early initiation within 1 hour." },
          { text: "Mengetahui vaksin hari pertama bayi.", textEn: "Knowing the first day vaccines for the baby." },
        ],
        objectivesEn: [
          { text: "Knowing the purpose of early initiation within 1 hour.", textEn: "Knowing the purpose of early initiation within 1 hour." },
          { text: "Knowing the first day vaccines for the baby.", textEn: "Knowing the first day vaccines for the baby." },
        ],
        sections: [
          {
            h: "IMD",
            hEn: "Early initiation",
            p: [
              "IMD dilakukan dalam 1 jam pertama setelah lahir dengan kontak kulit ke kulit.",
              "Kolostrum kental hari 1 sampai 3 sudah cukup untuk bayi.",
            ],
            pEn: [
              "Early initiation is done within 1 hour after birth with skin to skin contact.",
              "Thick colostrum in days 1 to 3 is enough for the baby.",
            ],
          },
          {
            h: "Imunisasi",
            hEn: "Vaccines",
            p: [
              "HB 0 kurang dari 24 jam, BCG dan Polio 0 saat baru lahir.",
              "DPT, Hib, Polio, dan PCV di bulan 2, 3, dan 4.",
            ],
            pEn: [
              "Hepatitis B at 0 less than 24 hours, BCG and Polio at birth.",
              "DPT, Hib, Polio, and PCV at months 2, 3, and 4.",
            ],
          },
        ],
        takeaways: [
          "IMD dalam 1 jam pertama.",
          "HB 0 sebelum 24 jam, BCG dan Polio 0.",
        ],
        takeawaysEn: [
          "Early initiation within 1 hour.",
          "Hepatitis B before 24 hours, BCG and Polio at birth.",
        ],
        danger: "Bila bayi kuning dalam 24 jam pertama atau sampai telapak, ke faskes hari itu untuk fototerapi.",
        dangerEn: "Go to a facility the same day if the baby is yellow within 24 hours or until 2 days of age.",
        faqs: [
          { q: "Apa yang dilakukan bayi dalam 1 jam pertama?", a: "IMD dengan kontak kulit ke kulit. Kolostrum kental sudah cukup.", qEn: "What happens in the first hour of life?", aEn: "Early initiation with skin to skin. Thick colostrum is enough." },
        ],
        sources: [
          "Buku Saku Pelayanan Kesehatan Neonatal Esensial, Kementerian Kesehatan RI.",
        ],
      },
    ],
  },
  {
    slug: "tumbuh-kembang-anak",
    title: "Tumbuh Kembang Anak",
    titleEn: "Child Growth",
    desc: "MPASI, imunisasi, dan stimulasi tumbuh kembang.",
    descEn: "Solids, vaccines, and growth stimulation.",
    icon: "lucide:syringe",
    lessons: [
      {
        slug: "mpasi-6-bulan",
        theme: "tumbuh-kembang-anak",
        title: "MPASI Pertama 6 Bulan",
        titleEn: "First Solid Foods at 6 Months",
        desc: "Tekstur, porsi, dan aturan MPASI aman.",
        descEn: "Texture, portions, and safe starting rules for solids.",
        minutes: 6,
        minutesEn: 6,
        level: "Sedang",
        levelEn: "Intermediate",
        objectives: [
          { text: "Mengetahui usia aman untuk MPASI.", textEn: "Knowing the safe age for starting solids." },
          { text: "Mengetahui aturan tekstur dan porsi MPASI.", textEn: "Knowing texture and portion rules for solids." },
        ],
        objectivesEn: [
          { text: "Knowing the safe age for starting solids.", textEn: "Knowing the safe age for starting solids." },
          { text: "Knowing texture and portion rules for solids.", textEn: "Knowing texture and portion rules for solids." },
        ],
        sections: [
          {
            h: "Mulai MPASI",
            hEn: "Starting solids",
            p: [
              "Mulai tepat 6 bulan dengan tekstur saring kental.",
              "ASI lanjut sampai 2 tahun. Protein hewani tiap hari seperti telur, ikan, atau ayam.",
            ],
            pEn: [
              "Start at 6 months with thick mashed texture.",
              "Breast milk continues until age 2. Animal protein daily like eggs, fish, or chicken.",
            ],
          },
          {
            h: "Aturan",
            hEn: "Rules",
            p: [
              "Batasi susu maksimal 500 ml sehari supaya lapar saat makan.",
              "Hindari garam dan gula di bawah 1 tahun.",
            ],
            pEn: [
              "Limit milk to 500 ml per day so the child is hungry for meals.",
              "Avoid salt and sugar before age 1.",
            ],
          },
        ],
        takeaways: [
          "Mulai tepat 6 bulan.",
          "ASI sampai 2 tahun.",
        ],
        takeawaysEn: [
          "Start solids at 6 months.",
          "Breast milk until age 2.",
        ],
        danger: "Ke faskes bila muntah dan diare berat setelah MPASI, ruam meluas plus sesak, atau anak menolak makan lebih dari 2 minggu.",
        dangerEn: "Go to a facility for severe vomiting and diarrhea after starting solids, spreading rash with breathing trouble, or the child refusing food over 2 weeks.",
        faqs: [
          { q: "Kapan bayi boleh mulai MPASI?", a: "Tepat 6 bulan. Tekstur saring kental. ASI lanjut sampai 2 tahun.", qEn: "When can a baby start solids?", aEn: "At 6 months. Thick texture. Breast milk until age 2." },
        ],
        sources: [
          "Pedoman Pemberian Makan Bayi dan Anak, Kementerian Kesehatan RI.",
        ],
      },
      {
        slug: "imunisasi-anak",
        theme: "tumbuh-kembang-anak",
        title: "Imunisasi Anak",
        titleEn: "Child Immunization",
        desc: "Jadwal imunisasi dasar berdasarkan usia dan reaksi aman.",
        descEn: "Basic immunization schedule by age and safe reactions.",
        minutes: 5,
        minutesEn: 5,
        level: "Dasar",
        levelEn: "Beginner",
        objectives: [
          { text: "Mengetahui jadwal imunisasi dasar bayi.", textEn: "Knowing the basic baby immunization schedule." },
          { text: "Mengetahui reaksi aman setelah imunisasi.", textEn: "Knowing safe reactions after immunization." },
        ],
        objectivesEn: [
          { text: "Knowing the basic baby immunization schedule.", textEn: "Knowing the basic baby immunization schedule." },
          { text: "Knowing safe reactions after immunization.", textEn: "Knowing safe reactions after immunization." },
        ],
        sections: [
          {
            h: "Jadwal",
            hEn: "Schedule",
            p: [
              "HB 0 kurang dari 24 jam, BCG dan Polio 0 saat baru lahir.",
              "DPT, Hib, Polio, dan PCV di bulan 2, 3, dan 4. Campak MR di 9 bulan.",
            ],
            pEn: [
              "Hepatitis B at 0 before 24 hours, BCG and Polio at birth.",
              "DPT, Hib, Polio, and PCV at months 2, 3, and 4. Measles Rubella at 9 months.",
            ],
          },
          {
            h: "Reaksi aman",
            hEn: "Safe reactions",
            p: [
              "Demam ringan setelah DPT itu wajar. Pantau ke faskes bila lebih.",
              "Bawa buku KIA tiap kunjungan.",
            ],
            pEn: [
              "Mild fever after DPT is normal. Check with a facility if it is worse.",
              "Bring the KIA book each visit.",
            ],
          },
        ],
        takeaways: [
          "HB 0 sebelum 24 jam, BCG dan Polio 0.",
          "Demam ringan setelah DPT wajar.",
        ],
        takeawaysEn: [
          "Hepatitis B before 24 hours, BCG and Polio at birth.",
          "Mild fever after DPT is normal.",
        ],
        danger: "Ke faskes bila demam lebih dari 3 hari, kejang, sesak, atau dehidrasi.",
        dangerEn: "Go to a facility for fever over 3 days, seizures, breathing trouble, or dehydration.",
        faqs: [
          { q: "Apa reaksi normal setelah imunisasi?", a: "Demam ringan setelah DPT itu wajar. Bila demam berat, kejang, atau sesak, ke faskes.", qEn: "What is a normal reaction after immunization?", aEn: "Mild fever after DPT is normal. For high fever, seizures, or breathing trouble, go to a facility." },
        ],
        sources: [
          "Pedoman Wajib Imunisasi Nasional, Kementerian Kesehatan RI.",
        ],
      },
    ],
  },
  {
    slug: "reproduksi-kb",
    title: "Reproduksi dan Keluarga Berencana",
    titleEn: "Reproduction and Family Planning",
    desc: "Pilihan kontrasepsi aman untuk ibu hamil dan pasca salin.",
    descEn: "Safe contraceptive choices for pregnant and postpartum women.",
    icon: "lucide:shield-check",
    lessons: [
      {
        slug: "kb-pasca-salin",
        theme: "reproduksi-kb",
        title: "KB Pasca Salin",
        titleEn: "Postpartum Family Planning",
        desc: "Pilihan aman untuk ibu menyusui dan batas waktu berhubungan.",
        descEn: "Safe options for breastfeeding mothers and timing of intimacy.",
        minutes: 6,
        minutesEn: 6,
        level: "Sedang",
        levelEn: "Intermediate",
        objectives: [
          { text: "Mengetahui metode kontrasepsi yang aman saat menyusui.", textEn: "Knowing the contraceptive methods safe during breastfeeding." },
          { text: "Mengetahui kapan harus membahas KB setelah persalinan.", textEn: "Knowing when to discuss family planning after birth." },
        ],
        objectivesEn: [
          { text: "Knowing the contraceptive methods safe during breastfeeding.", textEn: "Knowing the contraceptive methods safe during breastfeeding." },
          { text: "Knowing when to discuss family planning after birth.", textEn: "Knowing when to discuss family planning after birth." },
        ],
        sections: [
          {
            h: "Metode aman menyusui",
            hEn: "Safe methods while breastfeeding",
            p: [
              "IUD, implan, suntik 3 bulan, atau pil menyusui. Hindari pil kombinasi di 6 minggu pertama.",
              "Bahas KB sebelum pulang faskes atau paling lambat minggu 6.",
            ],
            pEn: [
              "IUD, implant, injection of 3 months, or breastfeeding progestin pill. Avoid combined pill in first 6 weeks.",
              "Discuss family planning before leaving the facility or by week 6.",
            ],
          },
          {
            h: "Menstruasi kembali",
            hEn: "Return of menstruation",
            p: [
              "Ovulasi bisa terjadi sebelum haid pertama. Jangan tunggu haid untuk berhubungan.",
            ],
            pEn: [
              "Ovulation can happen before the first period. Do not wait for the period.",
            ],
          },
        ],
        takeaways: [
          "IUD, implan, suntik 3 bulan aman untuk menyusui.",
          "Bahas KB sebelum minggu 6 pasca salin.",
        ],
        takeawaysEn: [
          "IUD, implant, and 3 month injection are safe while breastfeeding.",
          "Discuss family planning before week 6 postpartum.",
        ],
        danger: "Ke faskes bila perdaruhan hebat setelah pasang IUD atau nyeri perut hebat.",
        dangerEn: "Go to a facility for heavy bleeding after IUD insertion or severe abdominal pain.",
        faqs: [
          { q: "Apakah KB aman saat menyusui?", a: "Ya. IUD, implan, suntik 3 bulan, dan pil menyusui aman. Hindari pil kombinasi di 6 minggu pertama.", qEn: "Is family planning safe during breastfeeding?", aEn: "Yes. IUD, implant, 3 month injection, and breastfeeding progestin pill are safe. Avoid combined pill in first 6 weeks." },
        ],
        sources: [
          "Buku Panduan Pelayanan KB, Kementerian Kesehatan RI.",
        ],
      },
      {
        slug: "kontrasepsi-aman",
        theme: "reproduksi-kb",
        title: "Pilihan Kontrasepsi Aman untuk Ibu Hamil",
        titleEn: "Safe Contraceptive Options for Pregnant Women",
        desc: "Metode kontrasepsi yang sesuai usia kehamilan dan kondisi ibu.",
        descEn: "Contraceptive methods suitable for pregnancy age and condition.",
        minutes: 5,
        minutesEn: 5,
        level: "Sedang",
        levelEn: "Intermediate",
        objectives: [
          { text: "Mengetahui metode kontrasepsi yang aman selama kehamilan.", textEn: "Knowing the contraceptive methods safe during pregnancy." },
          { text: "Mengetahui pentingnya keputusan bersama tenaga kesehatan.", textEn: "Knowing the importance of decisions with a healthcare professional." },
        ],
        objectivesEn: [
          { text: "Knowing the contraceptive methods safe during pregnancy.", textEn: "Knowing the contraceptive methods safe during pregnancy." },
          { text: "Knowing the importance of decisions with a healthcare professional.", textEn: "Knowing the importance of decisions with a healthcare professional." },
        ],
        sections: [
          {
            h: "Metode",
            hEn: "Methods",
            p: [
              "Kontrasepsi progestin dan estrogen dianjurkan selama kehamilan. Semua metode bisa dihentikan bila diperlukan.",
            ],
            pEn: [
              "Progestin and estrogen contraceptives are recommended during pregnancy. All methods can be stopped if needed.",
            ],
          },
          {
            h: "Keputusan",
            hEn: "Decisions",
            p: [
              "Keputusan kontrasepsi harus bersama tenaga kesehatan. Jangan memilih sendiri.",
            ],
            pEn: [
              "Contraceptive decisions must be made with a healthcare professional. Do not choose alone.",
            ],
          },
        ],
        takeaways: [
          "Semua metode kontrasepsi aman selama kehamilan.",
          "Keputusan harus bersama tenaga kesehatan.",
        ],
        takeawaysEn: [
          "All contraceptive methods are safe during pregnancy.",
          "Decisions must be made with a healthcare professional.",
        ],
        danger: "Segera ke faskes bila kehamilan di luar rencana dan ibu mengalami kontraksi atau perdarungan.",
        dangerEn: "Go to a facility right away if an unplanned pregnancy brings contractions or bleeding.",
        faqs: [
          { q: "Apakah semua metode kontrasepsi aman hamil?", a: "Ya. Metode progestin dan estrogen dianjurkan. Konsultasikan ke tenaga kesehatan untuk pilihan terbaik.", qEn: "Are all contraceptive methods safe during pregnancy?", aEn: "Yes. Progestin and estrogen methods are recommended. Ask a healthcare professional for the best choice." },
        ],
        sources: [
          "WHO Medical eligibility criteria for contraceptive use, 2015.",
        ],
      },
    ],
  },
];

export const learnLessons: LearnLesson[] = learnThemes.flatMap((t) => t.lessons);

export function getLearnTheme(slug: string): LearnTheme | undefined {
  return learnThemes.find((t) => t.slug === slug);
}

export function getLearnLesson(slug: string): LearnLesson | undefined {
  return learnLessons.find((l) => l.slug === slug);
}

export function getLearnLessons(): LearnLesson[] {
  return learnLessons;
}

