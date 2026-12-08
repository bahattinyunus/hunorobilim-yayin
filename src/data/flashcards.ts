export type FlashcardDeckId =
  | 'anatomi'
  | 'sendromlar'
  | 'noromitler'
  | 'perde-arkasi'
  | 'sinema-vakalar';

export interface Flashcard {
  id: string;
  deck: FlashcardDeckId;
  categoryLabel: string;
  front: string;
  back: string;
  detail: string;
  campusTag: 'Beytepe' | 'Sıhhiye' | 'Ortak';
  isMyth?: boolean; // Only used in Neuromit quiz mode
  relatedSlug?: string;
}

export const FLASHCARD_DECKS: {
  id: FlashcardDeckId | 'all';
  label: string;
  description: string;
}[] = [
  {
    id: 'all',
    label: 'Tüm Desteler',
    description: 'Platformdaki tüm nörobilim çalışma kartları (32 kart)',
  },
  {
    id: 'anatomi',
    label: 'Beyin Anatomisi & Duyular',
    description: 'Nöronlar, kortikal loblar, subkortikal çekirdekler ve duyusal yollar',
  },
  {
    id: 'sendromlar',
    label: 'Nöropsikolojik Sendromlar',
    description: 'Klasik ve nadir nörolojik/nöropsikolojik sendromlar ve Phineas Gage',
  },
  {
    id: 'noromitler',
    label: 'Nöromit mi, Gerçek mi?',
    description: 'Popüler beyin mitlerini kanıta dayalı test et',
  },
  {
    id: 'perde-arkasi',
    label: 'Beynin Perde Arkası',
    description: 'Günlük yaşamın bilişsel süreçleri, bellek, zaman algısı ve DMN',
  },
  {
    id: 'sinema-vakalar',
    label: 'Filmler & Vakalar',
    description: 'Sinema karakterleri üzerinden nöropsikiyatrik tablolar',
  },
];

