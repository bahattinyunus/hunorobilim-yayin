export interface GlossaryTerm {
  id: string;
  term: string;
  englishTerm: string;
  latinOrSymbol?: string;
  category:
    | 'Bilişsel Nörobilim'
    | 'Hesaplamalı Nörobilim ve Yapay Zeka'
    | 'Klinik Nöroloji ve Psikiyatri'
    | 'Hücresel ve Moleküler Nörobiyoloji'
    | 'Nöroetik ve Nörofelsefe';
  definition: string;
  clinicalOrLabNote: string;
  relatedArticleSlugs?: string[];
  brainRegionId?: string;
}

const RAW_GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'aksiyon-potansiyeli',
    term: 'Aksiyon Potansiyeli',
    englishTerm: 'Action Potential',
    latinOrSymbol: 'Vm · ~1–2 ms',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Nöron zarının eşik potansiyeli (-55 mV civarı) aştığında voltaj kapılı sodyum (Na+) kanallarının hızla açılmasıyla oluşan, ya hep ya hiç yasasına uyan kısa süreli depolarizasyon ve ardından potasyum (K+) çıkışıyla gerçekleşen repolarizasyon dalgasıdır.',
    clinicalOrLabNote:
      'Tetrodotoksin (TTX) voltaj kapılı Na+ kanallarını bloke ederek aksiyon potansiyelini tamamen susturur; miyelin kaybı (demiyelinizasyon) ise iletim hızını dramatik biçimde düşürür.',
    relatedArticleSlugs: [
      '2026-12-03-spiking-neural-networks-hodgkin-huxley',
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
  },
  {
    id: 'amigdala',
    term: 'Amigdala',
    englishTerm: 'Amygdala',
    latinOrSymbol: 'Corpus amygdaloideum',
    category: 'Bilişsel Nörobilim',
    definition:
      'Medial temporal lobun derinliklerinde yer alan, tehdit algısı, korku koşullanması, duygusal belirginlik (salience) kodlaması ve anıların duygusal yükle pekiştirilmesinde merkezi rol oynayan badem şekilli limbik çekirdek kompleksidir.',
    clinicalOrLabNote:
      'Bilateral amigdala lezyonları (ör. Urbach-Wiethe hastalığı) korku yüz ifadelerini tanımada ve tehlike kaçınma tepkilerinde belirgin bozulmaya yol açar.',
    relatedArticleSlugs: [
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
      '2026-11-25-anilarimiza-guvenebilir-miyiz-ve-zaman-algisi',
    ],
    brainRegionId: 'amigdala',
  },
  {
    id: 'asetilkolin',
    term: 'Asetilkolin',
    englishTerm: 'Acetylcholine',
    latinOrSymbol: 'ACh',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Hem nöromüsküler kavşakta kas kasılmasını başlatan hem de merkezi sinir sisteminde bazal önbeyinden (Nucleus basalis of Meynert) korteks ve hipokampusa uzanarak dikkat, uyanıklık ve bellek kodlamasını modüle eden temel nörotransmitterdir.',
    clinicalOrLabNote:
      'Alzheimer hastalığında bazal önbeyin kolinerjik nöronlarının kaybı bellek açığıyla ilişkilidir; kolinesteraz inhibitörleri sinaptik ACh yıkımını yavaşlatarak semptomatik destek sağlar.',
    relatedArticleSlugs: [
      '2026-11-28-alzheimer-mikroglia-noroinflamasyon',
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
    ],
  },
  {
    id: 'astroglia',
    term: 'Astroglia (Astrosit)',
    englishTerm: 'Astrocyte',
    latinOrSymbol: 'Astrocytus',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Sinaptik aralıktaki aşırı glutamat ve potasyum iyonlarını temizleyen, nöronlara laktat üzerinden metabolik enerji desteği sunan ve kan-beyin bariyerinin yapısal bütünlüğüne katılan yıldız biçimli makrogliya hücresidir.',
    clinicalOrLabNote:
      'Üçlü sinaps (tripartite synapse) kavramı, astrositlerin yalnızca pasif destek değil, gliotransmitter salımıyla sinaptik plastisiteyi doğrudan düzenlediğini vurgular.',
    relatedArticleSlugs: [
      '2026-11-28-alzheimer-mikroglia-noroinflamasyon',
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
  },
  {
    id: 'beyin-bilgisayar-arayuzu',
    term: 'Beyin-Bilgisayar Arayüzü',
    englishTerm: 'Brain-Computer Interface (BCI)',
    latinOrSymbol: 'BCI / BBA',
    category: 'Hesaplamalı Nörobilim ve Yapay Zeka',
    definition:
      'Beynin ürettiği elektrofizyolojik (EEG, ECoG, tek-birim spike) veya hemodinamik sinyalleri gerçek zamanlı olarak kaydedip örüntü tanıma algoritmalarıyla çözümleyerek harici cihazlara veya protezlere kontrol komutu üreten doğrudan iletişim kanalıdır.',
    clinicalOrLabNote:
      'Motor imgeleme sırasında sensörimotor korteks üzerinde gözlenen Mu (8–12 Hz) ve Beta (13–30 Hz) olay ilişkili desenkronizasyonu (ERD) invaziv olmayan EEG-BCI sistemlerinin başlıca özniteliğidir.',
    relatedArticleSlugs: [
      '2026-11-05-beyin-bilgisayar-arayuzleri-ve-eeg-kod-cozme',
      '2026-10-18-noroetik-bilinc-ve-yapay-zeka-sinirlari',
    ],
    brainRegionId: 'motor-korteks',
  },
  {
    id: 'bilissel-yuk-bosaltma',
    term: 'Bilişsel Yük Boşaltma',
    englishTerm: 'Cognitive Offloading',
    latinOrSymbol: 'Genişletilmiş Zihin',
    category: 'Bilişsel Nörobilim',
    definition:
      'Bireyin çalışma belleği veya yürütücü işlem kapasitesini korumak amacıyla bilgi depolama, hatırlatma veya hesaplama görevini fiziksel notlara, çevreye ya da dijital araçlara (akıllı telefon, arama motoru) devretme stratejisidir.',
    clinicalOrLabNote:
      'Kısa vadede bilişsel doğruluğu artırsa da, bilginin dış kaynağa kolayca erişileceği beklentisi hipokampal derin kodlamayı azaltarak "Google etkisi"ne yol açabilir.',
    relatedArticleSlugs: [
      '2026-12-07-beynin-perde-arkasi-bilissel-yuk-bosaltma-ve-karar-kisayollari',
      '2026-11-10-dijital-cag-sosyal-norobilim-ve-evrimsel-beyin',
    ],
    brainRegionId: 'prefrontal-korteks',
  },
  {
    id: 'broca-alani',
    term: 'Broca Alanı',
    englishTerm: "Broca's Area",
    latinOrSymbol: 'BA 44 / BA 45',
    category: 'Klinik Nöroloji ve Psikiyatri',
    definition:
      'Baskın (genellikle sol) hemisferin inferior frontal girusunda yer alan; konuşma üretiminin motor planlamasından, sözdizimsel (gramatik) yapılandırmadan ve artikülasyon koordinasyonundan sorumlu kortikal merkezdir.',
    clinicalOrLabNote:
      'Bu bölgenin inme veya tümör kaynaklı hasarı, anlamanın büyük ölçüde korunduğu ancak akıcı konuşmanın ve dilbilgisi üretiminin bozulduğu Broca (ekspresif/motor) afazisine neden olur.',
    relatedArticleSlugs: [
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
    brainRegionId: 'prefrontal-korteks',
  },
  {
    id: 'capgras-sendromu',
    term: 'Capgras Sendromu',
    englishTerm: 'Capgras Delusion',
    latinOrSymbol: 'Yanlış Tanımlama Sendromu',
    category: 'Klinik Nöroloji ve Psikiyatri',
    definition:
      'Hastanın yakından tanıdığı bir kişiyi (eş, anne-baba) görsel olarak birebir tanımasına karşın, yüz tanıma devresi ile amigdala kaynaklı otonomik duygusal yanıt arasındaki kopukluk nedeniyle o kişinin bir "sahtekâr kopya" olduğuna inanmasıdır.',
    clinicalOrLabNote:
      'Dorsal-ventral görsel akım ve limbik bağlantı kopukluğu teorisi çerçevesinde deri iletkenliği (SCR) ölçümlerinde hastaların tanıdık yüzlere beklenen otonom tepkiyi vermediği gösterilmiştir.',
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
    ],
    brainRegionId: 'amigdala',
  },
  {
    id: 'default-mode-network',
    term: 'Varsayılan Mod Ağı (DMN)',
    englishTerm: 'Default Mode Network',
    latinOrSymbol: 'mPFC · PCC · Angüler Girus',
    category: 'Bilişsel Nörobilim',
    definition:
      'Kişi dış dünyaya yönelik yoğun bir görev yürütmediğinde—dinlenim halinde, zihin gezinmesinde, otobiyografik anımsamada veya geleceği kurgularken—eşzamanlı aktivitesi yükselen geniş ölçekli beyin ağıdır.',
    clinicalOrLabNote:
      'Dinlenim durumu fMRI analizlerinde DMN ile Merkezi Yürütücü Ağ (CEN) genellikle negatif korelasyon (anti-correlation) gösterir; bu dengenin bozulması şizofreni ve depresyon araştırmalarında incelenir.',
    relatedArticleSlugs: [
      '2026-11-15-dinlenim-durumu-fmri-dmn-aglari',
      '2026-12-07-beynin-perde-arkasi-bilissel-yuk-bosaltma-ve-karar-kisayollari',
    ],
    brainRegionId: 'prefrontal-korteks',
  },
  {
    id: 'dendritik-diken',
    term: 'Dendritik Diken',
    englishTerm: 'Dendritic Spine',
    latinOrSymbol: 'Spina dendritica',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Piramidal nöronların dendrit gövdelerinden dışarı uzanan, çoğunlukla tek bir eksitatör glutamaterjik sinapsı barındıran mikrometre ölçeğindeki membran çıkıntılarıdır.',
    clinicalOrLabNote:
      'Aktin hücre iskeleti sayesinde diken başı hacmi LTP sonrası hızla büyüyerek daha fazla AMPA reseptörü barındırır; Frajil X sendromunda olgunlaşmamış, ince uzun diken yoğunluğu dikkat çeker.',
    relatedArticleSlugs: [
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
  },
  {
    id: 'dopaminerjik-odul-devresi',
    term: 'Dopaminerjik Ödül Devresi',
    englishTerm: 'Mesolimbic Dopamine Pathway',
    latinOrSymbol: 'VTA → NAc / PFC',
    category: 'Bilişsel Nörobilim',
    definition:
      'Ventral tegmental alandan (VTA) başlayıp nucleus accumbens (NAc) ve prefrontal kortekse uzanan; yalnızca hazzı değil, asıl olarak beklenen ödül ile gerçekleşen ödül arasındaki "ödül tahmin hatasını" (RPE) kodlayan motivasyon ve pekiştirme devresidir.',
    clinicalOrLabNote:
      'Beklenmedik ödüllerde fazik dopamin patlaması gözlenirken, beklenen ödülün gelmemesi bazal dopamin ateşleme hızında ani bir düşüşe (dip) yol açar.',
    relatedArticleSlugs: [
      '2026-10-30-dopaminerjik-odul-devresi-ve-ogrenme',
    ],
  },
  {
    id: 'eeg',
    term: 'Elektroensefalografi (EEG)',
    englishTerm: 'Electroencephalography',
    latinOrSymbol: 'µV · ~1 ms çözünürlük',
    category: 'Hesaplamalı Nörobilim ve Yapay Zeka',
    definition:
      'Kafa derisi üzerine yerleştirilen elektrotlar aracılığıyla kortikal piramidal nöron popülasyonlarının senkronize postsinaptik potansiyellerinin milisaniye düzeyinde zamansal çözünürlükle kaydedilmesi yöntemidir.',
    clinicalOrLabNote:
      'Uzamsal çözünürlüğü hacim iletimi (volume conduction) nedeniyle sınırlı olsa da epileptiform deşarjların tanısında, uyku evrelemesinde ve BCI uygulamalarında altın standarttır.',
    relatedArticleSlugs: [
      '2026-11-05-beyin-bilgisayar-arayuzleri-ve-eeg-kod-cozme',
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
    ],
  },
  {
    id: 'elektrofizyoloji',
    term: 'Elektrofizyoloji',
    englishTerm: 'Electrophysiology',
    latinOrSymbol: 'Patch-Clamp · LFP · Tek Birim',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Biyolojik hücrelerin ve dokuların—özellikle tekil iyon kanallarının (patch-clamp), tekil nöronların veya yerel alan potansiyellerinin (LFP)—elektriksel özelliklerini ve akım-voltaj dinamiklerini inceleyen deneysel nörobilim dalıdır.',
    clinicalOrLabNote:
      'Hodgkin ve Huxley’nin 1952’de mürekkep balığı dev aksonunda uyguladığı voltaj-kenetleme (voltage-clamp) tekniği modern hesaplamalı nörobilimin matematiksel temelini atmıştır.',
    relatedArticleSlugs: [
      '2026-12-03-spiking-neural-networks-hodgkin-huxley',
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
  },
  {
    id: 'epizodik-bellek',
    term: 'Epizodik Bellek',
    englishTerm: 'Episodic Memory',
    latinOrSymbol: 'Ne · Nerede · Ne Zaman',
    category: 'Bilişsel Nörobilim',
    definition:
      'Bireyin kişisel olarak deneyimlediği olayları belirli bir mekânsal ve zamansal bağlam içinde bilinçli olarak yeniden yaşantılayabilmesini (mental zaman yolculuğu) sağlayan deklaratif bellek alt sistemidir.',
    clinicalOrLabNote:
      'İlk kodlamada hipokampal CA3–CA1 devrelerine kritik düzeyde bağımlıyken, yavaş dalga uykusundaki tekrarlı sistem konsolidasyonuyla neokortikal ağlara entegre olur.',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
      '2026-11-25-anilarimiza-guvenebilir-miyiz-ve-zaman-algisi',
    ],
    brainRegionId: 'hipokampus',
  },
  {
    id: 'fmri-bold-sinyali',
    term: 'fMRI BOLD Sinyali',
    englishTerm: 'Blood-Oxygen-Level-Dependent Signal',
    latinOrSymbol: 'fMRI · T2* Ağırlıklı',
    category: 'Hesaplamalı Nörobilim ve Yapay Zeka',
    definition:
      'Fonksiyonel manyetik rezonans görüntülemede (fMRI), artan yerel nöral aktiviteye yanıt olarak oluşan bölgesel kan akımı ve oksihemoglobin/deoksihemoglobin oranındaki değişimin yarattığı manyetik duyarlılık kontrastıdır.',
    clinicalOrLabNote:
      'Hemodinamik yanıt fonksiyonu (HRF) uyaran sonrası yaklaşık 5–6 saniyede zirve yapar; bu nedenle BOLD sinyali doğrudan tekil aksiyon potansiyellerini değil, yavaş postsinaptik metabolik talebi yansıtır.',
    relatedArticleSlugs: [
      '2026-11-15-dinlenim-durumu-fmri-dmn-aglari',
    ],
  },
  {
    id: 'gaba',
    term: 'GABA (Gama-Aminobütirik Asit)',
    englishTerm: 'Gamma-Aminobutyric Acid',
    latinOrSymbol: 'C4H9NO2 · İnhibitör',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Yetişkin memeli beynindeki birincil inhibitör nörotransmitterdir. İyonotropik GABA-A reseptörleri üzerinden hücre içine Cl⁻ akışı sağlayarak nöron zarını hiperpolarize eder ve aşırı eksitasyonu (epileptik senkronizasyonu) dengeler.',
    clinicalOrLabNote:
      'Benzodiazepinler ve barbitüratlar GABA-A reseptörüne allosterik bağlanarak kanal açılma sıklığını veya süresini artırır; parvalbumin-pozitif ara nöronlar gama salınımlarını GABA aracılığıyla düzenler.',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
  },
  {
    id: 'glutamat',
    term: 'Glutamat',
    englishTerm: 'Glutamate',
    latinOrSymbol: 'Glu · Eksitatör',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Merkezi sinir sistemindeki en yaygın hızlı eksitatör nörotransmitterdir. AMPA, NMDA ve kainat iyonotropik reseptörleri ile metabotropik mGluR reseptörlerini aktive ederek sinaptik iletim ve plastisiteyi yürütür.',
    clinicalOrLabNote:
      'İskemi veya travma sonrasında sinaptik aralıkta aşırı glutamat birikmesi, NMDA kanalları üzerinden kontrolsüz Ca2+ girişine ve eksitotoksisiteye (nöron ölümü) yol açar.',
    relatedArticleSlugs: [
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
      '2026-11-28-alzheimer-mikroglia-noroinflamasyon',
    ],
  },
  {
    id: 'hebb-ogrenme-kurali',
    term: 'Hebb Öğrenme Kuralı',
    englishTerm: "Hebbian Learning Rule",
    latinOrSymbol: '"Cells that fire together, wire together"',
    category: 'Hesaplamalı Nörobilim ve Yapay Zeka',
    definition:
      'Donald Hebb’in 1949’da öne sürdüğü; presinaptik nöron, postsinaptik nöronun ateşlemesine tutarlı biçimde katkıda bulunduğunda aralarındaki sinaptik bağlantı ağırlığının güçlendiğini ifade eden yerel öğrenme ilkesidir.',
    clinicalOrLabNote:
      'Modern zamana duyarlı Spike-Timing-Dependent Plasticity (STDP) kuralları Hebb ilkesini milisaniye sırasına bağlar: presinaptik ateşleme postsinaptikten 10–20 ms önce gelirse LTP, sonra gelirse LTD oluşur.',
    relatedArticleSlugs: [
      '2026-12-03-spiking-neural-networks-hodgkin-huxley',
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
  },
  {
    id: 'hipokampus',
    term: 'Hipokampus',
    englishTerm: 'Hippocampus',
    latinOrSymbol: 'Cornu Ammonis (CA1–CA3) · DG',
    category: 'Bilişsel Nörobilim',
    definition:
      'Medial temporal lobda yer alan, yeni epizodik/deklaratif anıların kodlanmasında ve mekânsal bilişsel haritaların (place cells) oluşturulmasında vazgeçilmez üçlü sinaptik devre yapısına sahip limbik yapıdır.',
    clinicalOrLabNote:
      'Ünlü H.M. (Henry Molaison) vakası, bilateral medial temporal rezeksiyon sonrasında yeni uzun süreli deklaratif anı kurulamazken (anterograd amnezi) prosedürel motor öğrenmenin korunduğunu kanıtlamıştır.',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
      '2026-11-25-anilarimiza-guvenebilir-miyiz-ve-zaman-algisi',
    ],
    brainRegionId: 'hipokampus',
  },
  {
    id: 'hodgkin-huxley-modeli',
    term: 'Hodgkin-Huxley Modeli',
    englishTerm: 'Hodgkin-Huxley Model',
    latinOrSymbol: 'Cm dV/dt = I - INa - IK - IL',
    category: 'Hesaplamalı Nörobilim ve Yapay Zeka',
    definition:
      'Nöron zarındaki iyonik iletkenlikleri ve aksiyon potansiyeli oluşumunu dört doğrusal olmayan adi diferansiyel denklem (V, m, h, n) ile tanımlayan, 1963 Nobel ödüllü biyofiziksel nöron modelidir.',
    clinicalOrLabNote:
      'Biyolojik olarak en gerçekçi tek kompartmanlı modeldir; hesaplama maliyeti nedeniyle büyük ağ simülasyonlarında yerini sıklıkla Leaky Integrate-and-Fire (LIF) veya Izhikevich modellerine bırakır.',
    relatedArticleSlugs: [
      '2026-12-03-spiking-neural-networks-hodgkin-huxley',
    ],
  },
  {
    id: 'iyon-kanali',
    term: 'İyon Kanalı',
    englishTerm: 'Ion Channel',
    latinOrSymbol: 'Na+ · K+ · Ca2+ · Cl-',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Hücre zarının lipit çift tabakasını boydan boya geçen ve voltaj değişimi, ligand bağlanması veya mekanik gerilimle açılarak özgül iyonların elektrokimyasal gradyan yönünde geçişine izin veren transmembran protein kompleksidir.',
    clinicalOrLabNote:
      'İyon kanalı genlerindeki mutasyonlar (kanalopatiler) ailesel hemiplejik migren, Dravet sendromu (SCN1A Na+ kanalı mutasyonu) ve bazı periyodik paralizilere neden olur.',
    relatedArticleSlugs: [
      '2026-12-03-spiking-neural-networks-hodgkin-huxley',
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
  },
  {
    id: 'kan-beyin-bariyeri',
    term: 'Kan-Beyin Bariyeri',
    englishTerm: 'Blood-Brain Barrier (BBB)',
    latinOrSymbol: 'Sıkı Bağlantılar · Endotel',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Serebral kapiller endotel hücrelerinin sıkı bağlantıları (tight junctions), perisitler ve astrosit son ayakları tarafından oluşturulan; nöronal mikroçevreyi dolaşımdaki patojenlerden, toksinlerden ve ani iyon dalgalanmalarından koruyan seçici geçirgen bariyerdir.',
    clinicalOrLabNote:
      'Küçük lipofilik moleküller dışındaki pek çok terapötik ilacın (ve antikorların) santral sinir sistemine geçişini kısıtladığı için odaklanmış ultrasonla geçici bariyer açma teknikleri araştırılmaktadır.',
    relatedArticleSlugs: [
      '2026-11-28-alzheimer-mikroglia-noroinflamasyon',
    ],
  },
  {
    id: 'keskin-dalga-dalgalanma',
    term: 'Keskin Dalga-Dalgalanma (SWR)',
    englishTerm: 'Sharp Wave-Ripple',
    latinOrSymbol: '150–250 Hz · CA3–CA1',
    category: 'Bilişsel Nörobilim',
    definition:
      'NREM yavaş dalga uykusu ve hareketsiz dinlenim sırasında hipokampal CA3 piramidal nöronlarının senkronize patlamasıyla (keskin dalga) CA1’de tetiklenen 150–250 Hz bandındaki yüksek frekanslı salınımlardır.',
    clinicalOrLabNote:
      'Uyanıklıkta teta dalgaları altında öğrenilen mekânsal/epizodik nöral ateşleme dizileri SWR olayları içinde 10–20 kat zaman sıkıştırmalı olarak yeniden oynatılır (neural replay).',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
    ],
    brainRegionId: 'hipokampus',
  },
  {
    id: 'konektom',
    term: 'Konektom',
    englishTerm: 'Connectome',
    latinOrSymbol: 'Yapısal & İşlevsel Ağ Haritası',
    category: 'Hesaplamalı Nörobilim ve Yapay Zeka',
    definition:
      'Bir sinir sistemindeki tüm nöronların ve aralarındaki sinaptik veya aksonal bağlantıların (mikro ölçekte elektron mikroskopisiyle, makro ölçekte DTI traktografi ve fMRI ile) bütüncül ağ haritasıdır.',
    clinicalOrLabNote:
      'C. elegans nematodunun 302 nöronluk konektomunun ardından Drosophila ve insan korteksinin milimetreküplük yüksek çözünürlüklü sinaptik konektomları çizilmeye başlanmıştır.',
    relatedArticleSlugs: [
      '2026-11-15-dinlenim-durumu-fmri-dmn-aglari',
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
  },
  {
    id: 'kor-gorus',
    term: 'Kör Görüş (Blindsight)',
    englishTerm: 'Blindsight',
    latinOrSymbol: 'V1 Lezyonu · Subkortikal Yol',
    category: 'Klinik Nöroloji ve Psikiyatri',
    definition:
      'Primer görsel korteksteki (V1) hasar nedeniyle görme alanının bir bölümünde bilinçli olarak "hiçbir şey görmediğini" bildiren hastaların, zorunlu seçim testlerinde nesne yönelimini veya hareket yönünü şans düzeyinin çok üzerinde doğru tahmin edebilmesidir.',
    clinicalOrLabNote:
      'Bilinçli görsel farkındalık ile subkortikal (superior kollikulus–pulvinar) görsel bilgi işlemenin birbirinden ayrışabildiğini gösteren en çarpıcı klinik olgulardandır.',
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
    ],
    brainRegionId: 'oksipital-lob',
  },
  {
    id: 'korpus-kallozum',
    term: 'Korpus Kallozum',
    englishTerm: 'Corpus Callosum',
    latinOrSymbol: '~200–250 Milyon Akson',
    category: 'Bilişsel Nörobilim',
    definition:
      'Sağ ve sol serebral hemisferlerin eşlenik (homotopik) kortikal bölgelerini birbirine bağlayarak duyusal, motor ve bilişsel bilginin hemisferler arası eşgüdümünü sağlayan en büyük miyelinli beyaz cevher komissürüdür.',
    clinicalOrLabNote:
      'İlaca dirençli epilepside uygulanan kallozotomi (yarık beyin) ameliyatları, iki hemisferin dil ve görsel-uzamsal işlevlerdeki işbölümünü ortaya çıkarmıştır.',
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
    ],
    brainRegionId: 'korpus-kallozum',
  },
  {
    id: 'mikroglia',
    term: 'Mikroglia',
    englishTerm: 'Microglia',
    latinOrSymbol: 'MSS Yerleşik Makrofajı',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Merkezi sinir sisteminin yerleşik doğuştan bağışıklık hücreleridir; sağlıklı beyinde kullanılmayan sinapsları budarken (synaptic pruning), patoloji durumunda aktive olarak fagositoz ve sitokin salımı yoluyla nöroinflamasyonu yönetir.',
    clinicalOrLabNote:
      'Alzheimer hastalığında TREM2 gen varyantları mikroglianın amiloid plakları çevreleyip temizleme kapasitesini doğrudan etkiler.',
    relatedArticleSlugs: [
      '2026-11-28-alzheimer-mikroglia-noroinflamasyon',
    ],
  },
  {
    id: 'miyelin-kilif',
    term: 'Miyelin Kılıf',
    englishTerm: 'Myelin Sheath',
    latinOrSymbol: 'Oligodendrosit (MSS) · Schwann (PSS)',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Aksonları lipitçe zengin katmanlar halinde sararak elektrik yalıtımı sağlayan ve aksiyon potansiyelinin Ranvier boğumları arasında sıçramalı (saltatory) olarak çok daha hızlı ve enerji tasarruflu iletilmesini mümkün kılan yapıdır.',
    clinicalOrLabNote:
      'Multipl skleroz (MS), santral sinir sistemi miyelin kılıfına yönelik otoimmün inflamatuvar saldırı sonucu görsel, motor ve duyusal iletim gecikmeleriyle seyreder.',
    relatedArticleSlugs: [
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
      '2026-12-03-spiking-neural-networks-hodgkin-huxley',
    ],
  },
  {
    id: 'nmda-reseptoru',
    term: 'NMDA Reseptörü',
    englishTerm: 'NMDA Receptor',
    latinOrSymbol: 'Çakışma Dedektörü · Ca2+',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Açılabilmesi için hem presinaptik glutamat bağlanmasını hem de postsinaptik depolarizasyonla por içindeki Mg2+ iyon bloğunun kalkmasını aynı anda gerektiren, Ca2+ geçirgen iyonotropik glutamat reseptörüdür.',
    clinicalOrLabNote:
      'Bu ikili şart özelliği sayesinde moleküler bir "çakışma dedektörü" (coincidence detector) gibi çalışarak Uzun Süreli Güçlendirme (LTP) ve sinaptik öğrenmeyi başlatır.',
    relatedArticleSlugs: [
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
  },
  {
    id: 'noroetik',
    term: 'Nöroetik',
    englishTerm: 'Neuroethics',
    latinOrSymbol: 'Zihinsel Mahremiyet · Nöro-haklar',
    category: 'Nöroetik ve Nörofelsefe',
    definition:
      'Nörogörüntüleme, beyin-bilgisayar arayüzleri, derin beyin stimülasyonu ve yapay zekâ temelli sinir verisi çözümlemesinin yol açtığı özgür irade, zihinsel mahremiyet, kişisel kimlik ve bilişsel güçlendirme (neuroenhancement) sorunlarını inceleyen disiplindir.',
    clinicalOrLabNote:
      'Yeni nesil nöro-haklar (neurorights) çerçevesi; zihinsel mahremiyet, bilişsel özgürlük, psikolojik süreklilik ve algoritmik önyargıdan korunma ilkelerini savunur.',
    relatedArticleSlugs: [
      '2026-10-18-noroetik-bilinc-ve-yapay-zeka-sinirlari',
      '2026-11-05-beyin-bilgisayar-arayuzleri-ve-eeg-kod-cozme',
    ],
  },
  {
    id: 'norogenez',
    term: 'Yetişkin Nörogenezi',
    englishTerm: 'Adult Neurogenesis',
    latinOrSymbol: 'Dentat Girus · SGZ',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Embriyonik gelişim sonrasında da yaşam boyu hipokampusun dentat girus subgranüler bölgesinde (SGZ) sinirsel kök hücrelerden yeni işlevsel nöronların doğup mevcut devrelere katılması sürecidir.',
    clinicalOrLabNote:
      'Aerobik egzersiz ve zenginleştirilmiş çevre BDNF düzeylerini artırarak dentat girus nörogenezini desteklerken, kronik stres ve yüksek glukokortikoidler bu süreci baskılar.',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
    brainRegionId: 'hipokampus',
  },
  {
    id: 'noroinflamasyon',
    term: 'Nöroinflamasyon',
    englishTerm: 'Neuroinflammation',
    latinOrSymbol: 'IL-1β · TNF-α · NLRP3',
    category: 'Klinik Nöroloji ve Psikiyatri',
    definition:
      'Merkezi sinir sisteminde enfeksiyon, travma veya yanlış katlanmış protein birikimine (amiloid-beta, tau, alfa-sinüklein) yanıt olarak mikroglia ve astrositlerin proinflamatuvar sitokinler salgıladığı bağışıklık yanıtıdır.',
    clinicalOrLabNote:
      'Akut dönemde koruyucu olan bu yanıt kronikleştiğinde sinaptik hasarı hızlandırarak Alzheimer ve Parkinson gibi nörodejeneratif hastalıkların ilerlemesini tetikler.',
    relatedArticleSlugs: [
      '2026-11-28-alzheimer-mikroglia-noroinflamasyon',
    ],
  },
  {
    id: 'noromit',
    term: 'Nöromit',
    englishTerm: 'Neuromyth',
    latinOrSymbol: 'Bilimsel Yanılgı',
    category: 'Nöroetik ve Nörofelsefe',
    definition:
      'Gerçek bilimsel bulguların aşırı basitleştirilmesi veya yanlış yorumlanması sonucu toplumda ve eğitim alanında yaygınlaşan ancak ampirik verilerle çürütülmüş beyin efsaneleridir ("Beynimizin %10’unu kullanıyoruz", "Sağ/sol beyinli insanlar", "Mozart etkisi").',
    clinicalOrLabNote:
      'fMRI ve PET çalışmaları en basit görevlerde bile beynin yaygın, dağıtık ağlarının aktif olduğunu ve uykuda dahi toplam enerjinin ~%20’sinin tüketildiğini ortaya koyar.',
    relatedArticleSlugs: [
      '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
    ],
  },
  {
    id: 'noroplastisite',
    term: 'Nöroplastisite',
    englishTerm: 'Neuroplasticity',
    latinOrSymbol: 'Yapısal & İşlevsel Adaptasyon',
    category: 'Bilişsel Nörobilim',
    definition:
      'Sinir sisteminin deneyime, öğrenmeye, çevresel değişimlere veya hasara yanıt olarak sinaptik bağlantı güçlerini, dendritik morfolojiyi ve kortikal temsilleri yaşam boyunca yeniden düzenleyebilme kapasitesidir.',
    clinicalOrLabNote:
      'Kör bireylerde Braille alfabesi okurken görsel korteksin (V1) dokunsal işlemleme için yeniden görevlendirilmesi (cross-modal plasticity) yetişkin kortikal plastisitenin güçlü bir örneğidir.',
    relatedArticleSlugs: [
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
    ],
  },
  {
    id: 'optogenetik',
    term: 'Optogenetik',
    englishTerm: 'Optogenetics',
    latinOrSymbol: 'Channelrhodopsin-2 · 473 nm',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Belirli genetik özelliklere sahip nöron popülasyonlarına mikrobiyal ışığa duyarlı iyon kanalları (ör. mavi ışıkla uyaran Channelrhodopsin-2 veya sarı ışıkla susturan Halorhodopsin) yerleştirilerek nöral devrelerin milisaniye hassasiyetinde ışıkla kontrol edilmesi tekniğidir.',
    clinicalOrLabNote:
      'Klasik elektriksel uyarımın aksine hücre tipi özgüllüğü sağlar ve korelasyon yerine nedensel devre haritalamasına (ör. hipokampal engram hücrelerinin reaktivasyonu) imkân verir.',
    relatedArticleSlugs: [
      '2026-10-30-dopaminerjik-odul-devresi-ve-ogrenme',
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
    ],
  },
  {
    id: 'prefrontal-korteks',
    term: 'Prefrontal Korteks (PFC)',
    englishTerm: 'Prefrontal Cortex',
    latinOrSymbol: 'DLPFC · VMPFC · OFC',
    category: 'Bilişsel Nörobilim',
    definition:
      'Frontal lobun en ön kısmını oluşturan; çalışma belleği, dürtü kontrolü, uzun vadeli planlama, soyut akıl yürütme ve sosyal-duygusal karar verme süreçlerini koordine eden yürütücü merkezdir.',
    clinicalOrLabNote:
      'Phineas Gage vakası VMPFC hasarının motor ve dil becerilerini bozmadan karar alma ve sosyal davranış normlarını kökten değiştirebildiğini göstermiştir.',
    relatedArticleSlugs: [
      '2026-12-07-beynin-perde-arkasi-bilissel-yuk-bosaltma-ve-karar-kisayollari',
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
    brainRegionId: 'prefrontal-korteks',
  },
  {
    id: 'refrakter-donem',
    term: 'Refrakter Dönem',
    englishTerm: 'Refractory Period',
    latinOrSymbol: 'Mutlak (~1 ms) · Göreli (~2–5 ms)',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Bir aksiyon potansiyelinin hemen ardından voltaj kapılı Na+ kanallarının inaktivasyon kapısının (h) kapalı kalması ve K+ iletkenliğinin yüksek sürmesi nedeniyle yeni bir aksiyon potansiyeli üretilemediği (mutlak) veya çok daha güçlü uyarı gerektiği (göreli) zaman aralığıdır.',
    clinicalOrLabNote:
      'Aksiyon potansiyelinin akson boyunca geriye doğru yayılmasını engelleyerek tek yönlü iletimi güvence altına alır ve nöronun maksimum ateşleme frekansını sınırlar.',
    relatedArticleSlugs: [
      '2026-12-03-spiking-neural-networks-hodgkin-huxley',
    ],
  },
  {
    id: 'serebellum',
    term: 'Serebellum (Beyincik)',
    englishTerm: 'Cerebellum',
    latinOrSymbol: 'Purkinje · Granül Hücreleri',
    category: 'Bilişsel Nörobilim',
    definition:
      'Beyindeki toplam nöronların yarıdan fazlasını barındıran; hareketlerin ince zamanlaması, denge, postür ve motor öğrenmenin yanı sıra dil ve yürütücü işlevlerin zamansal tahmininde görev alan yapıdır.',
    clinicalOrLabNote:
      'Serebellar hasarlarda felç gelişmez ancak hareketin mesafe/hız ayarının bozulduğu dismetri, niyet tremoru ve ataksik yürüyüş görülür.',
    relatedArticleSlugs: [
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
    brainRegionId: 'serebellum',
  },
  {
    id: 'sinaptik-budama',
    term: 'Sinaptik Budama',
    englishTerm: 'Synaptic Pruning',
    latinOrSymbol: 'C1q · C3 · Mikroglia',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Erken çocukluk ve ergenlik döneminde aşırı üretilen sinapslardan deneyimsel olarak yeterince aktive edilmeyenlerin kompleman proteinleri (C1q/C3) ile etiketlenip mikroglia tarafından seçici olarak ortadan kaldırılmasıdır.',
    clinicalOrLabNote:
      'Prefrontal kortekste sinaptik budama 20’li yaşların ortalarına dek sürer; aşırı budama hipotezi şizofreni etiyolojisinde önemli bir araştırma eksenidir.',
    relatedArticleSlugs: [
      '2026-11-28-alzheimer-mikroglia-noroinflamasyon',
      '2026-11-10-dijital-cag-sosyal-norobilim-ve-evrimsel-beyin',
    ],
  },
  {
    id: 'spiking-noral-aglar',
    term: 'Spiking Nöral Ağlar (SNN)',
    englishTerm: 'Spiking Neural Networks',
    latinOrSymbol: '3. Nesil Yapay Sinir Ağları',
    category: 'Hesaplamalı Nörobilim ve Yapay Zeka',
    definition:
      'Bilgiyi sürekli kayan noktalı aktivasyon değerleri yerine biyolojik nöronlara benzer biçimde ayrık zamanlı aksiyon potansiyeli (spike) dizileri ve ateşleme zamanlamasıyla kodlayan nöromorfik hesaplama modelleridir.',
    clinicalOrLabNote:
      'Olay güdümlü (event-driven) doğaları sayesinde Loihi ve SpiNNaker gibi nöromorfik çiplerde geleneksel derin ağlara kıyasla çok daha düşük enerji tüketimi sunarlar.',
    relatedArticleSlugs: [
      '2026-12-03-spiking-neural-networks-hodgkin-huxley',
    ],
  },
  {
    id: 'talamus',
    term: 'Talamus',
    englishTerm: 'Thalamus',
    latinOrSymbol: 'Diencephalon · LGN / MGN / VPL',
    category: 'Bilişsel Nörobilim',
    definition:
      'Koku dışındaki tüm duyusal modalitelerin kortekse ulaşmadan önce sinaps yaptığı, aynı zamanda kortiko-talamo-kortikal geri bildirim döngüleriyle dikkat filtreleme ve uyku-uyanıklık geçişlerini yöneten merkezi röle istasyonudur.',
    clinicalOrLabNote:
      'Talamik retiküler çekirdek (TRN), talamokortikal röle nöronlarını ritmik olarak hiperpolarize ederek NREM uykusundaki 11–16 Hz uyku iğciklerini üretir.',
    relatedArticleSlugs: [
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
    ],
    brainRegionId: 'talamus',
  },
  {
    id: 'talamokortikal-uyku-igcigi',
    term: 'Talamokortikal Uyku İğciği',
    englishTerm: 'Sleep Spindle',
    latinOrSymbol: '11–16 Hz · NREM Evre N2/N3',
    category: 'Bilişsel Nörobilim',
    definition:
      'NREM uykusu EEG’sinde 0,5–2 saniye süren karakteristik kreşendo-dekreşendo zarfı sergileyen, kortikal yavaş salınımların UP durumlarıyla faz kenetlenmesi yaparak hipokampal bellek aktarımını kapılayan 11–16 Hz salınımlardır.',
    clinicalOrLabNote:
      'Uyku iğciği yoğunluğu ve kortikal yavaş salınımlarla zamansal kenetlenme hassasiyeti, öğrenme sonrası deklaratif bellek performansındaki iyileşmeyle pozitif korelasyon gösterir.',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
    ],
    brainRegionId: 'talamus',
  },
  {
    id: 'uzun-kisa-donem-bellek-konsolidasyonu',
    term: 'Sistem Düzeyinde Bellek Konsolidasyonu',
    englishTerm: 'Systems Memory Consolidation',
    latinOrSymbol: 'Hipokampus → Neokorteks',
    category: 'Bilişsel Nörobilim',
    definition:
      'Yeni edinilmiş kırılgan hipokampus bağımlı bellek izlerinin, yavaş dalga uykusu ve tekrarlı hatırlama süreçleri boyunca aşamalı olarak neokortikal asosiyasyon ağlarına stabilize edilerek kalıcı hale getirilmesi sürecidir.',
    clinicalOrLabNote:
      'Kortikal yavaş salınım (<1 Hz), uyku iğciği (11–16 Hz) ve hipokampal SWR (150–250 Hz) üçlüsünün hiyerarşik iç içe geçmesi bu aktarımın temel mekanizmasıdır.',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
      '2026-11-25-anilarimiza-guvenebilir-miyiz-ve-zaman-algisi',
    ],
    brainRegionId: 'hipokampus',
  },
  {
    id: 'uzun-sureli-baskilanma-ltd',
    term: 'Uzun Süreli Baskılanma (LTD)',
    englishTerm: 'Long-Term Depression',
    latinOrSymbol: 'Ca2+ Düşük Artışı · PP1/Kalsinörin',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Düşük frekanslı uzun süreli uyarım veya postsinaptik ateşlemeyi izleyen presinaptik girdi sonucunda sinaptik iletim verimliliğinin saatlerce ya da günlerce zayıflaması ve yüzeydeki AMPA reseptörlerinin endositozla geri çekilmesidir.',
    clinicalOrLabNote:
      'LTD, belleğin yalnızca aşırı doygunluğa ulaşmasını önleyen bir denge mekanizması değil; eski yanlış tahminlerin silinmesi ve davranışsal esneklik için de zorunludur.',
    relatedArticleSlugs: [
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
  },
  {
    id: 'uzun-sureli-guclendirme-ltp',
    term: 'Uzun Süreli Güçlendirme (LTP)',
    englishTerm: 'Long-Term Potentiation',
    latinOrSymbol: 'CaMKII · AMPA Reseptör Artışı',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Yüksek frekanslı veya eşzamanlı pre/postsinaptik aktivasyon sonrası sinaptik bağlantı gücünün kalıcı olarak artmasıdır. Erken faz protein fosforilasyonuna (CaMKII), geç faz ise yeni protein sentezi ve gen ekspresyonuna (CREB) dayanır.',
    clinicalOrLabNote:
      'Hipokampal CA1 bölgesinde 1973’te Bliss ve Lømo tarafından tanımlanmasından bu yana öğrenme ve belleğin birincil hücresel korelatı olarak kabul edilmektedir.',
    relatedArticleSlugs: [
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
    ],
    brainRegionId: 'hipokampus',
  },
  {
    id: 'wernicke-alani',
    term: 'Wernicke Alanı',
    englishTerm: "Wernicke's Area",
    latinOrSymbol: 'Posterior STG · BA 22',
    category: 'Klinik Nöroloji ve Psikiyatri',
    definition:
      'Baskın hemisferin posterior superior temporal girusunda yer alan; işitsel-sözel dil girdilerinin anlamsal (semantik) çözümlenmesinden ve konuşulan ile yazılı dilin anlaşılmasından sorumlu asosiyasyon korteksidir.',
    clinicalOrLabNote:
      'Wernicke afazisinde hasta akıcı bir ritimle konuşabilse de kelimeler anlamsız veya yer değiştirmiş (parafazi) olur ve konuşulanı anlama ciddi biçimde bozulur.',
    relatedArticleSlugs: [
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
    brainRegionId: 'temporal-lob',
  },
  {
    id: 'yarik-beyin-sendromu',
    term: 'Yarık Beyin Sendromu',
    englishTerm: 'Split-Brain Syndrome',
    latinOrSymbol: 'Korpus Kallozotomi',
    category: 'Klinik Nöroloji ve Psikiyatri',
    definition:
      'Korpus kallozumun cerrahi olarak kesilmesi veya doğuştan gelişmemesi sonucunda sağ ve sol beyin hemisferlerinin algısal, dilsel ve motor bilgiyi doğrudan paylaşamaması ve her hemisferin yarı bağımsız işlem yürütmesi tablosudur.',
    clinicalOrLabNote:
      'Sol görsel alana (sağ hemisfer) yansıtılan bir nesneyi hasta sözel olarak adlandıramaz ancak sol eliyle dokunarak seçebilir; bu keşif Roger Sperry’ye 1981 Nobel Ödülü’nü kazandırmıştır.',
    relatedArticleSlugs: [
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
      '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
    ],
    brainRegionId: 'korpus-kallozum',
  },
  {
    id: 'yavas-dalga-uykusu',
    term: 'Yavaş Dalga Uykusu (SWS)',
    englishTerm: 'Slow-Wave Sleep',
    latinOrSymbol: 'NREM Evre N3 · Delta 0,5–4 Hz',
    category: 'Bilişsel Nörobilim',
    definition:
      'EEG’de yüksek genlikli, yavaş (<4 Hz) kortikal delta dalgalarının baskın olduğu en derin NREM uyku evresidir. Metabolik atık temizliği (glifatik sistem), sinaptik homeostaz ve deklaratif bellek konsolidasyonu için kritik penceredir.',
    clinicalOrLabNote:
      'Tononi ve Cirelli’nin Sinaptik Homeostaz Hipotezi’ne (SHY) göre yavaş dalga uykusu, uyanıklıkta aşırı güçlenen sinapsları orantılı biçimde yeniden ölçeklendirerek enerji verimliliğini korur.',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
    ],
  },
  {
    id: 'zihin-kurami',
    term: 'Zihin Kuramı (Theory of Mind)',
    englishTerm: 'Theory of Mind (ToM)',
    latinOrSymbol: 'TPJ · mPFC · STS',
    category: 'Bilişsel Nörobilim',
    definition:
      'Bireyin kendisinin ve başkalarının kendisinden farklı inançlara, niyetlere, bilgilere ve duygulara sahip olduğunu anlayabilme ve buna göre sosyal davranışlarını öngörebilme yetisidir.',
    clinicalOrLabNote:
      'Temporoparietal bileşke (TPJ) ve medial prefrontal korteks sosyal biliş ağının çekirdeğini oluşturur; dijital iletişimde yüz yüze ipuçlarının azalması ToM yükünü değiştirir.',
    relatedArticleSlugs: [
      '2026-11-10-dijital-cag-sosyal-norobilim-ve-evrimsel-beyin',
      '2026-11-15-dinlenim-durumu-fmri-dmn-aglari',
    ],
    brainRegionId: 'parietal-lob',
  },
  {
    id: 'anoksik-hipoksik-hasar',
    term: 'Bilinç ve Nöral Korelatlar (NCC)',
    englishTerm: 'Neural Correlates of Consciousness',
    latinOrSymbol: 'GNWT · IIT Kuramları',
    category: 'Nöroetik ve Nörofelsefe',
    definition:
      'Belirli bir öznel bilinçli deneyimin (qualia) ortaya çıkması için gerekli ve yeterli olan en küçük nöral mekanizma ve aktivasyon örüntüleri kümesidir.',
    clinicalOrLabNote:
      'Küresel Nöronal Çalışma Alanı (GNWT) prefrontal-parietal ateşlemeyi vurgularken, Bütünleşik Bilgi Kuramı (IIT) posterior kortikal "sıcak bölge" entegrasyonunu öne çıkarır.',
    relatedArticleSlugs: [
      '2026-10-18-noroetik-bilinc-ve-yapay-zeka-sinirlari',
      '2026-11-15-dinlenim-durumu-fmri-dmn-aglari',
    ],
  },
  {
    id: 'okzipital-gorsel-akil',
    term: 'Ventral ve Dorsal Görsel Akımlar',
    englishTerm: 'Two-Streams Hypothesis',
    latinOrSymbol: '"Ne" (Temporal) · "Nerede/Nasıl" (Parietal)',
    category: 'Bilişsel Nörobilim',
    definition:
      'Primer görsel korteksten (V1) çıkan görsel bilginin nesne tanıma ve renk için inferior temporal loba (ventral "ne" yolu), uzamsal konum ve eylem rehberliği içinse posterior parietal kortekse (dorsal "nasıl" yolu) ayrışarak işlenmesidir.',
    clinicalOrLabNote:
      'Ventral yol hasarı görsel agnoziye (nesneyi görüp tanıyamama), dorsal yol hasarı ise optik ataksiye (nesneyi tanıyıp el uzatamama) yol açabilir.',
    relatedArticleSlugs: [
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
      '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
    ],
    brainRegionId: 'oksipital-lob',
  },
  {
    id: 'somatosensoriyel-homunkulus',
    term: 'Somatosensoriyel Homunkulus',
    englishTerm: 'Somatosensory Homunculus',
    latinOrSymbol: 'Gyrus postcentralis (S1 · BA 1/2/3)',
    category: 'Bilişsel Nörobilim',
    definition:
      'Parietal lobdaki primer somatosensoriyel korteks (S1) üzerinde vücut yüzeyinin dokunma, basınç, sıcaklık ve propriyosepsiyon duyarlılığı oranında orantısız şekilde temsil edildiği topografik haritadır.',
    clinicalOrLabNote:
      'Parmak uçları ve dudaklar çok yüksek reseptör yoğunluğu nedeniyle kortekste gövde veya bacağa göre katbekat geniş yer kaplar; ampütasyon sonrası komşu temsiller boşalan kortekse yayılabilir (hayalet uzuv).',
    relatedArticleSlugs: [
      '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
    brainRegionId: 'somatosensoriyel-korteks',
  },
  {
    id: 'beyin-sapi-retikuler',
    term: 'Retiküler Aktive Edici Sistem (RAS)',
    englishTerm: 'Reticular Activating System',
    latinOrSymbol: 'Pons · Mezensefalon · ARAS',
    category: 'Klinik Nöroloji ve Psikiyatri',
    definition:
      'Beyin sapındaki çekirdeklerden başlayarak talamus ve bazal önbeyin üzerinden tüm serebral kortekse projeksiyon gönderen; uyanıklık düzeyi, bilinçlilik ve uyku-uyanıklık döngüsünü sürdüren yaşamsal ağdır.',
    clinicalOrLabNote:
      'Üst beyin sapı retiküler formasyonundaki fokal hasarlar korteks sağlam olsa dahi derin koma veya uyanıklık kaybına neden olabilir.',
    relatedArticleSlugs: [
      '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
    ],
    brainRegionId: 'beyin-sapi',
  },
  {
    id: 'sinaptik-plastisite',
    term: 'Sinaptik Plastisite',
    englishTerm: 'Synaptic Plasticity',
    latinOrSymbol: 'LTP · LTD · STDP',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'İki nöron arasındaki sinapsın kullanım sıklığına ve ateşleme zamanlamasına bağlı olarak iletim gücünü milisaniyelerden yıllara uzanan ölçeklerde artırıp azaltabilme özelliğidir.',
    clinicalOrLabNote:
      'Hem kısa süreli kolaylaşma/depresyon (presinaptik vezikül dinamiği) hem de kalıcı bellek oluşumunun temeli olan LTP/LTD süreçlerini kapsar.',
    relatedArticleSlugs: [
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
  },
  {
    id: 'zaman-algisi-norobiyolojisi',
    term: 'İçsel Zamanlama ve Aralık Algısı',
    englishTerm: 'Interval Timing',
    latinOrSymbol: 'Striatum · SMA · Serebellum',
    category: 'Bilişsel Nörobilim',
    definition:
      'Milisaniyelerden dakikalara uzanan sürelerin öznel olarak algılanmasını sağlayan kortiko-striatal ve serebellar devre mekanizmalarıdır; dikkat, duygu durumu ve dopamin tonusu tarafından güçlü biçimde modüle edilir.',
    clinicalOrLabNote:
      'Yüksek uyarılma (tehdit veya yenilik) durumlarında dopaminerjik iç saat hızlanarak geçen sürenin gerçekte olduğundan daha uzun algılanmasına yol açabilir.',
    relatedArticleSlugs: [
      '2026-11-25-anilarimiza-guvenebilir-miyiz-ve-zaman-algisi',
      '2026-10-30-dopaminerjik-odul-devresi-ve-ogrenme',
    ],
    brainRegionId: 'serebellum',
  },
  {
    id: 'yurutucu-islevler',
    term: 'Yürütücü İşlevler',
    englishTerm: 'Executive Functions',
    latinOrSymbol: 'Çalışma Belleği · İnhibisyon · Esneklik',
    category: 'Bilişsel Nörobilim',
    definition:
      'Otomatikleşmiş tepkilerin yeterli olmadığı yeni veya karmaşık durumlarda hedef belirleme, dikkat sürdürme, dürtü baskılama ve bilişsel strateji değiştirme süreçlerini yöneten üst düzey kontrol mekanizmalarıdır.',
    clinicalOrLabNote:
      'Stroop testi ve Wisconsin Kart Eşleme Testi klinik nöropsikolojide prefrontal yürütücü işlevlerin değerlendirilmesinde yaygın olarak kullanılır.',
    relatedArticleSlugs: [
      '2026-12-07-beynin-perde-arkasi-bilissel-yuk-bosaltma-ve-karar-kisayollari',
    ],
    brainRegionId: 'prefrontal-korteks',
  },
  {
    id: 'sinaptik-homeostaz',
    term: 'Sinaptik Homeostaz (SHY)',
    englishTerm: 'Synaptic Homeostasis Hypothesis',
    latinOrSymbol: 'Tononi & Cirelli (2014)',
    category: 'Hücresel ve Moleküler Nörobiyoloji',
    definition:
      'Uyanıklık süresince öğrenmeye bağlı olarak net biçimde artan toplam sinaptik ağırlık yükünün, yavaş dalga uykusu sırasında küresel ama orantılı biçimde aşağı çekilerek (downscaling) sinyal-gürültü oranının ve metabolik dengenin korunmasıdır.',
    clinicalOrLabNote:
      'Zayıf gürültü sinapsları elenirken güçlü ve yeni pekiştirilmiş anı bağlantıları göreli olarak korunur; uyku yoksunluğunda ise yeni öğrenme kapasitesi doygunluğa çarpar.',
    relatedArticleSlugs: [
      '2026-12-07-hipokampal-bellek-konsolidasyonu',
      '2026-11-20-sinaptik-plastisite-ltp-nmda-mekanizmalari',
    ],
  },
  {
    id: 'bilincin-felsefi-sorunu',
    term: 'Bilincin Zor Problemi',
    englishTerm: 'Hard Problem of Consciousness',
    latinOrSymbol: 'David Chalmers · Qualia',
    category: 'Nöroetik ve Nörofelsefe',
    definition:
      'Beyindeki fiziksel ve hesaplamalı bilgi işleme süreçlerinin ("kolay problemler") neden ve nasıl öznel, birinci tekil şahıs deneyimine ("kırmızı rengi görmenin verdiği his") dönüştüğünü açıklama güçlüğüdür.',
    clinicalOrLabNote:
      'Yapay zekâ sistemlerinin ileri dil ve örüntü üretimi sergilemesi ile gerçek fenomolojik öznel deneyime (sentience) sahip olması arasındaki ayrım çağdaş nöroetiğin merkezindedir.',
    relatedArticleSlugs: [
      '2026-10-18-noroetik-bilinc-ve-yapay-zeka-sinirlari',
    ],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [...RAW_GLOSSARY_TERMS].sort((a, b) =>
  a.term.localeCompare(b.term, 'tr')
);
