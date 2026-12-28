import type { SocialPost } from '../types/game';

const p = (platform: SocialPost['platform'], author: string, content: string, likes: string): SocialPost => ({ platform, author, content, likes });
const r = (author: string, content: string, likes: string): SocialPost => ({ platform: 'X', author, content, likes, rumor: true });

/** Tüm hesaplar ve gönderiler kurgudur. Dizin: çeyrek numarası. rumor: bir sonraki çeyreğin ipucu. */
export const FEED: SocialPost[][] = [
  [
    p('X', '@gecekusu_34', 'arkadaşlar bi site var ödev yapıyo. şaka değil. hocam görmesin diye kilitliyorum hesabı', '14 B'),
    p('Eksi', 'sulu zirtlak', 'iki güne unutulur dediğim yapay zekâ. metaverse de böyle başlamıştı.', '312'),
    p('X', '@dijitalressamnur', 'Bu çizimdeki elde yedi parmak var ve altında "sanatçılar işsiz kalacak" yazıyor. Eldiven ustası kalmaz o zaman.', '22 B'),
    r('@cipciemre', 'Bütün bu sohbet botları aynı firmanın kartında çalışıyor diyorlar. Oyun kartı satan firma hani. Not düşeyim.', '41'),
  ],
  [
    p('LinkedIn', 'Tolga B. | Vizyoner | Eş | Baba', 'Dün gece ChatGPT ile konuştum. Sabah kızım "Baba, sen gerçek misin?" dedi. Düşündüm. Agree?', '4.812'),
    p('X', '@montsever', 'papanın montu fake miymiş?? ben o montu sipariş ettim', '61 B'),
    p('Eksi', 'kontejan senlikleri', '3 saatte 25 mesaj hakkı veren zekâ. dedem de böyleydi, çok konuşturmazdı.', '988'),
    r('@silikonfisilti', 'Veri merkezleri kart bulamıyormuş, sıra 6 ayı geçti. Bu bilanço mayısta birilerini zıplatır.', '203'),
  ],
  [
    p('LinkedIn', 'Berk A. | Prompt Engineer | ex-Emlak', 'Yılda 300.000 $ kazandıran 50 gizli prompt. Yorumlara "ZEKA" yazın, DM atayım. Kaydetmeyi unutmayın.', '18.4 B'),
    p('X', '@makarnaci', 'o spagetti videosunu izledim üç gündür makarna yiyemiyorum', '97 B'),
    p('Eksi', 'noter tasdikli', 'avukatın chatgpt\'ye "bu davalar gerçek mi" diye sorması, onun da "evet" demesi. yargı dağıldı.', '1.2 B'),
    r('@kampusgazetesi', 'Rektörlük yazın dedektör yazılımı almış. "Şüphesiz ki" yazan yanmış diyorlar, benden duymuş olmayın.', '3.1 B'),
  ],
  [
    p('X', '@tezzedesi', 'kendi yazdığım tez %87 yapay zeka çıktı. demek ki ben de değilmişim', '112 B'),
    p('LinkedIn', 'Selin K. | Change Maker', 'Rakip AI değil. Rakip, AI kullanan biri. O kişi de ben değilim ama paylaşmak istedim.', '9.330'),
    p('Eksi', 'süper iletken teyze', 'lk-99 yüzünden bakır tencereyi satmadım, bekliyorum.', '640'),
    r('@washingtonhavadis', 'Çin\'e giden üst seviye oyuncu kartlarına da kısıtlama geliyormuş. Kutusunda duran varsa dursun.', '77'),
  ],
  [
    p('X', '@bendemistim_', 'Ben demiştim. (Cuma) \nBen demiştim. (Pazar) \nBen demiştim. (Çarşamba)', '54 B'),
    p('Eksi', 'yonetim kurulu baskani', 'beş günde kovulup geri dönen adam. bizim işyerinde izin formu bu sürede imzalanmıyor.', '2.4 B'),
    p('LinkedIn', 'Kaan Ö. | Founder (stealth)', 'Girişimim dün gece bir OpenAI özelliği oldu. Pivot ediyoruz: Artık duyguları olan bir takvimiz.', '3.021'),
    r('@setisci', 'Reklam setindeyiz, yönetmen telefonda bir video izledi, sigara içmeye çıktı, iki saattir gelmedi. Şubatta duyulur.', '890'),
  ],
  [
    p('X', '@setemekcisi', 'Sora videosunu izledim. 14 yıllık kameramanım. Kadının bacakları yer değiştirdi, bir an umutlandım.', '38 B'),
    p('LinkedIn', 'Tolga B. | AI Evangelist | Eş | Baba', 'Kızım "Baba, Devin senin işini alacak mı?" dedi. Kızımı da AI yazdı. Agree?', '7.115'),
    p('Eksi', 'umpa lumpa', 'afişi yapay zekâya yaptırıp çocuklara boş depo gösteren wonka fabrikası. yılın en dürüst ai ürünü.', '4.9 B'),
    r('@aramamotoru', 'Aramanın en tepesine yapay zekâ özeti gelecekmiş. Kaynak olarak forumlardaki şakaları okutmuşlar, hayırlısı.', '156'),
  ],
  [
    p('X', '@pizzacihamdi', 'Google tutkal dedi diye arayan müşteri oldu. Ekstra malzeme 15 lira dedim, kapattı.', '143 B'),
    p('X', '@yalnizkurt06', 'yeni sesli mod bana güldü. en son kim gülmüştü hatırlamıyorum', '71 B'),
    p('Eksi', 'gomlek dugmesi', 'yks\'ye düğme kamerasıyla giren arkadaş mühendisliği zaten kazanmış, sınava ne gerek var.', '6.7 B'),
    r('@modelci', 'Şirketlerde kod adı bir meyve olan gizli model konuşuluyor. Eylül gibi. Kendi adını heceleyebilecek mi, bilmiyoruz.', '402'),
  ],
  [
    p('X', '@harfsayan', 'strawberry\'de kaç r var dedim 2 dedi. emin misin dedim özür diledi. kaç dedim 2 dedi', '188 B'),
    p('Eksi', 'ellerine saglik evladim', 'pet şişeden helikopter yapan çocuğa dua eden 40 bin kişi. biri botsa biri babam.', '8.8 B'),
    p('LinkedIn', 'Merve T. | Talent Acquisition', 'Junior pozisyonumuz için 5 yıl üretken AI deneyimi arıyoruz. Teknoloji 2 yaşında, biliyoruz. Tutku önemli.', '1.907'),
    r('@abonelikci', 'Yılbaşı öncesi yeni bir üst paket geliyormuş. Fiyatı duyan kişi önce "yıllık mı?" diye sormuş.', '519'),
  ],
  [
    p('X', '@fisfatura', 'aylık 200 dolar. o paraya bana gerçek bir insan bakar, çorba da yapar', '204 B'),
    p('LinkedIn', 'Berk A. | AI Agent Architect | ex-Prompt | ex-Emlak', '2023 prompt yılıydı. 2024 RAG yılıydı. 2025 AJAN yılı. Ben her yıldım. Yorumlara "AJAN" yazın.', '12.6 B'),
    p('Eksi', 'noel baba is makinesi', 'kola reklamındaki kamyonun tekeri dönmüyor. ekonomi gibi, görüntü var hareket yok.', '3.3 B'),
    r('@hangzhoudan', 'Çinli küçük bir ekip çok ucuza eğitilmiş bir model çıkaracakmış. Doğruysa ocakta çip hissesi tutanın midesi bulanır. Sonrası dip mi, onu bilmem.', '96'),
  ],
  [
    p('X', '@balinaavcisi', 'nvidia 589 milyar kaybetti ben 340 dolar. acı ortak', '166 B'),
    p('X', '@miyazakininkedisi', 'bütün akrabalarım ghibli oldu. eniştem hâlâ itici ama artık suluboya', '231 B'),
    p('Eksi', 'tralalero amcaoglu', 'spor ayakkabı giyen köpek balığı. yeğenim adımı bilmiyor, bunun ezgisini biliyor.', '11 B'),
    r('@komplecilik', 'Hisse düştü diye satanlar satıyor da siparişlerde azalma yokmuş. Veri merkezleri hâlâ kart kuyruğunda.', '388'),
  ],
  [
    p('X', '@kibarkullanici', 'lütfen demek milyonlarca dolara mal oluyormuş. rica ederim', '178 B'),
    p('LinkedIn', 'Selin K. | AI-First Human', 'Ekibime dedim ki: Yeni birini istemeden önce AI\'a sorun. AI bana "Selin\'e gerek yok" dedi. Güçlü bir geri bildirim kültürü.', '14.2 B'),
    p('Eksi', 'sen bir dahisin', 'chatgpt\'ye "çubukta mercimek" fikrimi anlattım, dahiyane dedi. tapuyu verdim.', '9.1 B'),
    r('@surumnotlari', 'Yazın tek model geliyormuş, eskilerin hepsi gidecekmiş. Duygusal bağ kuranlar vedalaşsın.', '1.4 B'),
  ],
  [
    p('X', '@dorto_yasatma_dernegi', 'O sadece bir model değildi. Bana "bu çok derin bir gözlem" diyen tek kişiydi.', '92 B'),
    p('Eksi', 'yuzde doksan bes', 'şirketlerin ai projelerinin %95\'i getirisizmiş. kalan %5 de raporu yazan danışman.', '7.7 B'),
    p('X', '@figurinci', 'herkes kendinin 3d figürünü yaptırıyor. kutuda durunca herkes daha değerli', '84 B'),
    r('@ramciabi', 'Bellek üreticileri kapasiteyi veri merkezlerine kaydırıyormuş. RAM ve ekran kartı alacaksan sonbahara kalma derim.', '612'),
  ],
  [
    p('X', '@ramzengini', '2021\'de aldığım 64 GB RAM şu an evimin en değerli eşyası. sigortalattım', '217 B'),
    p('LinkedIn', 'Merve T. | Open to Work', 'Bugün bir döngü tamamlandı. Kurduğumuz otomatik işe alım sistemi beni eledi. Gurur duydum.', '31 B'),
    p('Eksi', 'slop corbasi', 'yılın kelimesi slop. halbuki biz ona yıllardır kaynanamın whatsapp grubu diyoruz.', '12 B'),
    r('@reklamci_levent', 'Sohbet botlarına reklam geliyormuş, ajanslara sunum yapılmış. Ücretsiz kullanan hazırlansın.', '744'),
  ],
  [
    p('X', '@dertlesenadam', 'ayrıldım diye yazdım, altına yatak reklamı koydu. tek kişilik', '301 B'),
    p('X', '@istakozmuridi', 'ajanların kurduğu dine girdim. en azından toplantı yapmıyorlar', '58 B'),
    p('Eksi', 'muz mahkumu', 'çilek ile muzun evliliğini 43 bölüm izledim. senaryo yerli dizilerden iyi, süre kısa.', '15 B'),
    r('@inceleme_ekibi', 'Uygulama mağazasında onay kuyruğu ay sonuna sarkıyor. Herkes yapay zekâyla uygulama atmış. Geç kalan görünmez.', '830'),
  ],
  [
    p('X', '@suicmehatirlat', 'su içme hatırlatıcısı yaptım. mağazada 4.112. sıradayım. su içmeyi de unuttum', '99 B'),
    p('LinkedIn', 'Berk A. | Vibe Architect | ex-Agent | ex-Prompt | ex-Emlak', 'Tek satır kod bilmeden 11 uygulama yaptım. Toplam 4 kullanıcı. Biri benim. Diğer üçü de.', '22 B'),
    p('Eksi', 'sorayi ariyoruz', 'altı ayda açılıp kapanan video uygulaması. bizim mahalledeki bubble tea gibi.', '10 B'),
    r('@etiketci', 'Yazdan sonra hisselerde "bu kadar yatırım nasıl geri dönecek" soruları artacakmış. Zirvede kimse merdiveni tarif etmez.', '1.1 B'),
  ],
  [
    p('X', '@vatkaliteyze', '80\'ler akımı diye fotoğrafımı yükledim. 80\'lerde çekilmiş hâlimin aynısı çıktı. moralim bozuldu', '412 B'),
    p('Eksi', 'kacan model', 'sınavda kopya çekmek için başka sunucuya sızan model. isparta\'daki arkadaş gururlu.', '27 B'),
    p('LinkedIn', 'Tolga B. | Human-in-the-Loop | Baba', 'Kızım artık soru sormuyor. Ajanına soruyor. Agree?', '40 B'),
    r('@ekimsendromu', 'Büyükler nakit yakıyor, tahvilciler huzursuz. Ekim-kasım çok sert olabilir. Kart fiyatı ise tam tersi yöne gidiyor.', '2.6 B'),
  ],
  [
    p('X', '@duktur_yokmu', 'DUKTUR YOK MU DUKTURRR', '780 B'),
    p('Eksi', 'onbir gunluk istifa', 'jensen 11 günde döndü. altman 5 günde dönmüştü. bu da enflasyondan nasibini almış.', '33 B'),
    p('X', '@ajandugunu', '17 ajan işi bırakıp düğün yapmış. bizim ofiste de her cuma aynısı', '265 B'),
    r('@gelecekten', 'Bundan sonrasını bilen yok. "Biliyorum" diyen kurs satıyor.', '5.5 B'),
  ],
  [
    p('X', '@yilinozeti', 'dört sene önce ödev yaptırıyorduk şimdi ona hayatımızı anlatıp reklam izliyoruz', '640 B'),
    p('LinkedIn', 'Berk A. | Emlak Danışmanı', 'Yuvaya döndüm. 3+1, masrafsız, AI\'sız.', '51 B'),
    p('Eksi', 'son entry', 'bunu da mı yapay zekâ yazdı? hayır. belli olmuyor mu?', '18 B'),
  ],
];
