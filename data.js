/**
 * Data Kitab Taisirul Kholaq
 * Berisi teks Arab, transliterasi, terjemahan, penjelasan, amalan harian, dan kuis interaktif.
 */

const TAISIR_DATA = {
  about: {
    title: "Taisirul Kholaq",
    subtitle: "Penyederhanaan Akhlak Mulia",
    author: "Syaikh Hafizh Hasan Al-Mas'udi",
    description: "Kitab Taisirul Kholaq (تيسير الخلاق في علم الأخلاق) adalah kitab ringkas yang sangat populer di pesantren dan madrasah untuk mempelajari dasar-dasar ilmu akhlak. Kitab ini membahas pembentukan karakter mulia (akhlak mahmudah) dan pencegahan perilaku tercela (akhlak madzmudah) secara sistematis dan mudah dipahami.",
    targetAudience: "Siswa, santri pemula, dan siapapun yang ingin memperbaiki akhlak kesehariannya."
  },
  
  chapters: [
    {
      id: 1,
      title: "Mukaddimah & Akhlak",
      arabicTitle: "المقدمة و علم الأخلاق",
      description: "Pengertian akhlak serta pentingnya mempelajari ilmu akhlak untuk keselamatan dunia dan akhirat.",
      arabicText: "الأَخْلَاقُ هِيَ صِفَاتٌ تَتَّصِفُ بِهَا النَّفْسُ، فَتَصْدُرُ عَنْهَا الأَعْمَالُ بِسُهُولَةٍ مِنْ غَيْرِ حَاجَةٍ إِلَى فِكْرٍ وَرَوِيَّةٍ. وَعِلْمُ الأَخْلَاقِ هُوَ عِلْمٌ تُعْرَفُ بِهِ فَضَائِلُ النَّفْسِ وَكَيْفِيَّةُ اقْتِنَائِهَا، وَرَذَائِلُ النَّفْسِ وَكَيْفِيَّةُ التَّوَقِّي مِنْهَا.",
      transliteration: "Al-Akhlaqu hiya shifatun tattashifu bihan-nafsu, fatashduru 'anhal-a'malu bisuhuulatin min ghairi haajatin ila fikrin wa rawiyyah. Wa 'ilmul-akhlaqi huwa 'ilmun tu'rafu bihi fadha-ilun-nafsi wa kaifiyyatuqtina-iha, wa radha-ilun-nafsi wa kaifiyyatut-tawaqqi minha.",
      translation: "Akhlak adalah sifat-sifat yang tertanam di dalam jiwa, yang darinya lahir perbuatan-perbuatan dengan mudah tanpa memerlukan pemikiran dan pertimbangan yang mendalam. Sedangkan Ilmu Akhlak adalah ilmu untuk mengetahui keutamaan-keutamaan jiwa dan cara memperolehnya, serta keburukan-keburukan jiwa dan cara menghindarinya.",
      explanation: [
        "Akhlak bukanlah sekadar perilaku sesaat, melainkan karakter yang telah mendarah daging sehingga dilakukan secara spontan.",
        "Ilmu Akhlak berfungsi sebagai cermin diri untuk mendeteksi penyakit hati dan memperbaikinya.",
        "Mempelajari ilmu ini hukumnya sangat penting karena menjadi standar nilai baik buruknya tindakan seseorang di hadapan Allah dan manusia."
      ],
      dailyApplication: [
        "Membiasakan tersenyum dan menyapa orang lain secara spontan tanpa pamrih.",
        "Melakukan introspeksi diri (muhasabah) setiap malam sebelum tidur tentang tindakan seharian.",
        "Menjaga lisan dari kata-kata kasar yang dapat menyakiti hati orang lain."
      ],
      quiz: [
        {
          question: "Apa pengertian akhlak menurut Kitab Taisirul Kholaq?",
          options: [
            "Perbuatan baik yang dilakukan sesekali di depan orang banyak.",
            "Sifat yang tertanam dalam jiwa sehingga melahirkan perbuatan dengan mudah tanpa perlu berpikir keras.",
            "Pengetahuan tentang hukum-hukum fikih ibadah.",
            "Kemampuan berdebat tentang masalah agama."
          ],
          correctAnswer: 1,
          explanation: "Sesuai teks kitab, akhlak adalah sifat yang menetap dalam jiwa yang memicu tindakan secara spontan dan mudah (tanpa berpikir lama)."
        },
        {
          question: "Apa tujuan utama mempelajari Ilmu Akhlak?",
          options: [
            "Agar dipuji sebagai orang saleh oleh masyarakat.",
            "Untuk mengetahui keutamaan jiwa dan cara meraihnya, serta keburukan jiwa dan cara menghindarinya.",
            "Untuk mencari kelemahan dan kesalahan akhlak orang lain.",
            "Agar bisa menghafal istilah-istilah bahasa Arab dengan cepat."
          ],
          correctAnswer: 1,
          explanation: "Ilmu akhlak bertujuan memandu kita mengenali sifat mulia untuk dipraktikkan dan sifat buruk untuk dijauhi."
        }
      ]
    },
    {
      id: 2,
      title: "Taqwa (Takwa)",
      arabicTitle: "التقوى",
      description: "Fondasi utama seluruh akhlak mulia, yaitu menjalankan perintah Allah dan menjauhi larangan-Nya.",
      arabicText: "التَّقْوَى هِيَ امْتِثَالُ أَوَامِرِ اللهِ تَعَالَى وَاجْتِنَابُ نَوَاهِيهِ فِي السِّرِّ وَالعَلَانِيَةِ. وَهِيَ مِلَاكُ الخَيْرَاتِ وَأَسَاسُ الفَضَائِلِ.",
      transliteration: "At-Taqwa hiya-mtitsalu awamirillah ta'ala wajtinabu nawahihi fis-sirri wal-'alaniyyah. Wa hiya milaakul-khairati wa asasul-fadha-il.",
      translation: "Takwa adalah melaksanakan perintah-perintah Allah Ta'ala dan menjauhi larangan-larangan-Nya, baik dalam keadaan sunyi (sembunyi-sembunyi) maupun ramai (terang-terangan). Takwa adalah poros segala kebaikan dan fondasi keutamaan.",
      explanation: [
        "Takwa bukan hanya dilakukan saat di masjid atau di depan orang lain, melainkan juga saat sendirian di mana tidak ada manusia yang melihat.",
        "Kata kunci takwa ada dua: Imtitsalul Awamir (patuh perintah) dan Ijtinabul Nawahi (jauhi larangan).",
        "Takwa adalah kunci utama ketenangan hati dan kemudahan dalam urusan hidup dunia serta akhirat."
      ],
      dailyApplication: [
        "Menjaga sholat lima waktu tepat pada waktunya.",
        "Menjauhi maksiat mata (seperti melihat konten negatif di HP) saat sedang sendirian di kamar.",
        "Mengingat Allah (berdzikir) dalam setiap aktivitas sehari-hari."
      ],
      quiz: [
        {
          question: "Apa definisi takwa yang tepat menurut penjelasan kitab?",
          options: [
            "Beribadah terus menerus tanpa bekerja mencari nafkah.",
            "Menjalankan perintah Allah dan menjauhi larangan-Nya, baik saat sunyi maupun ramai.",
            "Hanya menjauhi dosa besar saja sedangkan dosa kecil diabaikan.",
            "Berbuat baik kepada sesama manusia namun meninggalkan sholat."
          ],
          correctAnswer: 1,
          explanation: "Takwa mencakup ketaatan penuh pada perintah Allah dan menjauhi larangan-Nya di setiap waktu dan tempat (sirri wa 'alaniyyah)."
        },
        {
          question: "Mengapa takwa disebut sebagai 'milaakul-khairati'?",
          options: [
            "Karena takwa adalah poros atau kunci utama dari segala kebaikan.",
            "Karena takwa hanya khusus untuk para ulama terdahulu.",
            "Karena takwa membutuhkan biaya yang besar untuk mencapainya.",
            "Karena takwa membuat seseorang menjadi terkenal."
          ],
          correctAnswer: 0,
          explanation: "Takwa adalah fondasi dan pusat daya tarik segala macam akhlak mulia dan keberkahan hidup."
        }
      ]
    },
    {
      id: 3,
      title: "Adab al-Muta'allim (Etika Murid)",
      arabicTitle: "آداب المتعلم",
      description: "Etika dan sopan santun yang harus dimiliki seorang penuntut ilmu agar ilmunya berkah dan bermanfaat.",
      arabicText: "يَنْبَغِي لِلْمُتَعَلِّمِ أَنْ يُطَهِّرَ قَلْبَهُ مِنْ كُلِّ دَنَسٍ، وَأَنْ يَكُونَ مُتَوَاضِعًا لِمُعَلِّمِهِ، وَيَعْتَرِفَ بِفَضْلِهِ، وَيَتَأَدَّبَ فِي مَجْلِسِهِ.",
      transliteration: "Yanbaghi lil-muta'allimi an yuthahhira qalbahu min kulli danas, wa an yakuna mutawadhi'an limu'allimihi, wa ya'tarifa bifadhlihi, wa yata-addaba fi majlisihi.",
      translation: "Seyogyanya bagi seorang murid untuk membersihkan hatinya dari segala kotoran (penyakit hati), bersikap rendah hati (tawadhu) di hadapan gurunya, mengakui keutamaan gurunya, dan menjaga sopan santun di dalam majelis ilmu.",
      explanation: [
        "Ilmu adalah cahaya suci dari Allah, dan ia tidak akan masuk ke dalam hati yang kotor oleh kesombongan, dengki, atau niat buruk.",
        "Ketawaduan seorang murid kepada guru merupakan kunci terbukanya pintu pemahaman dan keberkahan ilmu.",
        "Menjaga adab di majelis (tidak mengobrol sendiri, memperhatikan penjelasan, bertanya dengan sopan) adalah bentuk penghormatan tinggi pada ilmu itu sendiri."
      ],
      dailyApplication: [
        "Meluruskan niat belajar: murni untuk menghilangkan kebodohan dan mencari ridha Allah, bukan untuk menyombongkan diri.",
        "Mendengarkan penjelasan guru/pengajar dengan saksama tanpa memotong pembicaraan.",
        "Mendoakan kebaikan untuk guru-guru kita setiap selesai sholat."
      ],
      quiz: [
        {
          question: "Mengapa seorang murid harus membersihkan hatinya sebelum menuntut ilmu?",
          options: [
            "Supaya bisa menghafal buku dalam sekali baca saja.",
            "Karena ilmu adalah cahaya suci yang tidak akan menempati hati yang kotor/berpenyakit.",
            "Agar bisa mendapatkan nilai paling tinggi di kelas.",
            "Hanya sebagai formalitas agar disukai oleh teman-teman."
          ],
          correctAnswer: 1,
          explanation: "Hati yang bersih dari sifat sombong dan dengki adalah wadah yang siap menampung keberkahan cahaya ilmu."
        },
        {
          question: "Bagaimana sikap murid yang benar terhadap gurunya?",
          options: [
            "Menantang pendapat guru jika dirasa kurang menarik.",
            "Tawadhu (rendah hati), mengakui keutamaannya, dan beradab sopan di majelisnya.",
            "Hanya menghormati guru ketika memerlukan nilai atau bantuan saja.",
            "Mengabaikan nasihat guru di luar kelas."
          ],
          correctAnswer: 1,
          explanation: "Rendah hati dan menjaga sopan santun di depan guru adalah kunci utama keberkahan ilmu bagi murid."
        }
      ]
    },
    {
      id: 4,
      title: "Adab al-Mu'allim (Etika Guru)",
      arabicTitle: "آداب المعلم",
      description: "Kewajiban dan sikap terpuji seorang pendidik dalam menuntun murid-muridnya.",
      arabicText: "عَلَى المُعَلِّمِ أَنْ يَكُونَ رَحِيمًا بِتَلَامِيْذِهِ، نَاصِحًا لَهُمْ، صَبُورًا عَلَى جَفَائِهِمْ، قَاصِدًا بِتَعْلِيْمِهِمْ وَجْهَ اللهِ تَعَالَى.",
      transliteration: "Alal-mu'allimi an yakuna rahiiman bitalamiidzihi, naashihan lahum, shabuuran 'ala jafa-ihim, qaashidan bita'liimihim wajhallahi ta'ala.",
      translation: "Wajib bagi seorang guru untuk bersikap kasih sayang kepada murid-muridnya, memberikan nasihat yang baik kepada mereka, sabar menghadapi kekurangajaran/kekasaran mereka, dan meniatkan pengajarannya semata-mata mencari ridha Allah Ta'ala.",
      explanation: [
        "Guru yang sukses adalah guru yang mendidik dengan hati dan kasih sayang, menganggap murid seperti anak sendiri.",
        "Kesabaran adalah modal utama guru ketika menghadapi murid yang lambat memahami pelajaran atau kurang sopan perilakunya.",
        "Keikhlasan guru (mengharap ridha Allah, bukan materi semata) akan memberikan dampak spiritual yang mendalam bagi jiwa sang murid."
      ],
      dailyApplication: [
        "Bagi pengajar/kakak kelas: Menjelaskan materi dengan bahasa yang santun dan mudah dipahami tanpa emosi.",
        "Mendoakan hidayah dan kepintaran bagi murid atau orang yang kita ajari.",
        "Menghindari sikap membeda-bedakan (pilih kasih) antar murid."
      ],
      quiz: [
        {
          question: "Niat apa yang wajib dimiliki seorang guru dalam mengajar?",
          options: [
            "Mendapatkan ketenaran sebagai pendidik terbaik.",
            "Semata-mata mengharapkan ridha Allah Ta'ala (Wajhullah).",
            "Mendapatkan imbalan materi sebanyak-banyaknya.",
            "Menunjukkan kehebatannya di depan rekan guru lainnya."
          ],
          correctAnswer: 1,
          explanation: "Keikhlasan mengajar demi Allah adalah fondasi keberhasilan transfer ilmu yang berkah."
        },
        {
          question: "Bagaimana sikap guru ketika menghadapi murid yang bersikap kurang sopan?",
          options: [
            "Membalasnya dengan kekerasan fisik.",
            "Sabar menghadapi mereka dan tetap memberikan nasihat yang mendidik.",
            "Langsung mengeluarkan murid tersebut tanpa peringatan.",
            "Membiarkannya saja tanpa peduli sama sekali."
          ],
          correctAnswer: 1,
          explanation: "Guru dituntut memiliki sifat penyayang dan sabar (shaburan 'ala jafaihim) demi membimbing murid ke arah yang lebih baik."
        }
      ]
    },
    {
      id: 5,
      title: "Huquq al-Walidain (Hak Orang Tua)",
      arabicTitle: "حقوق الوالدين",
      description: "Kewajiban berbakti kepada ayah dan ibu (birrul walidain) sebagai bentuk rasa syukur manusia terdekat.",
      arabicText: "حَقُّ الوالِدَيْنِ أَعْظَمُ الحُقُوقِ بَعْدَ حَقِّ اللهِ وَرَسُولِهِ. فَيَجِبُ بِرُّهُمَا، وَأَنْ لَا يُطِيعَهُمَا فِي مَعْصِيَةِ الخَالِقِ، وَيُخَاطِبَهُمَا بِالأَدَبِ وَالِاحْتِرَامِ.",
      transliteration: "Haqqul-walidaini a'zhamul-huquqi ba'da haqqillahi wa rasulihi. Fayajibu birruhuma, wa an laa yuthii'ahuma fi ma'shiyatil-khaliq, wa yukhatibahuma bil-adabi wal-ihtiram.",
      translation: "Hak kedua orang tua adalah hak paling agung setelah hak Allah dan Rasul-Nya. Maka wajib berbakti kepada keduanya, tidak menaati keduanya dalam kemaksiatan kepada Pencipta, serta berbicara kepada keduanya dengan penuh adab dan rasa hormat.",
      explanation: [
        "Orang tua adalah perantara kelahiran kita di dunia dan yang merawat kita dengan penuh pengorbanan.",
        "Kepatuhan kepada orang tua bersifat mutlak selama tidak bertentangan dengan syariat Allah (bukan perintah maksiat).",
        "Berkata kasar atau mendesah 'ah' saja dilarang keras dalam agama, apalagi membentak atau menelantarkan mereka."
      ],
      dailyApplication: [
        "Mencium tangan orang tua ketika hendak pergi dan sepulang dari bepergian.",
        "Mendengarkan nasihat mereka dengan tenang dan tidak menyela atau mendebat.",
        "Membantu meringankan pekerjaan rumah tangga tanpa harus disuruh terlebih dahulu."
      ],
      quiz: [
        {
          question: "Kapan seorang anak diperbolehkan untuk TIDAK menuruti perintah orang tuanya?",
          options: [
            "Ketika perintah tersebut tidak sesuai dengan selera pribadi anak.",
            "Ketika orang tua menyuruh untuk melakukan kemaksiatan atau melanggar syariat Allah.",
            "Ketika anak sedang sibuk bermain game atau belajar.",
            "Sama sekali tidak ada pengecualian, anak harus selalu patuh dalam hal apapun."
          ],
          correctAnswer: 1,
          explanation: "Kepatuhan kepada makhluk gugur apabila diperintahkan untuk bermaksiat kepada Khaliq (Pencipta)."
        },
        {
          question: "Bagaimana cara berkomunikasi yang baik dengan orang tua?",
          options: [
            "Berbicara dengan nada santai seperti kepada teman sebaya.",
            "Berbicara dengan penuh adab, kelembutan, dan rasa hormat yang tinggi.",
            "Menghindari berbicara langsung dan hanya mengirim pesan singkat saja.",
            "Mendominasi percakapan dan memotong pembicaraan mereka."
          ],
          correctAnswer: 1,
          explanation: "Adab berbicara dengan orang tua memerlukan kelembutan suara dan rasa hormat yang mendalam."
        }
      ]
    },
    {
      id: 6,
      title: "Al-Ukhuwwah & Al-Suhuubah (Persaudaraan)",
      arabicTitle: "الأخوة والصحبة",
      description: "Etika dalam berinteraksi dengan saudara sesama Muslim dan memilih teman bergaul yang baik.",
      arabicText: "الْأُخُوَّةُ رَابِطَةٌ دِينِيَّةٌ، وَيَجِبُ عَلَى الصَّاحِبِ أَنْ يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ، وَأَنْ يَكُونَ نَاصِحًا أَمِينًا، وَيَتَجَنَّبَ مُصَاحَبَةَ الأَشْرَارِ.",
      transliteration: "Al-ukhuwwatu rabithatun diiniyyah, wa yajibu 'alas-shahibi an yuhibba li-akhihi ma yuhibbu linafsihi, wa an yakuna naashihan amiinan, wa yatajannaba mushahabatal-asyrar.",
      translation: "Persaudaraan adalah ikatan keagamaan, dan wajib bagi seorang sahabat mencintai untuk saudaranya apa yang dia cintai untuk dirinya sendiri, menjadi penasihat yang tepercaya (jujur), dan menjauhi berteman dengan orang-orang yang buruk kelakuannya.",
      explanation: [
        "Persahabatan sejati dibangun di atas dasar iman, bukan kepentingan duniawi yang sementara.",
        "Teman dekat sangat memengaruhi watak dan kepribadian kita. Rasulullah mengibaratkan teman baik seperti penjual minyak wangi dan teman buruk seperti pandai besi.",
        "Saling menasihati dalam kebaikan dengan cara yang santun adalah bukti cinta sejati antar sahabat."
      ],
      dailyApplication: [
        "Membantu kesulitan teman sebisa mungkin tanpa mengharap imbalan.",
        "Menjaga rahasia dan aib teman, tidak menceritakannya kepada orang lain.",
        "Mengajak teman bersama-sama melakukan ibadah atau kebaikan (seperti sholat berjamaah atau belajar kelompok)."
      ],
      quiz: [
        {
          question: "Bagaimana standar minimal rasa kepedulian terhadap sahabat sesama Muslim?",
          options: [
            "Mencintai untuk saudaranya apa yang ia cintai untuk dirinya sendiri.",
            "Hanya peduli jika sahabat tersebut memberikan keuntungan finansial.",
            "Membiarkan sahabat kesulitan asalkan diri sendiri bahagia.",
            "Hanya menyapa ketika berpapasan di jalan saja."
          ],
          correctAnswer: 0,
          explanation: "Ukhuwwah yang tulus ditandai dengan empati yang tinggi, menginginkan kebaikan bagi sahabat sebagaimana untuk diri sendiri."
        },
        {
          question: "Mengapa kita harus menghindari bersahabat karib dengan 'al-asyrar' (orang yang buruk perilakunya)?",
          options: [
            "Karena berteman dengan mereka memakan banyak biaya.",
            "Karena sifat dan perilaku buruk mereka dapat menular dan merusak akhlak kita.",
            "Karena mereka biasanya tidak pintar secara akademis.",
            "Agar kita dianggap sebagai orang yang pilih-pilih teman."
          ],
          correctAnswer: 1,
          explanation: "Pergaulan memiliki daya tular yang sangat kuat terhadap pembentukan karakter dan kebiasaan sehari-hari."
        }
      ]
    },
    {
      id: 7,
      title: "Al-Sidq (Kejujuran)",
      arabicTitle: "الصدق",
      description: "Kejujuran sebagai pilar kepercayaan diri dan keselamatan hidup bermasyarakat.",
      arabicText: "الصِّدْقُ هُوَ مُطَابَقَةُ الخَبَرِ لِلْوَاقِعِ. وَهُوَ مِنْ أَعْظَمِ الفَضَائِلِ، وَعَلَيْهِ مَدَارُ الثِّقَةِ بَيْنَ النَّاسِ، وَيَهْدِي إِلَى البِرِّ.",
      transliteration: "As-Sidqu huwa muthabaqatul-khabari lil-waqi'. Wa huwa min a'zhamil-fadha-ili, wa 'alaihi madaruts-tsiqati bainan-nas, wa yahdi ilal-birr.",
      translation: "Jujur adalah kesesuaian antara berita (perkataan) dengan kenyataan yang sebenarnya. Jujur termasuk keutamaan paling agung, menjadi poros rasa saling percaya antar manusia, dan menuntun menuju kebaikan.",
      explanation: [
        "Kejujuran adalah fondasi dari seluruh interaksi sosial. Tanpa kejujuran, tatanan masyarakat akan hancur oleh rasa saling curiga.",
        "Rasulullah menyatakan bahwa kejujuran membawa kepada kebaikan (al-birr), dan kebaikan membawa ke surga.",
        "Sekali seseorang berbohong, ia akan butuh kebohongan-kebohongan lain untuk menutupinya, yang akhirnya mengotori hati nurani."
      ],
      dailyApplication: [
        "Mengatakan keadaan yang sebenarnya meskipun terasa pahit atau berisiko dimarahi.",
        "Tidak menyontek saat ujian sekolah atau tugas kuliah.",
        "Tepat janji dan menyampaikan informasi tanpa ditambah-tambah atau dikurangi."
      ],
      quiz: [
        {
          question: "Apa definisi jujur (As-Sidq) menurut kitab?",
          options: [
            "Berbicara dengan indah agar didengar orang lain.",
            "Kesesuaian antara ucapan/berita dengan kenyataan yang ada.",
            "Menyimpan kebenaran agar tidak terjadi konflik.",
            "Mengatakan apa saja yang disukai oleh pendengar."
          ],
          correctAnswer: 1,
          explanation: "Jujur berarti selarasnya ucapan dengan realitas objektif yang sebenarnya terjadi."
        },
        {
          question: "Ke manakah sifat jujur akan menuntun seseorang sesuai hadits terkait?",
          options: [
            "Menuju kekayaan yang melimpah.",
            "Menuju kebaikan (al-birr) yang selanjutnya menuntun ke surga.",
            "Menuju jabatan publik yang tinggi.",
            "Menuju kesulitan hidup karena terlalu polos."
          ],
          correctAnswer: 1,
          explanation: "Kejujuran adalah kompas moral yang membimbing pemiliknya menuju pintu-pintu kebajikan universal."
        }
      ]
    },
    {
      id: 8,
      title: "Al-Tawadu' (Rendah Hati)",
      arabicTitle: "التواضع",
      description: "Sikap rendah hati yang mengangkat derajat manusia di hadapan Allah dan sesama.",
      arabicText: "التَّوَاضُعُ هُوَ عَدَمُ تَعْظِيمِ النَّفْسِ وَقَبُولُ الحَقِّ مِمَّنْ جَاءَ بِهِ سَوَاءٌ كَانَ صَغِيرًا أَوْ كَبِيرًا. وَهُوَ يُوجِبُ المَحَبَّةَ وَرِفْعَةَ القَدْرِ.",
      transliteration: "At-Tawadhu' huwa 'adamu ta'zhiimin-nafsi wa qabuulul-haqqi mimman ja-a bihi sawa-an kana shaghiiran aw kabiira. Wa huwa yuujibul-mahabbah wa rif'atal-qadr.",
      translation: "Tawadhu adalah tidak mengagungkan diri sendiri dan bersedia menerima kebenaran dari siapa pun yang membawanya, baik dari orang kecil (anak-anak/bawahan) maupun orang besar (tokoh/atasan). Tawadhu melahirkan rasa cinta dan mengangkat derajat seseorang.",
      explanation: [
        "Tawadhu bukanlah rendah diri (minder), melainkan sadar bahwa semua kelebihan hanyalah titipan Allah semata.",
        "Ciri utama orang tawadhu adalah kelapangan dada untuk menerima nasihat atau koreksi meskipun bersumber dari orang yang lebih muda atau secara sosial di bawahnya.",
        "Lawan dari tawadhu adalah takabur (sombong), yaitu menolak kebenaran dan meremehkan sesama manusia."
      ],
      dailyApplication: [
        "Mau meminta maaf secara tulus ketika menyadari diri berbuat salah, bahkan kepada adik kelas atau bawahan.",
        "Menghargai pendapat orang lain dalam musyawarah tanpa bersikeras bahwa pendapat kita yang paling benar.",
        "Berpakaian dan berperilaku sederhana, tidak berlebihan untuk pamer kekayaan."
      ],
      quiz: [
        {
          question: "Apa indikator penting bahwa seseorang memiliki sifat tawadhu?",
          options: [
            "Selalu menundukkan kepala dan tidak berani berbicara.",
            "Tidak mengagungkan diri dan berlapang dada menerima kebenaran dari siapapun pembawanya.",
            "Sering membagikan foto kesederhanaannya di media sosial.",
            "Memakai pakaian yang sangat lusuh dan kotor."
          ],
          correctAnswer: 1,
          explanation: "Tawadhu diwujudkan dengan kebersihan hati dari rasa sombong dan kesiapan menerima kebenaran secara objektif."
        },
        {
          question: "Apa dampak sosial dari sifat tawadhu menurut teks kitab?",
          options: [
            "Menyebabkan orang lain meremehkan kita.",
            "Menimbulkan rasa cinta dari sesama dan mengangkat kedudukan/derajat kita.",
            "Membuat kita tersisih dari pergaulan modern.",
            "Menghambat kesuksesan karier pekerjaan."
          ],
          correctAnswer: 1,
          explanation: "Orang yang tawadhu secara alami akan dicintai masyarakat dan dimuliakan derajatnya oleh Allah."
        }
      ]
    },
    {
      id: 9,
      title: "Al-Ghibah (Menggunjing)",
      arabicTitle: "الغيبة",
      description: "Bahaya lisan berupa membicarakan aib orang lain yang dibenci jika ia mengetahuinya.",
      arabicText: "الغِيْبَةُ هِيَ ذِكْرُكَ أَخَاكَ بِمَا يَكْرَهُهُ فِي غَيْبَتِهِ سَوَاءٌ كَانَ فِي بَدَنِهِ أَوْ نَسَبِهِ أَوْ خُلُقِهِ. وَهِيَ مِنَ الكَبَائِرِ التِّي تَأْكُلُ الحَسَنَاتِ.",
      transliteration: "Al-Ghiibatu hiya dzikruka akhaka bima yakrahuhu fi ghaibatihi sawa-an kana fi badanihi aw nasabihi aw khuluqihi. Wa hiya minal-kaba-irillati ta'kulul-hasanat.",
      translation: "Ghibah adalah membicarakan saudaramu mengenai apa yang dia benci di saat dia tidak ada, baik mengenai keadaan fisiknya, keturunannya, maupun perilakunya. Ghibah termasuk dosa besar yang dapat menghabiskan kebaikan-kebaikan.",
      explanation: [
        "Membicarakan keburukan orang lain meskipun hal tersebut nyata adanya (fakta) tetap disebut ghibah. Jika keburukan itu bohong/fitnah, maka disebut Buhtan (tuduhan palsu).",
        "Allah menggambarkan pelaku ghibah bagaikan orang yang memakan daging bangkai saudaranya sendiri yang telah mati.",
        "Ghibah merusak hubungan sosial karena menumbuhkan prasangka buruk, kebencian, dan hilangnya rasa saling percaya."
      ],
      dailyApplication: [
        "Mengalihkan topik pembicaraan atau pamit pergi ketika melihat sekelompok teman mulai membicarakan aib orang lain.",
        "Menyadari kekurangan diri sendiri daripada sibuk menganalisis dan membicarakan kekurangan orang lain.",
        "Menggunakan media sosial untuk berbagi manfaat, bukan menyebarkan gosip artis atau aib teman."
      ],
      quiz: [
        {
          question: "Kapan suatu pembicaraan dikategorikan sebagai Ghibah (menggunjing)?",
          options: [
            "Saat menceritakan kebaikan seseorang agar diteladani orang lain.",
            "Saat membicarakan keburukan/aib orang lain di belakangnya yang mana ia tidak suka jika mengetahuinya.",
            "Saat menasihati teman secara langsung empat mata.",
            "Saat bersaksi secara jujur di pengadilan demi hukum."
          ],
          correctAnswer: 1,
          explanation: "Kunci ghibah adalah membicarakan hal yang tidak disenangi orang yang dibicarakan di saat ia tidak ada di tempat."
        },
        {
          question: "Bagaimana perumpamaan pelaku ghibah dalam Al-Qur'an?",
          options: [
            "Bagaikan orang yang merusak rumahnya sendiri.",
            "Bagaikan orang yang memakan daging bangkai saudaranya sendiri.",
            "Bagaikan orang yang tenggelam di lautan luas.",
            "Bagaikan orang yang membawa kayu bakar di kepalanya."
          ],
          correctAnswer: 1,
          explanation: "Surah Al-Hujurat ayat 12 mengumpamakan ghibah seperti memakan daging bangkai saudara sendiri, menggambarkan betapa menjijikkannya perbuatan tersebut."
        }
      ]
    },
    {
      id: 10,
      title: "Al-Hasad (Dengki)",
      arabicTitle: "الحسد",
      description: "Penyakit hati berupa keinginan hilangnya nikmat orang lain dan bahayanya bagi kesehatan jiwa.",
      arabicText: "الحَسَدُ هُوَ تَمَنِّي زَوَالِ نِعْمَةِ الغَيْرِ إِلَيْهِ أَوْ لَا إِلَيْهِ. وَهُوَ يَضُرُّ الحَاسِدَ فِي دِينِهِ وَدُنْيَاهُ، وَيَأْكُلُ الحَسَنَاتِ كَمَا تَأْكُلُ النَّارُ الحَطَبَ.",
      transliteration: "Al-Hasadu huwa tamanni zawali ni'matil-ghairi ilaihi aw laa ilaih. Wa huwa yadhurrul-hasida fi diinihi wa dunyahu, wa ya'kulul-hasanati kama ta'kulun-narul-hathab.",
      translation: "Hasad adalah menginginkan hilangnya nikmat orang lain, baik agar nikmat itu berpindah kepada dirinya atau sekadar hilang dari orang tersebut. Hasad membahayakan si pendengki itu sendiri dalam urusan agama maupun dunianya, serta memakan kebaikan sebagaimana api melahap kayu bakar.",
      explanation: [
        "Hasad timbul karena rasa tidak puas dengan ketetapan takdir Allah dan merasa iri atas keberuntungan orang lain.",
        "Hasad merusak kesehatan mental pelakunya karena ia selalu merasa sesak dan tersiksa setiap kali melihat orang lain bahagia.",
        "Satu-satunya yang diperbolehkan adalah Ghibthah, yaitu ingin memiliki nikmat serupa (seperti kepintaran atau kedermawanan) tanpa berharap nikmat orang lain tersebut hilang."
      ],
      dailyApplication: [
        "Mengucapkan 'Barakallah' atau ikut senang saat mendengar teman mendapatkan prestasi atau barang baru.",
        "Melatih rasa syukur dengan melihat orang yang secara ekonomi berada di bawah kita, bukan selalu mendongak ke atas.",
        "Mendoakan agar orang yang kita dengki mendapatkan tambahan keberkahan dari Allah."
      ],
      quiz: [
        {
          question: "Apa pengertian Hasad (dengki) menurut ajaran Islam?",
          options: [
            "Termotivasi untuk menyamai prestasi sukses teman sekolah.",
            "Menginginkan hilangnya nikmat yang dimiliki orang lain agar sirna atau berpindah ke dirinya.",
            "Rasa malas beribadah karena terlalu sibuk dengan hobi.",
            "Keinginan bersedekah dalam jumlah besar seperti orang kaya."
          ],
          correctAnswer: 1,
          explanation: "Hasad berfokus pada harapan buruk agar nikmat orang lain lenyap, bukan sekadar persaingan sehat."
        },
        {
          question: "Bagaimana bahaya hasad digambarkan dalam sebuah hadits populer?",
          options: [
            "Hasad membuat seseorang cepat lelah secara fisik.",
            "Hasad memakan/menghanguskan kebaikan bagaikan api melahap kayu bakar.",
            "Hasad menghilangkan harta kekayaan dalam sekejap mata.",
            "Hasad merusak penampilan luar wajah seseorang."
          ],
          correctAnswer: 1,
          explanation: "Hadits menyebutkan bahwa hasad mengikis pahala amal kebajikan dengan sangat cepat layaknya api yang membakar habis kayu kering."
        }
      ]
    }
  ],

  glossary: [
    { term: "Akhlak (الأخلاق)", definition: "Perilaku spontan yang bersumber dari kondisi kejiwaan seseorang." },
    { term: "Taqwa (التقوى)", definition: "Kepatuhan penuh melaksanakan perintah Allah dan menjauhi semua larangan-Nya." },
    { term: "Tawadhu' (التواضع)", definition: "Rendah hati, bersedia tunduk pada kebenaran tanpa memandang status sosial." },
    { term: "Ghibah (الغيبة)", definition: "Membicarakan cacat/keburukan orang lain di belakangnya yang membuatnya tidak rida." },
    { term: "Hasad (الحسد)", definition: "Dengki; tidak suka atas nikmat orang lain dan berharap nikmat tersebut hilang." },
    { term: "Birrul Walidain (بر الوالدين)", definition: "Bakti terbaik kepada kedua orang tua, baik melalui ucapan, perbuatan, maupun materi." },
    { term: "Adab (الأدب)", definition: "Tata krama, kesopanan, dan kehalusan budi pekerti dalam berinteraksi dengan sesama makhluk maupun Khaliq." },
    { term: "Muta'allim (المتعلم)", definition: "Orang yang sedang menuntut ilmu atau murid/santri." },
    { term: "Mu'allim (المعلم)", definition: "Orang yang mengajarkan ilmu atau guru/pendidik." },
    { term: "Sidq (الصدق)", definition: "Kejujuran; keselarasan penuh antara perkataan, perbuatan, dengan fakta sebenarnya." }
  ]
};

// Ekspor data jika menggunakan modul (opsional untuk kompabilitas)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TAISIR_DATA;
}