export const FLASHCARDS: Flashcard[] = [
  // 1. Anatomi & Duyular (7 cards)
  {
    id: 'fc-ana-1',
    deck: 'anatomi',
    categoryLabel: 'Kortikal Anatomi',
    front: 'Beyinde koku dışındaki tüm duyusal bilgilerin kortekse ulaşmadan önce uğradığı ana röle merkezi neresidir?',
    back: 'Talamus',
    detail:
      'Görsel (LGN), işitsel (MGN) ve somatosensoriyel (VPL/VPM) sinyaller talamusta filtrelenip kapılanır; koku duyusu doğrudan piriform kortekse ve amigdalaya gider.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
  },
  {
    id: 'fc-ana-2',
    deck: 'anatomi',
    categoryLabel: 'Beyin Bölgeleri',
    front: 'Sol ve sağ serebral hemisferi yaklaşık 200–250 milyon aksonla birbirine bağlayan beyaz madde yapısı hangisidir?',
    back: 'Korpus Kallozum (Corpus callosum)',
    detail:
      'İki yarım küre arasında duyusal, motor ve bilişsel senkronizasyonu sağlar. Cerrahi olarak kesilmesi (kallozotomi) Yarık Beyin sendromuna yol açar.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
  },
  {
    id: 'fc-ana-3',
    deck: 'anatomi',
    categoryLabel: 'Hücresel Nörobiyoloji',
    front: 'NMDA reseptörünü "moleküler çakışma dedektörü" yapan iki eşzamanlı koşul nedir?',
    back: 'Presinaptik glutamat bağlanması + Postsinaptik depolarizasyon',
    detail:
      'Dinlenim potansiyelinde Mg²⁺ iyonu NMDA kanalını tıkar. Sadece postsinaptik zar AMPA akımlarıyla depolarize olduğunda Mg²⁺ bloğu kalkar ve Ca²⁺ hücre içine girer.',
    campusTag: 'Ortak',
    relatedSlug: '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
  },
  {
    id: 'fc-ana-4',
    deck: 'anatomi',
    categoryLabel: 'Uyku & Bellek',
    front: 'NREM uykusunda hipokampal bellek aktarımını senkronize eden üç salınım hiyerarşisi nedir?',
    back: 'Kortikal Yavaş Salınım (<1 Hz) + Talamokortikal Uyku İğciği (11–16 Hz) + Hipokampal SWR (150–250 Hz)',
    detail:
      'Yavaş salınımların UP-durumu uyku iğciklerini, uyku iğciklerinin çukurları ise hipokampal keskin dalga-dalgalanma patlamalarını zamansal olarak kilitler.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-07-hipokampal-bellek-konsolidasyonu',
  },
  {
    id: 'fc-ana-5',
    deck: 'anatomi',
    categoryLabel: 'Beyin Yapısı',
    front: 'Beyindeki toplam nöronların yaklaşık %80’ini barındıran, hacim olarak ise beynin yalnızca %10’unu kaplayan yapı hangisidir?',
    back: 'Serebellum (Beyincik)',
    detail:
      'Granül hücrelerinin olağanüstü yoğunluğu sayesinde yaklaşık 69 milyar nöron içerir; motor zamanlama kadar bilişsel hata düzeltmede de görev alır.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
  },
  {
    id: 'fc-ana-6',
    deck: 'anatomi',
    categoryLabel: 'Duyusal Sistemler',
    front: 'Görsel kortekste "Ne" (Ventral) ve "Nerede/Nasıl" (Dorsal) yolakları hangi iki loba doğru uzanır?',
    back: 'Ventral Yolak → Temporal Lob (Nesne/Yüz) | Dorsal Yolak → Parietal Lob (Uzam/Hareket)',
    detail:
      'V1’den çıkan bilgi ventral akışta nesne ve yüz kimliğini çözerken, dorsal akışta uzamsal konum ve görsel-motor rehberliği yönetir.',
    campusTag: 'Ortak',
    relatedSlug: '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
  },
  {
    id: 'fc-ana-7',
    deck: 'anatomi',
    categoryLabel: 'Klinik Nöroimmünoloji',
    front: 'Alzheimer hastalığında amiloid plaklarını çevreleyip fagositoz yapan mikroglia fenotipini (DAM) aktive eden kilit reseptör nedir?',
    back: 'TREM2 (Triggering Receptor Expressed on Myeloid Cells 2)',
    detail:
      'TREM2–DAP12–SYK sinyali homeostatik mikrogliayı Aşama 2 Hastalıkla İlişkili Mikroglia (DAM) durumuna geçirir; R47H mutasyonu riski artırır.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-11-28-alzheimer-mikroglia-noroinflamasyon',
  },

  // 2. Nöropsikolojik Sendromlar (11 cards covering all syndromes)
  {
    id: 'fc-syn-1',
    deck: 'sendromlar',
    categoryLabel: 'Nadir Sendrom',
    front: 'Sevdiklerinin yüzünü ve sesini kusursuz tanıdığı halde "Bu kişi eşimin ikizi / bir sahtekâr!" inancına yol açan sendrom hangisidir?',
    back: 'Capgras Sendromu',
    detail:
      'Temporal lobdaki Fusiform Yüz Alanı (FFA) görsel tanımayı yapar ancak limbik sisteme (amigdala) giden otonomik "aşinalık" bağı kopuktur.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-2',
    deck: 'sendromlar',
    categoryLabel: 'Görsel Nöropsikoloji',
    front: 'Primer görsel korteks (V1) hasarı nedeniyle kişi hiçbir şey görmediğini söylerken önüne konan nesneye uzanabiliyor veya yönünü doğru tahmin ediyorsa buna ne denir?',
    back: 'Kör Görüş Sendromu (Blindsight)',
    detail:
      'Retinadan superior kollikulus ve pulvinar üzerinden V5/MT’ye giden evrimsel olarak eski subkortikal görsel yolaklar bilinç dışı işlevini sürdürür.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-3',
    deck: 'sendromlar',
    categoryLabel: 'Görsel Agnozi',
    front: 'Bilateral oksipital korteks hasarıyla tamamen kör olduğu halde körlüğünü kesinlikle reddeden ve gördüğünü iddia ederek uydurma (konfabulasyon) yanıtlar veren tablo nedir?',
    back: 'Anton-Babinski Sendromu (Görsel Anosognozi)',
    detail:
      'Görsel alanın hasarına ek olarak farkındalık ve üst-biliş (metakognisyon) devrelerinin kopması nedeniyle hasta kendi eksikliğinin bilincinde değildir.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-4',
    deck: 'sendromlar',
    categoryLabel: 'Motor Kontrol',
    front: 'Kişinin bir eli gömleğini iliklerken diğer elinin sanki kendi iradesi varmış gibi düğmeleri çözmesine neden olan sendrom hangisidir?',
    back: 'Yabancı El Sendromu (Alien Hand Syndrome)',
    detail:
      'Ek motor alan (SMA), anterior korpus kallozum veya parietal korteks hasarında motor niyet ile sahiplenme hissi arasındaki koordinasyon kopar.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-5',
    deck: 'sendromlar',
    categoryLabel: 'Temporal Lob',
    front: 'Bilateral anterior temporal lob ve amigdala hasarı sonrası korku kaybı, dürtü kontrol bozukluğu, hiperseksüalite ve hiperoralite ile seyreden sendrom nedir?',
    back: 'Klüver-Bucy Sendromu',
    detail:
      'İlk kez 1939’da rhesus maymunlarında tanımlanmıştır; insanlarda herpes simpleks ensefaliti veya travma sonrası görülebilir.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-6',
    deck: 'sendromlar',
    categoryLabel: 'Dikkat & Uzam',
    front: 'Sağ parietal lob inmesi sonrası tabağının sadece sağ yarısındaki yemeği yiyen, saat çiziminde tüm rakamları sağ tarafa sıkıştıran hastada hangi sendrom vardır?',
    back: 'Hemispatial Neglect (Tek Taraflı Uzamsal İhmal)',
    detail:
      'Sorun gözlerde değil dikkat ağlarındadır; sağ hemisfer her iki yarı-uzayı tararken sol hemisfer ağırlıkla sağ tarafı taradığı için sağ lezyon sol tarafı görünmez kılar.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-7',
    deck: 'sendromlar',
    categoryLabel: 'Görsel İşleme',
    front: 'Fusiform Yüz Alanı (FFA) hasarı sonucu kendi aile üyelerinin hatta aynadaki kendi yüzünün bile kimliğini tanıyamama durumuna ne ad verilir?',
    back: 'Prosopagnozya (Yüz Körlüğü)',
    detail:
      'Hastalar kişileri seslerinden, yürüyüşlerinden veya kıyafetlerinden tanıyabilir; genel nesne tanıma çoğu zaman sağlamdır.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-8',
    deck: 'sendromlar',
    categoryLabel: 'Hareket Algısı',
    front: 'Bilateral V5/MT alanı hasarı sonrası akıcı hareketi algılayamayıp dünyayı kesik donuk fotoğraflar dizisi gibi görme bozukluğu hangisidir?',
    back: 'Akinetopsi (Hareket Körlüğü)',
    detail:
      'Örneğin fincana çay doldururken sıvı akışı donmuş bir buz sütunu gibi görünür ve taşma anı fark edilemez.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-9',
    deck: 'sendromlar',
    categoryLabel: 'Dil & Hemisfer',
    front: 'Wernicke Afazisi ile Yarık Beyin Sendromunun temel mekanizma farkı nedir?',
    back: 'Wernicke: Sol posterior superior temporal girus hasarıyla anlamlı dil kavrayışının bozulması | Yarık Beyin: Korpus kallozum kesisiyle iki hemisferin bağımsız çalışması',
    detail:
      'Wernicke hastası akıcı ama anlamsız ("kelime salatası") konuşur; Yarık Beyin hastasında ise her iki yarım küre sağlamdır fakat birbirine veri aktaramaz.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-10',
    deck: 'sendromlar',
    categoryLabel: 'Nörodejenerasyon',
    front: 'Asimetrik rijidite, apraksi, kortikal duyu kaybı ve bazen yabancı el fenomeniyle seyreden atipik parkinsonian sendrom hangisidir?',
    back: 'Kortikobazal Sendrom (CBS)',
    detail:
      'Frontal-parietal kortikal alanlar ile bazal gangliyonlardaki tau patolojisi sonucu istemli motor planlama ve loblar arası koordinasyon bozulur.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 'fc-syn-11',
    deck: 'sendromlar',
    categoryLabel: 'Tarihi Vaka',
    front: '1848’de demir çubuğun sol ventromedial prefrontal korteksini (VMPFC) delip geçmesiyle kişilik ve karar alma nörobilimini başlatan ünlü vaka kimdir?',
    back: 'Phineas Gage',
    detail:
      'Konuşma ve zekâsı korunmuş, ancak sosyal inhibisyon ve geleceği planlama kapasitesi ağır hasar görerek duygularla karar vermenin lokalizasyonunu kanıtlamıştır.',
    campusTag: 'Ortak',
    relatedSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },

  // 3. Nöromitler (6 cards with isMyth flag for quiz mode)
  {
    id: 'fc-mit-1',
    deck: 'noromitler',
    categoryLabel: 'Nöromit Testi',
    front: 'İDDİA: "İnsanlar normalde beyinlerinin yalnızca %10’unu kullanır; kalan %90 atıl kapasitedir."',
    back: 'NÖROMİT (YANLIŞ) — Beynin tamamı gün boyunca aktiftir.',
    detail:
      'fMRI/PET görüntülemeleri basit bir görevde bile beynin neredeyse her bölgesinin çalıştığını gösterir. Ayrıca beyin vücut ağırlığının %2’si iken enerjinin %20’sini tüketir; %90 atıl doku evrimsel olarak elenirdi.',
    campusTag: 'Ortak',
    isMyth: true,
    relatedSlug: '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
  },
  {
    id: 'fc-mit-2',
    deck: 'noromitler',
    categoryLabel: 'Nöromit Testi',
    front: 'İDDİA: "Yaratıcı insanlar sağ beyinli, analitik/mantıklı insanlar ise sol beyinlidir."',
    back: 'NÖROMİT (YANLIŞ) — Kişilik düzeyinde hemisfer baskınlığı yoktur.',
    detail:
      'Nielsen ve ark. (2013) 1011 kişinin dinlenim fMRI verisinde bireylerin "sağ" veya "sol beyinli" olduğuna dair hiçbir kümeleşme bulamadı; yaratıcılık ve matematik her iki hemisferin ortak ağlarını kullanır.',
    campusTag: 'Ortak',
    isMyth: true,
    relatedSlug: '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
  },
  {
    id: 'fc-mit-3',
    deck: 'noromitler',
    categoryLabel: 'Nöromit Testi',
    front: 'İDDİA: "Bebeklere Mozart dinletmek kalıcı olarak IQ seviyesini yükseltir (Mozart Etkisi)."',
    back: 'NÖROMİT (YANLIŞ) — Kalıcı zekâ artışı kanıtlanmamıştır.',
    detail:
      '1993 çalışması sadece üniversite öğrencilerinde uzamsal katlama testinde ~10 dakikalık geçici uyarılma (arousal) artışı bulmuştu; meta-analizler (Pietschnig ve ark., 2010) özgül bir Mozart IQ etkisini reddeder.',
    campusTag: 'Ortak',
    isMyth: true,
    relatedSlug: '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
  },
  {
    id: 'fc-mit-4',
    deck: 'noromitler',
    categoryLabel: 'Nöromit Testi',
    front: 'İDDİA: "Yetişkin insan beyninde öğrenme yalnızca çocuklukla sınırlı değildir; sinaptik bağlantılar yaşam boyu yeniden şekillenir."',
    back: 'BİLİMSEL GERÇEK (DOĞRU) — Yaşam boyu nöroplastisite sürer.',
    detail:
      'Kritik dönemler sonrası hızı değişse de LTP/LTD mekanizmaları, dendritik diken yeniden modellenmesi ve aksonal miyelinizasyon yetişkinlikte de devam eder.',
    campusTag: 'Ortak',
    isMyth: false,
    relatedSlug: '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
  },
  {
    id: 'fc-mit-5',
    deck: 'noromitler',
    categoryLabel: 'Nöromit Testi',
    front: 'İDDİA: "Öğrencileri Görsel / İşitsel / Kinestetik öğrenme stillerine göre ayırıp ders anlatmak akademik başarıyı belirgin biçimde artırır."',
    back: 'NÖROMİT (YANLIŞ) — Kontrollü deneyler bu eşleştirme etkisini desteklemez.',
    detail:
      'Pashler ve ark. (2008) ile çoklu duyu araştırmaları, bilgiyi tek bir stile sıkıştırmak yerine konunun doğasına uygun çoklu modalite kullanmanın öğrenmeyi en çok artırdığını gösterir.',
    campusTag: 'Ortak',
    isMyth: true,
    relatedSlug: '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
  },
  {
    id: 'fc-mit-6',
    deck: 'noromitler',
    categoryLabel: 'Nöromit Testi',
    front: 'İDDİA: "Kısa ve orta şiddetteki aerobik egzersiz, hipokampusta BDNF düzeyini artırarak bellek performansını destekler."',
    back: 'BİLİMSEL GERÇEK (DOĞRU) — Egzersiz nörotrofik faktörleri artırır.',
    detail:
      'Düzenli aerobik egzersiz, beyin kaynaklı nörotrofik faktör (BDNF) salınımını ve hipokampal vaskülarizasyonu artırarak sinaptik plastisiteyi güçlendirir.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-07-hipokampal-bellek-konsolidasyonu',
    isMyth: false,
  },

  // 4. Beynin Perde Arkası (4 cards)
  {
    id: 'fc-perde-1',
    deck: 'perde-arkasi',
    categoryLabel: 'Bilişsel Psikoloji',
    front: 'En yakın arkadaşının telefon numarasını ezberlememek veya 10 kez gittiğin yere haritasız gidememek hangi bilişsel stratejidir?',
    back: 'Bilişsel Yük Boşaltma (Cognitive Offloading)',
    detail:
      'Beyin, bilginin kendisi yerine bilgiye nasıl erişileceğini (telefon, takvim, navigasyon) saklayarak çalışma belleği kapasitesini yeni problemlere ayırır.',
    campusTag: 'Beytepe',
    relatedSlug: '2026-12-07-beynin-perde-arkasi-bilissel-yuk-bosaltma-ve-karar-kisayollari',
  },
  {
    id: 'fc-perde-2',
    deck: 'perde-arkasi',
    categoryLabel: 'Beyin Ağları',
    front: 'Saatlerce masada bulamadığın yaratıcı fikrin yürüyüşe çıktığında aniden aklına gelmesini hangi büyük ölçekli ağ değişimi açıklar?',
    back: 'Yürütücü Kontrol Ağının (CEN) gevşeyip Varsayılan Mod Ağının (DMN) devreye girmesi',
    detail:
      'Odaklı dikkatten uzaklaşıldığında DMN (mPFC, PCC, prekuneus) uzak semantik kavramlar arasında kendiliğinden yeni bağlantılar kurar.',
    campusTag: 'Ortak',
    relatedSlug: '2026-12-07-beynin-perde-arkasi-bilissel-yuk-bosaltma-ve-karar-kisayollari',
  },
  {
    id: 'fc-perde-3',
    deck: 'perde-arkasi',
    categoryLabel: 'Bellek Yanılgıları',
    front: 'Bir anıyı her hatırladığımızda neden aslında o anıyı orijinal haliyle değil, son hatırladığımız versiyonun üzerine yeniden yazarak saklarız?',
    back: 'Bellek Yeniden Konsolidasyonu (Reconsolidation)',
    detail:
      'Geri çağrılan anı geçici olarak kararsız (labil) hale gelir ve o anki duygular, sorular veya yanlış bilgilerle güncellenerek tekrar depolanır.',
    campusTag: 'Beytepe',
    relatedSlug: '2026-11-25-anilarimiza-guvenebilir-miyiz-ve-zaman-algisi',
  },
  {
    id: 'fc-perde-4',
    deck: 'perde-arkasi',
    categoryLabel: 'Ödül Devresi',
    front: 'Dopamin nöronları (VTA) ne zaman en yüksek fazik ateşleme patlamasını üretir?',
    back: 'Beklenenden DAHA İYİ bir ödül alındığında (Pozitif Ödül Tahmin Hatası)',
    detail:
      'Ödül tam beklendiği gibi gelirse VTA nöronları taban hızında kalır; beklenen ödül gelmezse ateşleme hızı tabanın altına düşer.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-10-30-dopaminerjik-odul-devresi-ve-ogrenme',
  },

  // 5. Filmler ve Kitaplardan Vakalar (4 cards)
  {
    id: 'fc-sin-1',
    deck: 'sinema-vakalar',
    categoryLabel: 'Sinema & Nöroloji',
    front: 'Joker (2019) filminde Arthur Fleck’in öfkeli veya üzgünken bile kontrolsüzce kahkaha krizine girmesinin gerçek tıbbi karşılığı nedir?',
    back: 'Psödobulbar Etki (Pseudobulbar Affect — PBA)',
    detail:
      'Frontal korteks ile beyin sapındaki gülme/ağlama refleks merkezleri arasındaki inhibitör yolakların travma veya nörodejenerasyonla bozulması sonucu oluşur.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-04-sinemada-norobilim-joker-memento-beautiful-mind-als',
  },
  {
    id: 'fc-sin-2',
    deck: 'sinema-vakalar',
    categoryLabel: 'Sinema & Bellek',
    front: 'Memento filmindeki Leonard Shelby’nin kazadan önceki hayatını hatırlayıp yeni anı oluşturamaması hangi tabloyu yansıtır?',
    back: 'Saf Anterograd Amnezi (Hasta H.M. modeli)',
    detail:
      'Hipokampal konsolidasyonun bozulmasına karşın filmde Leonard’ın dövme ve Polaroid stratejilerini uzun süre hatırlaması sanatsal abartı içerir.',
    campusTag: 'Ortak',
    relatedSlug: '2026-12-04-sinemada-norobilim-joker-memento-beautiful-mind-als',
  },
  {
    id: 'fc-sin-3',
    deck: 'sinema-vakalar',
    categoryLabel: 'Sinema & Psikiyatri',
    front: 'A Beautiful Mind filminde John Nash’in gerçekte yaşadığı halüsinasyonlar ile filmdeki görsel tasvir arasındaki temel klinik fark nedir?',
    back: 'Gerçekte John Nash ağırlıklı olarak İŞİTSEL halüsinasyonlar yaşamıştır; görsel ve kişileşmiş karakterler sinematik anlatı için seçilmiştir.',
    detail:
      'Şizofrenide mezolimbik dopaminerjik hiperaktivite ve salınım ağı bozukluğu işitsel halüsinasyonlarda görsel halüsinasyonlara kıyasla çok daha yaygındır.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-04-sinemada-norobilim-joker-memento-beautiful-mind-als',
  },
  {
    id: 'fc-sin-4',
    deck: 'sinema-vakalar',
    categoryLabel: 'Sinema & Nöroloji',
    front: 'The Theory of Everything filminde Stephen Hawking’in yaşadığı ALS hastalığında motor nöronlar hasar görürken neden zekâ ve biliş çoğunlukla korunur?',
    back: 'ALS öncelikle üst ve alt motor nöronları (kortikospinal yolak ve ön boynuz) hedefler; asosiyasyon korteksleri büyük ölçüde korunur.',
    detail:
      'Bununla birlikte ileri dönem hastaların bir kısmında frontotemporal spektrum belirtileri de eşlik edebilir.',
    campusTag: 'Sıhhiye',
    relatedSlug: '2026-12-04-sinemada-norobilim-joker-memento-beautiful-mind-als',
  },
];
