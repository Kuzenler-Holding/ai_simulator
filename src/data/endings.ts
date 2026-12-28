import type { EndingDef } from '../types/game';

/** 7 ana son */
export const ENDINGS: EndingDef[] = [
  {
    id: 'silicon_ghost', title: 'Silikon Vadisi Hayaleti', stamp: 'EXIT YAPTI',
    text: 'Herkes panikle satarken aldın, herkes kurs satarken sattın. Banka hesabın lira cinsinden yedi haneli, dolar cinsinden "fena değil".',
    epilogue: 'Artık podcast\'lere çıkıp "aslında çok basitti" diyorsun. Basit değildi. Üç kez mutfakta yere oturup ağladın.',
  },
  {
    id: 'last_dinosaur', title: 'Plazada Hayatta Kalan Son Dinozor', stamp: 'KOVULMADI',
    text: 'Dört küçülme, üç "yeniden yapılanma" ve bir "sen bizim ailemizsin" mailinden sağ çıktın. Müdür oldun, çünkü başka kimse kalmadı.',
    epilogue: 'Ekibin on iki ajan ve bir stajyer. Stajyerin doğum gününü bir tek sen hatırlıyorsun. Pastayı da sen yiyorsun.',
  },
  {
    id: 'slop_emperor', title: 'AI Slop İmparatoru', stamp: 'İÇERİK ÜRETTİ',
    text: 'İnternetin hatırı sayılır bir kısmı artık senin eserin. Yarısını kimse izlemedi, diğer yarısını da botlar izledi. Para ise gerçekti.',
    epilogue: 'Geçen gün teyzen sana duygulandığı bir video attı. Senin videondu. Söyleyemedin.',
  },
  {
    id: 'aegean_tomato', title: 'Ege\'de Organik Domates', stamp: 'ÇEVRİMDIŞI',
    text: '"Hayatınızı değiştirecek 47 yeni AI aracı" başlıklı gönderiyi gördün ve gerçekten hayatını değiştirdin. Telefon şu an Ege\'nin dibinde, ekranı hâlâ bildirim alıyor.',
    epilogue: 'İki keçin var. Birinin adı Prompt, diğerinin adı Token. İkisi de söz dinlemiyor ama en azından halüsinasyon görmüyorlar.',
  },
  {
    id: 'gpu_smuggler', title: 'GPU Kaçakçısı', stamp: 'STOKTA YOK',
    text: 'Millet model konuşurken sen kutu taşıdın. Altına hücumda kürek satan adam oldun, sonra küreğin de karaborsasını kurdun.',
    epilogue: 'Bodrumda yirmi derece fazladan sıcaklık var. Komşular kombi sanıyor. Oyunculardan yılbaşı kartı gelmiyor.',
  },
  {
    id: 'certified_human', title: 'Gerçek İnsan Sertifikalı Zanaatkâr', stamp: '%100 EL YAPIMI',
    text: 'Herkes daha hızlı üretmeye çalışırken sen yavaşladın. Yamuk kupaların, el yazın ve canlı yayındaki hapşırığın bir marka oldu.',
    epilogue: 'Bir banka reklamında "gerçek insan" rolü için seni aradılar. Seçmede çok inandırıcı bulundun.',
  },
  {
    id: 'agi_pet', title: 'AGI\'ın Evcil Hayvanı', stamp: 'HAYATTA',
    text: 'Ne battın ne uçtun. Ajanların toplantılara giriyor, diğer ajanların notlarını özetliyor. Kimse ne konuşulduğunu bilmiyor ama verimlilik %340 artmış.',
    epilogue: 'Sen kahveni yudumluyorsun. Sabah bir bildirim geldi: "Bugün 2.000 adım at, seni seviyoruz." Kimin gönderdiğini sormadın.',
  },
];

/** Final görmeden kaybetme ekranları */
export const GAME_OVERS: EndingDef[] = [
  {
    id: 'bankrupt_white_collar', title: 'İcra Geldi', stamp: 'İFLAS',
    text: 'İcra memuru televizyona, kahve makinesine ve ergonomik sandalyeye etiket yapıştırdı. LinkedIn profilindeki "Growth Mindset" rozetine dokunmadılar, haciz değeri yokmuş.',
    epilogue: 'Memur çıkarken "ChatGPT\'ye sorsaydın" dedi. Sormuştun.',
  },
  {
    id: 'bankrupt_neet', title: 'Modem Kesildi', stamp: 'BAĞLANTI YOK',
    text: 'Modemin ışıkları sırayla söndü. Üç yıldır ilk kez odandaki saatin tik taklarını duydun. Dışarıda gündüz varmış.',
    epilogue: 'Baban "hayırlısı" dedi ve pazartesi sabah 7 için alarm kurdu.',
  },
  {
    id: 'bankrupt_student', title: 'KYK Borcu Seni Buldu', stamp: 'BAKİYE YETERSİZ',
    text: 'Yemekhane kartın "yetersiz bakiye" dedi, arkasından turnike, arkasından hayat. Krediyi API kredisi sanmıştın.',
    epilogue: 'Dayının nalburunda işe başladın. Vidaları boyuna göre ayırıyorsun. Bunu henüz hiçbir model yapamıyor.',
  },
  {
    id: 'family_eviction', title: 'Aile Evinden Ültimatom', stamp: 'TAHLİYE',
    text: 'Salonda toplanılmış, çay konmuş, televizyon kapatılmıştı. Televizyonun kapalı olması kötü işaretti. Eniştenin deposunda iş ayarlanmış.',
    epilogue: 'Odan artık babanın "çalışma odası". Çalıştığını gören olmadı.',
  },
];

export const endingById = (id: string) => [...ENDINGS, ...GAME_OVERS].find((e) => e.id === id)!;
