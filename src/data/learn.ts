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
        title: "Kelas Oksitosin",
        titleEn: "The Oxytocin Class",
        desc: "Faktor kimia yang mengatur kontraksi rahim dan proses ASI.",
        descEn: "The chemical factor that regulates contractions and breastfeeding.",
        minutes: 6,
        minutesEn: 6,
        level: "Sedang",
        levelEn: "Intermediate",
        objectives: [
          { text: "Mengetahui fungsi oksitosin dalam proses melahirkan.", textEn: "Knowing the role of oxytocin in labor." },
          { text: "Mengetahui peran oksitosin pada proses ASI.", textEn: "Knowing the role of oxytocin in breastfeeding." },
          { text: "Mengetahui kapan tenaga kesehatan menggunakan oksitosin.", textEn: "Knowing when a healthcare professional uses oxytocin." },
        ],
        objectivesEn: [
          { text: "Knowing the role of oxytocin in labor.", textEn: "Knowing the role of oxytocin in labor." },
          { text: "Knowing the role of oxytocin in breastfeeding.", textEn: "Knowing the role of oxytocin in breastfeeding." },
          { text: "Knowing when a healthcare professional uses oxytocin.", textEn: "Knowing when a healthcare professional uses oxytocin." },
        ],
        sections: [
          {
            h: "Apa itu oksitosin",
            hEn: "What is oxytocin",
            p: [
              "Oksitosin dikeluarkan dari hypothalamus dan posterior pituitary.",
              "Oksitosin mengatur kontraksi rahim dan pelepasan susu.",
            ],
            pEn: [
              "Oxytocin is released from the hypothalamus and posterior pituitary.",
              "Oxytocin regulates uterine contractions and milk release.",
            ],
          },
          {
            h: "Pada persalinan",
            hEn: "During labor",
            p: [
              "Oksitosin naik dalam rongga rahim saat kontraksi.",
              "Oksitosin sintetis ditambahkan bila kontraksi kurang efektif atau persalinan perlu didorong.",
            ],
            pEn: [
              "Oxytocin rises in the uterine cavity during contractions.",
              "Synthetic oxytocin is added when contractions are weak or labor needs augmentation.",
            ],
          },
          {
            h: "Pada menyusui",
            hEn: "During breastfeeding",
            p: [
              "Oksitosin dilepaskan ketika bayi menyusu dengan baik.",
              "Fungsi oksitosin adalah pelepasan susu.",
            ],
            pEn: [
              "Oxytocin is released when the baby breastfeeds well.",
              "Oxytocin function is milk release.",
            ],
          },
          {
            h: "Kapan digunakan",
            hEn: "When it is used",
            p: [
              "Injeksi oksitosin diberikan bila kontraksi kurang kuat atau tidak teratur.",
              "Injeksi juga diberikan untuk mencegah kehilangan darah setelah persalinan.",
            ],
            pEn: [
              "An oxytocin injection is given when contractions are weak or irregular.",
              "The injection is also given to prevent bleeding after birth.",
            ],
          },
        ],
        takeaways: [
          "Oksitosin mengatur kontraksi rahim dan pelepasan susu.",
          "Oksitosin sintetis diberikan bila tenaga kesehatan menilai perlu.",
        ],
        takeawaysEn: [
          "Oxytocin regulates uterine contractions and milk release.",
          "Synthetic oxytocin is given when a healthcare professional deems it necessary.",
        ],
        danger: "Bila kontraksi berhenti terus atau ASI tidak keluar sama sekali, ke faskes segera.",
        dangerEn: "Go to a facility right away if contractions stop or breast milk does not come out.",
        faqs: [
          { q: "Apakah oksitosin aman untuk menyusui?", a: "Oksitosin menghasilkan susu, bukan menyusui itu sendiri. Menyusui yang tidak lancar biasanya soal refleks dan posisi.", qEn: "Is oxytocin safe for breastfeeding?", aEn: "Oxytocin produces milk, it does not replace breastfeeding itself. Poor latch issues are usually about reflex and position." },
          { q: "Apa efek samping oksitosin?", a: "Efek umum berupa kontraksi rahim dan nyeri perut setelah injksi. Efek samping berat jarang terjadi.", qEn: "What are the side effects of oxytocin?", aEn: "Common effects are uterine contractions and abdominal pain after the injection. Severe side effects are rare." },
        ],
        sources: [
          "Buku Saku Pelayanan Kesehatan Ibu di Fasilitas Kesehatan, Kementerian Kesehatan RI.",
          "WHO recommendations on intrapartum care, 2018.",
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

export function getLearnTheme(slug: string): LearnTheme | undefined {
  return learnThemes.find((t) => t.slug === slug);
}

export function getLearnLesson(slug: string): LearnLesson | undefined {
  for (const theme of learnThemes) {
    const lesson = theme.lessons.find((l) => l.slug === slug);
    if (lesson) return lesson;
  }
  return undefined;
}

export function getLearnLessons(): LearnLesson[] {
  return learnThemes.flatMap((t) => t.lessons);
}

export const learnLessons: LearnLesson[] = learnThemes.flatMap((t) => t.lessons);
