export interface BrainRegion {
  id: string;
  name: string;
  latinName: string;
  layer: 'cortical' | 'subcortical';
  lobeLabel: string;
  coordinates: [number, number, number]; // Normalized 3D brain space [-1..1]
  color: string;
  summary: string;
  functions: string[];
  syndromes: {
    name: string;
    note: string;
  }[];
  relatedArticleSlugs: string[];
}

export const BRAIN_REGIONS: BrainRegion[] = [
  {
    id: 'prefrontal-korteks',
    name: 'Prefrontal Korteks',
    latinName: 'Cortex praefrontalis',
    layer: 'cortical',
    lobeLabel: 'Frontal Lob',
    coordinates: [0.28, 0.22, 0.72],
    color: '#EF4444',
    summary:
      'Yürütücü işlevlerin, çalışma belleğinin, dürtü kontrolünün, uzun vadeli planlamanın ve değer temelli karar vermenin orkestra şefidir.',
    functions: [
      'Çalışma belleği (DLPFC) ve bilişsel esneklik',
      'Sosyal norm değerlendirmesi ve ahlaki akıl yürütme (VMPFC/OFC)',
      'Dürtü baskılama ve hedef odaklı davranış kontrolü',
      'Seçenek yükü altında bilişsel kısayol (heuristics) dengesi',
    ],
    syndromes: [
      {
        name: 'Phineas Gage Vakası (VMPFC Hasarı)',
        note: '1848 kazası sonrası motor ve bellek işlevleri korunurken kişilik, sosyal uyum ve karar alma mekanizmaları radikal biçimde değişmiştir.',
      },
      {
        name: 'Kortikobazal Sendrom & Yabancı El',
        note: 'Frontal-parietal inhibisyon ağlarının bozulmasıyla istem dışı motor hareketler ortaya çıkabilir.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-07-beynin-perde-arkasi-bilissel-yuk-bosaltma-ve-karar-kisayollari',
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
      '2026-11-15-dinlenim-durumu-fmri-dmn-aglari',
    ],
  },
  {
    id: 'motor-korteks',
    name: 'Primer Motor ve Premotor Korteks',
    latinName: 'Gyrus precentralis (BA 4/6)',
    layer: 'cortical',
    lobeLabel: 'Frontal Lob',
    coordinates: [-0.42, 0.56, 0.14],
    color: '#F97316',
    summary:
      'İstemli kas hareketlerinin planlandığı, somatotopik motor homunkulus haritası üzerinden kortikospinal yolağa komutların gönderildiği merkezdir.',
    functions: [
      'İnce motor beceriler ve el-parmak koordinasyonu',
      'Motor imgeleme sırasında Mu (8–12 Hz) ve Beta (13–30 Hz) ritim modülasyonu',
      'Premotor alanda sıralı eylem planlama ve ayna nöron devreleri',
    ],
    syndromes: [
      {
        name: 'Fokal İnme / Motor Afazi',
        note: 'Orta serebral arter enfarktlarında kontralateral hemiparezi veya Broca alanı tutulumunda motor konuşma bozukluğu görülür.',
      },
      {
        name: 'ALS (The Theory of Everything)',
        note: 'Üst ve alt motor nöronların ilerleyici dejenerasyonu sonucu istemli hareket kaybı gelişir.',
      },
    ],
    relatedArticleSlugs: [
      '2026-11-05-beyin-bilgisayar-arayuzleri-ve-eeg-kod-cozme',
      '2026-12-04-sinemada-norobilim-joker-memento-beautiful-mind-als',
    ],
  },
  {
    id: 'somatosensoriyel-korteks',
    name: 'Somatosensoriyel Korteks',
    latinName: 'Gyrus postcentralis (S1)',
    layer: 'cortical',
    lobeLabel: 'Parietal Lob',
    coordinates: [0.46, 0.54, -0.06],
    color: '#F59E0B',
    summary:
      'Dokunma, basınç, propriosepsiyon, sıcaklık ve ağrı sinyallerini talamus VPL/VPM çekirdeklerinden alarak bilinçli bedensel algıya dönüştürür.',
    functions: [
      'Beden yüzeyi haritalama (Duyusal Homunkulus)',
      'Dokunsal doku ve titreşim ayırt etme',
      'Eklem pozisyonu ve kinestetik geri bildirim entegrasyonu',
    ],
    syndromes: [
      {
        name: 'Kortikobazal Sendrom',
        note: 'Kortikal duyu kaybı, agrafestezi ve asimetrik apraksi ile seyreder.',
      },
      {
        name: 'Fantom Uzuv Ağrısı',
        note: 'Amputasyon sonrası kortikal haritanın komşu alanlarca yeniden işgal edilmesiyle ortaya çıkar.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
  },
  {
    id: 'parietal-lob',
    name: 'Posterior Parietal Korteks',
    latinName: 'Cortex parietalis posterior',
    layer: 'cortical',
    lobeLabel: 'Parietal Lob',
    coordinates: [0.44, 0.42, -0.42],
    color: '#10B981',
    summary:
      'Çoklu duyusal veriyi uzamsal koordinatlara dönüştürür; dikkat yönelimi, sayısal biliş ve Varsayılan Mod Ağı (DMN) düğümlerinden prekuneusu barındırır.',
    functions: [
      'Mekânsal dikkat ve görsel-motor koordinasyon (Dorsal "Nerede/Nasıl" Yolak)',
      'Beden şeması ve kendi uzuvlarımızı sahiplenme hissi',
      'Otobiyografik bellek geri çağırma (Prekuneus / PCC)',
    ],
    syndromes: [
      {
        name: 'Hemispatial Neglect (Tek Taraflı İhmal)',
        note: 'Genellikle sağ parietal lob hasarı sonucu hastalar görme keskinliği sağlam olsa da sol yarı-uzayı yok sayar.',
      },
      {
        name: 'Yabancı El Sendromu (Alien Hand)',
        note: 'Parietal-frontal koordinasyon veya SMA/korpus kallozum hasarında el istemsiz, "kendi iradesiyle" hareket ediyormuş gibi davranır.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-11-15-dinlenim-durumu-fmri-dmn-aglari',
    ],
  },
  {
    id: 'temporal-lob',
    name: 'Temporal Lob ve Fusiform Alan',
    latinName: 'Lobus temporalis',
    layer: 'cortical',
    lobeLabel: 'Temporal Lob',
    coordinates: [-0.62, -0.1, -0.08],
    color: '#06B6D4',
    summary:
      'İşitsel işleme, dil anlama (Wernicke), semantik bellek ve yüz tanıma (Fusiform Yüz Alanı — FFA) gibi yüksek düzey algısal süreçlerin merkezidir.',
    functions: [
      'Primer işitsel korteks ve konuşma algısı (Wernicke alanı)',
      'Yüz tanıma (FFA) ve nesne kategorizasyonu (Ventral "Ne" Yolağı)',
      'Semantik bellek ve işitsel-görsel bağlam birleştirme',
    ],
    syndromes: [
      {
        name: 'Wernicke Afazisi',
        note: 'Akıcı ancak anlamsız kelimeler ve bozulmuş işitsel anlama ile karakterize reseptif dil bozukluğu.',
      },
      {
        name: 'Prosopagnozya & Capgras Sendromu',
        note: 'FFA hasarında yüzleri tanıyamama (Prosopagnozya); FFA ile amigdala bağlantısı koptuğunda ise tanıdığı yüzü "sahtekâr/ikiz" sanma (Capgras) görülür.',
      },
      {
        name: 'Klüver-Bucy Sendromu',
        note: 'Bilateral anterior temporal lob ve amigdala hasarında korku kaybı, hiperseksüalite, hiperoralite ve görsel agnozi izlenir.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
    ],
  },
  {
    id: 'oksipital-lob',
    name: 'Oksipital Lob (V1–V5)',
    latinName: 'Lobus occipitalis',
    layer: 'cortical',
    lobeLabel: 'Oksipital Lob',
    coordinates: [0.14, 0.05, -0.78],
    color: '#3B82F6',
    summary:
      'Retinadan LGN yoluyla gelen görsel bilgiyi kenar, yönelim, renk (V4) ve hareket (V5/MT) özniteliklerine ayrıştırarak bilinçli görmeyi başlatır.',
    functions: [
      'Primer görsel korteks (V1 / Kalkarin sulkus) retinotopik haritalama',
      'V4 renk sabitliği ve form analizi',
      'V5/MT görsel hareket hızı ve yön tespiti',
    ],
    syndromes: [
      {
        name: 'Kör Görüş (Blindsight)',
        note: 'V1 hasarı nedeniyle bilinçli görme kaybolsa da subkortikal koliküler yolaklar üzerinden hareketli uyaranlara doğru tahmin yapılabilir.',
      },
      {
        name: 'Anton-Babinski Sendromu',
        note: 'Kortikal körlüğe eşlik eden anosognozi; hasta kör olduğunu reddeder ve görsel konfabulasyon üretir.',
      },
      {
        name: 'Akinetopsi (Hareket Körlüğü)',
        note: 'Bilateral V5/MT lezyonunda dünya akıcı bir film yerine kesik kesik donuk kareler dizisi gibi algılanır.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
    ],
  },
  {
    id: 'serebellum',
    name: 'Serebellum (Beyincik)',
    latinName: 'Cerebellum',
    layer: 'cortical',
    lobeLabel: 'Arka Fossa',
    coordinates: [-0.24, -0.45, -0.58],
    color: '#8B5CF6',
    summary:
      'Beyindeki toplam nöronların yaklaşık %80’ini barındırır; hareket zamanlaması, denge, motor öğrenme ve bilişsel hata düzeltme işlemlerinde kritik rol oynar.',
    functions: [
      'Milisaniye hassasiyetinde motor koordinasyon ve postür dengesi',
      'İleriye dönük içsel modeller (forward models) ile hareket düzeltme',
      'Dil akıcılığı ve bilişsel zamanlama modülasyonu',
    ],
    syndromes: [
      {
        name: 'Serebellar Ataksi & Dismetri',
        note: 'Hedefe uzanmada ölçüsüzlük, yürüyüş dengesizliği ve nistagmus gözlenir.',
      },
      {
        name: 'Serebellar Bilişsel-Afektif Sendrom',
        note: 'Posterior serebellar lezyonlarda yürütücü işlev ve duygusal düzenleme bozulabilir.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
      '2026-11-25-anilarimiza-guvenebilir-miyiz-ve-zaman-algisi',
    ],
  },
  {
    id: 'korpus-kallozum',
    name: 'Korpus Kallozum',
    latinName: 'Corpus callosum',
    layer: 'subcortical',
    lobeLabel: 'Komissural Ak Madde',
    coordinates: [0.0, 0.24, 0.04],
    color: '#EC4899',
    summary:
      'Sol ve sağ serebral hemisferi yaklaşık 200–250 milyon miyelinli aksonla birbirine bağlayan en büyük beyaz madde köprüsüdür.',
    functions: [
      'İki hemisfer arasında milisaniyelik duyusal, motor ve bilişsel bilgi transferi',
      'Bimanuel koordinasyon ve bilateral dikkat entegrasyonu',
      'Hemisferik uzmanlaşmanın tekil bir bilinç deneyiminde birleştirilmesi',
    ],
    syndromes: [
      {
        name: 'Yarık Beyin Sendromu (Split-Brain)',
        note: 'Dirençli epilepsi tedavisinde kallozotomi sonrası iki hemisfer bağımsız çalışır; sol görme alanına sunulan nesne sol elle çizilebilir ama sözel olarak adlandırılamaz.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
    ],
  },
  {
    id: 'hipokampus',
    name: 'Hipokampus',
    latinName: 'Hippocampus (CA1–CA3 / DG)',
    layer: 'subcortical',
    lobeLabel: 'Medial Temporal Lob',
    coordinates: [0.36, -0.18, -0.06],
    color: '#FACC15',
    summary:
      'Epizodik anıların kodlanması, uyku sırasında neokortekse aktarılması (konsolidasyon) ve yer/ızgara hücreleriyle mekânsal haritalamanın merkezidir.',
    functions: [
      'Yeni deklaratif (epizodik) bellek izlerinin kodlanması ve LTP plastisitesi',
      'Keskin dalga-dalgalanma (SWR) patlamalarıyla uykuda bellek tekrarı',
      'Mekânsal navigasyon ve bilişsel harita oluşturma (Yer hücreleri)',
    ],
    syndromes: [
      {
        name: 'Anterograd Amnezi (Hasta H.M. & Memento)',
        note: 'Bilateral hipokampal hasarda eski anılar korunurken yeni epizodik anılar kalıcı belleğe aktarılamaz.',
      },
      {
        name: 'Erken Alzheimer Patolojisi',
        note: 'Entorhinal korteks ve CA1 bölgesi nörodejenerasyondan ilk etkilenen alanlardandır.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
      '2026-12-04-sinemada-norobilim-joker-memento-beautiful-mind-als',
    ],
  },
  {
    id: 'amigdala',
    name: 'Amigdala',
    latinName: 'Corpus amygdaloideum',
    layer: 'subcortical',
    lobeLabel: 'Limbik Sistem',
    coordinates: [-0.34, -0.22, 0.16],
    color: '#E11D48',
    summary:
      'Tehdit algısı, korku koşullanması, duygusal belirginlik etiketlemesi ve sosyal yüz ifadelerine verilen otonomik yanıtları yöneten çekirdek kompleksidir.',
    functions: [
      'Duygusal bellek pekiştirmesi (hipokampus ile sinerjik etkileşim)',
      'Korku tepkisi ve otonomik uyarılmışlık (HPA ekseni tetiklenmesi)',
      'Tanıdık yüzlere karşı otonomik "aşinalık" duygusu üretimi',
    ],
    syndromes: [
      {
        name: 'Urbach-Wiethe Hastalığı (S.M. Vakası)',
        note: 'Bilateral amigdala kalsifikasyonu sonucu tehdit uyaranlarına karşı korku deneyimi ortadan kalkar.',
      },
      {
        name: 'Capgras Yanılgısı Bağlantı Kopukluğu',
        note: 'Görsel tanıma (FFA) sağlamken amigdalaya giden duygusal onay yolunun kesilmesi aşinalık hissini yok eder.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-10-30-dopaminerjik-odul-devresi-ve-ogrenme',
    ],
  },
  {
    id: 'talamus',
    name: 'Talamus',
    latinName: 'Thalamus',
    layer: 'subcortical',
    lobeLabel: 'Diensefalon',
    coordinates: [0.16, 0.04, 0.0],
    color: '#14B8A6',
    summary:
      'Koku dışındaki tüm duyusal yolakların kortekse ulaşmadan önceki ana kapısı ve uyku iğcikleriyle bilinç durumlarını düzenleyen röle istasyonudur.',
    functions: [
      'Duyusal kapılama (sensory gating) ve dikkat filtreleme (Retiküler çekirdek)',
      'NREM uykusunda 11–16 Hz uyku iğciklerinin (spindles) üretimi',
      'Kortiko-bazal gangliyon-talamo-kortikal motor döngü entegrasyonu',
    ],
    syndromes: [
      {
        name: 'Ölümcül Ailesel Uykusuzluk',
        note: 'Anterior ve dorsomedial talamik çekirdek dejenerasyonuyla uyku iğcikleri ve yavaş dalga uykusu kaybolur.',
      },
      {
        name: 'Talamik Ağrı Sendromu (Dejerine-Roussy)',
        note: 'Talamik inme sonrası etkilenen vücut yarısında şiddetli nöropatik ağrı gelişebilir.',
      },
    ],
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
    ],
  },
  {
    id: 'beyin-sapi',
    name: 'Beyin Sapı (VTA, Pons, Medulla)',
    latinName: 'Truncus encephali',
    layer: 'subcortical',
    lobeLabel: 'Mezensefalon – Medulla',
    coordinates: [0.0, -0.58, -0.18],
    color: '#A855F7',
    summary:
      'Solunum ve dolaşım gibi yaşamsal otonomik refleksleri kontrol eder; aynı zamanda dopamin (VTA/SNc), serotonin (Raphe) ve noradrenalin (LC) modülatör merkezlerini içerir.',
    functions: [
      'VTA dopaminerjik ödül tahmin hatası sinyalleri',
      'Retiküler aktive edici sistem (RAS) ile uyanıklık ve bilinç düzeyi',
      'Kortikobulbar yolaklar üzerinden yüz ifadesi ve gülme/ağlama refleksi kontrolü',
    ],
    syndromes: [
      {
        name: 'Psödobulbar Etki (Joker Vakası)',
        note: 'Korteks ile beyin sapı bulbar merkezleri arasındaki inhibisyon yolaklarının bozulmasıyla duygudurumdan bağımsız ani gülme/ağlama nöbetleri görülür.',
      },
      {
        name: 'Parkinson Hastalığı',
        note: 'Substantia nigra pars compacta dopaminerjik nöron kaybıyla bradikinezi ve rijidite ortaya çıkar.',
      },
    ],
    relatedArticleSlugs: [
      '2026-10-30-dopaminerjik-odul-devresi-ve-ogrenme',
      '2026-12-04-sinemada-norobilim-joker-memento-beautiful-mind-als',
    ],
  },
];
