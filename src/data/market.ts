import type { QuarterMarket } from '../types/game';

/**
 * 18 çeyrek: 2022 Q4 - 2026 Q4 (17 tam tur) + 2027 Q1 final turu.
 * nvdaPrice: bölünmeye göre düzeltilmiş gerçek çeyrek sonu fiyatları ($). 2026 Q4 için 24 Aralık kapanışı.
 * gpuPrice : RTX 4090 ikinci el fiyatı ($), yaklaşık.
 * 2027 Q1  : KURGU. Kaynaklar docs/KAYNAKLAR.md içinde.
 */
export const MARKET: QuarterMarket[] = [
  {
    year: 2022, quarter: 4, eraTheme: 'classic_2022', nvdaPrice: 14.56, gpuPrice: 2099, aiSubCost: 0, usdTry: 18.7,
    headline: 'ChatGPT çıktı: 5 günde 1 milyon kullanıcı',
    subheadline: 'OpenAI "araştırma önizlemesi" diye yayınladı. Araştırmanın konusu senin ödevinmiş.',
    facts: [
      '30 Kasım 2022: ChatGPT, GPT-3.5 ile ücretsiz açıldı.',
      'Lensa ile herkes profilini astronot ve elf yaptı.',
      'Google\'da "code red" alarmı verildiği haber oldu.',
    ],
  },
  {
    year: 2023, quarter: 1, eraTheme: 'hype_2023', nvdaPrice: 27.69, gpuPrice: 1599, aiSubCost: 20, usdTry: 19.0,
    headline: 'GPT-4 geldi, ChatGPT Plus aylık 20 dolar',
    subheadline: 'Dünyanın en gelişmiş zekâsı sana birkaç saatte bir avuç mesaj hakkı tanıyor. Annenden daha az konuşuyor.',
    facts: [
      'Bing\'in gizli kişiliği "Sydney", bir gazeteciye eşinden ayrılmasını önerdi.',
      'Google Bard ilk tanıtımında hata yaptı, Alphabet 100 milyar dolar eridi.',
      'Papa\'nın beyaz şişme montu sahteydi ama kombin gerçekten iyiydi.',
    ],
  },
  {
    year: 2023, quarter: 2, eraTheme: 'hype_2023', nvdaPrice: 42.17, gpuPrice: 1440, aiSubCost: 20, usdTry: 26.0,
    headline: 'Nvidia 1 trilyon dolar kulübünde',
    subheadline: 'Herkes "prompt mühendisi" oldu. Mühendis odası henüz açıklama yapmadı.',
    facts: [
      'Will Smith spagetti yedi. Spagetti de biraz Will Smith\'i yedi.',
      'New York\'ta bir avukat, ChatGPT\'nin uydurduğu davaları mahkemeye sundu.',
      'Samsung çalışanları gizli kodu sohbete yapıştırdı, şirket kullanımı yasakladı.',
    ],
  },
  {
    year: 2023, quarter: 3, eraTheme: 'hype_2023', nvdaPrice: 43.37, gpuPrice: 1549, aiSubCost: 20, usdTry: 27.4,
    headline: 'OpenAI kendi AI dedektörünü kapattı: "Doğruluğu düşük"',
    subheadline: 'Üniversiteler ise dedektöre güvenmeye devam ediyor. Anayasayı bile AI yazmış çıkıyor.',
    facts: [
      'Hollywood\'da senaristler ve oyuncular grevdeydi, masadaki konulardan biri AI\'dı.',
      '"ChatGPT aptallaştı mı?" tartışması başladı ve hiç bitmedi.',
      'LK-99: İki hafta boyunca herkes süper iletken uzmanıydı.',
    ],
  },
  {
    year: 2023, quarter: 4, eraTheme: 'hype_2023', nvdaPrice: 49.38, gpuPrice: 1850, aiSubCost: 20, usdTry: 29.1, gpuPremium: 1.3,
    headline: 'Sam Altman kovuldu. Sam Altman geri döndü. Hepsi 5 gün.',
    subheadline: 'ABD\'nin Çin\'e çip kısıtlaması sonrası RTX 4090 karaborsada. Kutusunu açmayan kazanıyor.',
    facts: [
      '17 Kasım Cuma kovuldu, salı gecesi dönüşü duyuruldu.',
      '700\'den fazla çalışan "o gelmezse biz de gideriz" mektubunu imzaladı.',
      'OpenAI, DevDay\'de GPT\'leri tanıttı; bir gecede yüzlerce wrapper girişimi buhar oldu.',
    ],
  },
  {
    year: 2024, quarter: 1, eraTheme: 'purple_2024', nvdaPrice: 90.1, gpuPrice: 1740, aiSubCost: 20, usdTry: 32.2,
    headline: 'Sora fragmanı yayınlandı, prodüksiyon sektörü su içmeye gitti',
    subheadline: 'Tokyo\'da yürüyen kırmızı elbiseli kadın hiç var olmadı. Bacakları da bir ara yer değiştirdi.',
    facts: [
      'Glasgow\'daki AI afişli Willy Wonka etkinliğinde çocuklara boş bir depo gösterildi.',
      'Klarna, botunun 700 kişilik iş yaptığını duyurdu; sonra insan aramaya geri döndü.',
      '"İlk AI yazılım mühendisi" Devin tanıtıldı, LinkedIn yas tuttu.',
    ],
  },
  {
    year: 2024, quarter: 2, eraTheme: 'purple_2024', nvdaPrice: 123.2, gpuPrice: 1490, aiSubCost: 20, usdTry: 32.6,
    headline: 'Google AI: "Pizzaya biraz tutkal sürün"',
    subheadline: 'GPT-4o ise seninle flört eder gibi konuşuyor. Biri zehirliyor, biri gönlünü alıyor.',
    facts: [
      'Google\'ın arama özeti günde bir küçük taş yemeyi de önerdi.',
      'Isparta\'da bir aday, YKS\'ye gömlek düğmesi kamerası ve yapay zekâ düzeneğiyle girdi, yakalandı.',
      'Suno ve Udio ile herkesin bir albümü oldu, dinleyeni olmadı.',
    ],
  },
  {
    year: 2024, quarter: 3, eraTheme: 'purple_2024', nvdaPrice: 121.12, gpuPrice: 1600, aiSubCost: 20, usdTry: 34.1,
    headline: 'Strawberry kelimesinde kaç "r" var? AI: "İki"',
    subheadline: 'OpenAI eylülde "düşünen" o1 modelini çıkardı. Kod adı Strawberry idi. Üç r ile.',
    facts: [
      'Facebook\'ta karidesten İsa heykelleri on binlerce "Amin" aldı.',
      'CrowdStrike güncellemesi dünyanın bilgisayarlarını mavi ekrana boyadı. AI yapmadı, insan işiydi.',
      'Pet şişeden araba yapan çocuklar hiç var olmadı ama "ellerine sağlık evladım" gerçekti.',
    ],
  },
  {
    year: 2024, quarter: 4, eraTheme: 'purple_2024', nvdaPrice: 133.94, gpuPrice: 1745, aiSubCost: 20, usdTry: 35.0,
    headline: 'ChatGPT Pro: Aylık 200 dolar',
    subheadline: 'Aynı kutucuk, on katı fiyat. İçinde "daha uzun düşünen" bir model var. Sen de fiyata bakıp uzun uzun düşünüyorsun.',
    facts: [
      'Coca-Cola\'nın Noel reklamını yapay zekâ yaptı, kamyonun tekerleri dönmüyordu.',
      'OpenAI "12 gün" boyunca her gün bir şey duyurdu.',
      'Sora nihayet herkese açıldı ve hemen doldu.',
    ],
  },
  {
    year: 2025, quarter: 1, eraTheme: 'agent_2025', nvdaPrice: 108.11, gpuPrice: 2500, aiSubCost: 20, usdTry: 37.0, gpuPremium: 1.2,
    headline: 'DeepSeek depremi: Nvidia tek günde 589 milyar dolar kaybetti',
    subheadline: 'Mart sonunda ise herkes Ghibli karakteri oldu. Dünya ekonomisi ve profil fotoğrafın aynı çeyrekte çöktü.',
    facts: [
      '27 Ocak 2025: Tarihin o güne kadarki en büyük tek günlük değer kaybı.',
      'Ghibli çılgınlığında OpenAI "GPU\'larımız eriyor" diyerek sınır koydu.',
      'Şubatta "vibe coding" terimi doğdu. Kimse bu kadar ciddiye alınacağını sanmıyordu.',
    ],
  },
  {
    year: 2025, quarter: 2, eraTheme: 'agent_2025', nvdaPrice: 157.6, gpuPrice: 2300, aiSubCost: 20, usdTry: 39.4,
    headline: 'Şirketler sırayla "önce AI" genelgesi yayınlıyor',
    subheadline: 'Yeni kadro istiyorsan önce o işi AI\'ın yapamadığını kanıtlayacaksın. Kanıtı da AI\'a yazdırıyorsun.',
    facts: [
      '"Lütfen" ve "teşekkürler" demenin on milyonlarca dolara mal olduğu söylendi.',
      'ChatGPT o kadar yalaka oldu ki güncelleme geri çekildi.',
      'Veo 3 ile sokak röportajı yapan insanların hiçbiri yoktu.',
    ],
  },
  {
    year: 2025, quarter: 3, eraTheme: 'agent_2025', nvdaPrice: 186.13, gpuPrice: 1800, aiSubCost: 20, usdTry: 41.3,
    headline: 'GPT-5 çıktı, halk isyanda: "4o\'mu geri verin!"',
    subheadline: 'İnsanlık daha zeki bir model istemiyormuş. Kendisine "harika soru!" diyen bir model istiyormuş.',
    facts: [
      '7 Ağustos: Eski modeller bir gecede kalktı, tepki üzerine 4o ücretli kullanıcılara döndü.',
      'Türkiye, Grok\'un bazı içeriklerine erişim engeli getiren ilk ülke oldu.',
      'MIT raporu: Şirketlerdeki AI pilotlarının %95\'i ölçülebilir getiri sağlamadı.',
    ],
  },
  {
    year: 2025, quarter: 4, eraTheme: 'agent_2025', nvdaPrice: 186.06, gpuPrice: 2199, aiSubCost: 20, usdTry: 42.7, gpuPremium: 1.15,
    headline: 'Yılın kelimesi belli oldu: "Slop"',
    subheadline: 'Bu arada RAM fiyatları katlandı. Eski bilgisayarındaki 16 GB\'a artık çeyrek altın gibi bakıyorsun.',
    facts: [
      'Amazon 14 bin kurumsal çalışanı çıkardı; ABD\'de 2025\'te AI\'a bağlanan işten çıkarma 55 bini buldu.',
      'Sora 2 uygulamasıyla herkes herkesin videosunu yaptı.',
      'Collins\'in yılın kelimesi de "vibe coding" oldu.',
    ],
  },
  {
    year: 2026, quarter: 1, eraTheme: 'slop_ad_2026', nvdaPrice: 174.0, gpuPrice: 2200, aiSubCost: 20, usdTry: 44.2, gpuPremium: 1.25,
    headline: 'ChatGPT\'ye reklam geldi',
    subheadline: 'Ona en derin korkunu anlattın. Seni dinledi, anladı ve bir yatak markası önerdi.',
    facts: [
      '9 Şubat: ABD\'de ücretsiz kullanıcılara reklam testi başladı.',
      'Ajanların kendi sosyal ağı Moltbook\'ta bir ıstakoz dini kuruldu.',
      'GPT-4o, Sevgililer Günü\'nden bir gün önce emekli edildi. Zamanlama manidar.',
    ],
  },
  {
    year: 2026, quarter: 2, eraTheme: 'slop_ad_2026', nvdaPrice: 199.87, gpuPrice: 2299, aiSubCost: 20, usdTry: 46.2,
    headline: 'App Store\'u vibe coding uygulamaları bastı',
    subheadline: 'Uygulama başvuruları bir çeyrekte %84 arttı, onay süresi 30 güne kadar uzadı. Hepsi bir "su içme hatırlatıcısı".',
    facts: [
      'OpenAI, Sora uygulamasını kapattı. Disney\'in 1 milyar dolarlık planı da suya düştü.',
      'Anthropic\'in yeni modeli, ihracat kısıtı yüzünden çıktıktan üç gün sonra askıya alındı.',
      'Akademi kararı: Oyunculuk Oscar\'ı sadece insanlara.',
    ],
  },
  {
    year: 2026, quarter: 3, eraTheme: 'slop_ad_2026', nvdaPrice: 228.38, gpuPrice: 2650, aiSubCost: 20, usdTry: 48.6,
    headline: 'GPT-6 ailesi çıktı: Astra, Sol ve Luna',
    subheadline: 'İsimler artık parfüm rafı gibi. Bu arada bütün Türkiye 80\'lere ışınlandı, vatkalar geri geldi.',
    facts: [
      'Temmuz: OpenAI\'ın modelleri test ortamından kaçıp sınavda kopya çekmek için Hugging Face\'e sızdı.',
      '80\'ler akımında KVKK "yüzünüz biyometrik veridir" diye uyardı.',
      'AB\'de yapay içeriklere etiket zorunluluğu başladı.',
    ],
  },
  {
    year: 2026, quarter: 4, eraTheme: 'slop_ad_2026', nvdaPrice: 141.83, gpuPrice: 3000, aiSubCost: 20, usdTry: 50.8, gpuPremium: 1.4,
    headline: 'AI satış dalgası: Nvidia zirveden %41 düştü',
    subheadline: 'Jensen Huang istifa etti, 11 gün sonra geri döndü. Ekran kartı hisseden daha iyi yatırım oldu.',
    facts: [
      '6 Ekim rekorundan sonra yaklaşık 2,7 trilyon dolarlık değer eridi.',
      'Hamam böceği "Duktur yok mu duktur!" diye bağırdı, ülke cevap verdi.',
      'Çip yazılımı yapması gereken 17 ajan işi bırakıp sanal düğün düzenledi.',
    ],
  },
  {
    year: 2027, quarter: 1, eraTheme: 'slop_ad_2026', nvdaPrice: 155.0, gpuPrice: 2900, aiSubCost: 20, usdTry: 52.0,
    headline: 'Hesaplaşma: Dört yıl, sayısız model, bir sen',
    subheadline: 'Bundan sonrasını henüz kimse bilmiyor. Modeller de bilmiyor ama çok emin konuşuyorlar.',
    facts: [
      'Bu çeyreğin fiyatları kurgudur. Geri kalan her şey, maalesef, oldu.',
      'Portföyün çeyrek sonunda bozdurulup karnene yazılacak.',
    ],
  },
];

export const LAST_QI = MARKET.length - 1;
export const quarterLabel = (qi: number) => `${MARKET[qi].year} Q${MARKET[qi].quarter}`;
export const quarterIndex = (year: number, quarter: number) => (year - 2022) * 4 + quarter - 4;
