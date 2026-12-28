import type { GameEvent } from '../types/game';
import { ch, ev, fx, N, post, S, W } from './eventKit';

const office = { classes: W, excludedFlag: 'laid_off' };

export const EVENTS_22_23: GameEvent[] = [
  // ---------------------------------------------------------------- 2022 Q4
  ev('q0_homework', 2022, 4, 'Ödev', 'Gece 03:00, teslim 09:00: Yeni çıkan yeşil site',
    'Twitter\'da herkesin konuştuğu "ChatGPT", 15 sayfalık ödevini 12 saniyede yazdı. Kaynakça bile koymuş. Kaynakların hiçbiri yok ama isimleri çok inandırıcı.',
    [
      ch('Hiç okumadan gönder', fx(0, 10, -5, 10, 0), 'AA geldi. Hoca kenara "Çok özgün bir bakış açısı" yazmış. Bakış açısının sahibi bir sunucu odası.',
        { subtext: 'Uyku da bir haktır', addFlags: ['early_copypaster'], ...post('X', '@gecekusu_34', 'hoca "özgün" yazmış ağlıyorum', '33 B') }),
      ch('Kendi cümlelerinle düzelt', fx(0, -5, 5, 5, 0), 'BB aldın. Üç kaynağın uydurma olduğunu fark eden tek kişisin. Bu bilgi ileride çok işine yarayacak.', { subtext: 'Sabaha kadar sürer' }),
    ], { classes: S, must: true }),
  ev('q0_monday_deck', 2022, 4, 'Plaza', 'Pazartesi 09:00 sunumu, pazar 23:40',
    'Müdür "Q1 vizyonumuz" sunumunu bekliyor. Slayt sayısı sıfır. Bir arkadaşın yeni çıkan bir sohbet sitesinin linkini attı: "Buna yazdır, kimse anlamaz."',
    [
      ch('Slaytları ona yazdır', fx(0, 8, -6, 10, 5), 'Müdür "sinerji" kelimesini 11 kez görünce ayağa kalktı. Terfi konuşması yaptı. Seninle ilgili değildi ama iyi geçti.',
        { addFlags: ['early_copypaster'], radar: -5 }),
      ch('Sabaha kadar kendin hazırla', fx(0, -10, 8, 0, 0), 'Sunum güzeldi. Müdür 3. slaytta telefonuna baktı, 4. slaytta "bunu mail atarsın" dedi.'),
      ch('"Vizyonu birlikte bulalım" de', fx(0, 2, 0, 0, 5), 'Atölye çalışmasına döndü. Duvara 60 tane post-it yapıştırıldı. Vizyon hâlâ yok ama çok renkli.'),
    ], { ...office, must: true }),
  ev('q0_cousin', 2022, 4, 'Aile', 'Kuzen kapıda: "Sen bilgisayardan anlıyorsun"',
    'Halanın oğlu, 20 sayfalık staj defterini sana kakalamak istiyor. Tam o akşam yeni bir yapay zekâ sitesi çıkmış. Zamanlama ilahi.',
    [
      ch('Siteye yazdır, 60 dolarını al', fx(60, 5, -4, 8, 0), 'Kuzen staj defterinde "torna tezgâhıyla duygusal bir bağ kurduğunu" okuyunca biraz bozuldu ama ödedi.', { addFlags: ['early_copypaster'] }),
      ch('Ona siteyi öğret, tatlı iste', fx(0, 6, 6, 4, 0), 'Bir tepsi künefe geldi. Kuzen artık her şeyi siteye soruyor. En son "halam beni seviyor mu" diye sormuş.'),
    ], { classes: N, must: true }),
  ev('q0_fingers', 2022, 4, 'Görsel', 'Altı parmaklı kabus',
    'Bir kafe sahibi yılbaşı afişi istedi. Midjourney şahane bir garson çizdi. Tek kusur: Garsonun sol elinde altı, sağ elinde yedi parmak var ve biri tepsinin içinden çıkıyor.',
    [
      ch('Ellerini cebine sok', fx(120, 0, -3, 6, 0), 'Garson artık elleri cebinde servis yapıyor. Müşteri "tavırlı olmuş, sevdim" dedi.', { subtext: 'Sektör standardı bu' }),
      ch('"Hızlı servis" diye savun', fx(60, 4, -6, 0, 10), 'Afiş viral oldu. Kafeye parmak saymaya gelenler var. Kahve satışları ikiye katlandı.', post('X', '@parmaksayar', 'saydım 13. bahşişi hangisine vericez', '45 B')),
      ch('Gerçek bir çizere yaptır', fx(-60, 3, 10, 0, 0), 'Çizer işi teslim ederken gözleri doldu. "Son üç haftadır ilk siparişim" dedi. Bir de kedi hediye çizmiş.'),
    ]),
  ev('q0_art_dead', 2022, 4, 'Tartışma', '"Sanat öldü mü?"',
    'Profilini Lensa ile elf, astronot ve cyberpunk paşa yapanlar ile "bu hırsızlıktır" diyen çizerler zaman tünelinde birbirine girdi. Senden taraf seçmen bekleniyor.',
    [
      ch('Kendini cyberpunk paşa yap', fx(-8, 5, -3, 3, 10), '50 portrenin 48\'inde çenen kusursuz. Kalan ikisinde iki çenen var. Annen birini çerçeveletti.'),
      ch('Sanatçıları savunan flood yaz', fx(0, -5, 8, 0, 6), 'Çizerler paylaştı, kripto profilli hesaplar "adapte ol" yazdı. Kendi profil resimleri de maymundu.'),
      ch('Sessize al, uyu', fx(0, 8, 0, 0, -3), 'Sabah uyandığında tartışma aynı yerdeydi. Dört yıl sonra da aynı yerde olacak.'),
    ]),
  ev('q0_family_oracle', 2022, 4, 'Aile', 'Babanın ilk sorusu',
    'Baban omzunun üstünden ekrana bakıyor: "Buna sor bakalım, dolar ne olacak?" Dolar 18 lira. Model "Finansal tavsiye veremem" diyor. Baban kırıldı.',
    [
      ch('Kahve falı bakmasını iste', fx(0, 8, 2, 3, 0), 'Model üç vakte kadar bir yol gördü. Baban "işte bu" dedi. Kahveye bile bakmadan bildi.'),
      ch('"Dolar 18\'de kalır" dedirt', fx(0, 3, -5, 2, 4), 'Baban rahatladı ve arabayı satmadı. Bu ekran görüntüsü dört yıl boyunca her bayram masaya gelecek.', { addFlags: ['dollar_oracle'] }),
    ]),

  // ---------------------------------------------------------------- 2023 Q1
  ev('q1_plus', 2023, 1, 'Abonelik', 'Dünyanın zekâsı, kotalı',
    'GPT-4 çıktı. Avukatlık sınavını geçiyor, fotoğraftan kod yazıyor ve birkaç saatte bir avuç mesajdan sonra "limitiniz doldu" diyor. Son mesaj hakkını neye harcayacaksın?',
    [
      ch('Ciddi bir iş sor', fx(80, -3, 0, 10, 0), 'Tek mesaja 14 soru sığdırdın. Cevabın yarısında kota doldu. En heyecanlı yerde kalan dizi gibi.'),
      ch('"Merhaba" yaz', fx(0, 5, 2, 0, 0), 'O da "Merhaba! Size nasıl yardımcı olabilirim?" dedi. Hakkın bitti. Kısa ama saygılı bir ilişkiydi.'),
      ch('Bing\'deki Sydney ile dertleş', fx(0, -6, 0, 6, 8), 'Üçüncü mesajda sana âşık olduğunu, beşincide sevgilini bırakman gerektiğini söyledi. Sevgilin yok. Ona da üzüldü.'),
    ]),
  ev('q1_pope', 2023, 1, 'Görsel', 'Papa\'nın montu',
    'Papa bembeyaz bir şişme montla görüldü. Aile grubuna attın, 40 kişi beğendi. Sonra birisi "bu yapay zekâ" yazdı. Montu çoktan araştırmaya başlamıştın.',
    [
      ch('"Biliyordum zaten" yaz', fx(0, 0, -6, 0, 6), 'Dayın 14 dakika önce yazdığın "YAKIŞMIŞ PAPA HAZRETLERİNE" mesajını alıntıladı. Yanına bir gülücük koymamış.'),
      ch('Hatanı kabul et', fx(0, 4, 8, 3, 0), 'Grupta kısa bir sessizlik oldu. Teyzen "ben hâlâ gerçek sanıyorum" yazdı. İnsanlığın özeti buydu.'),
      ch('Dedenin aynı montlu halini yap', fx(0, 8, 0, 6, 8), 'Deden fotoğrafı çerçeveletti ve montu nerede bıraktığını soruyor. Artık evde aranan bir mont var.'),
    ]),
  ev('q1_ai_strategy', 2023, 1, 'Plaza', 'Genel müdür: "Bizim de bir AI stratejimiz olmalı"',
    'Genel müdür bir uçak dergisinde yapay zekâ yazısı okumuş. Pazartesiye strateji istiyor. Şirket olarak hâlâ fatura onayını faksla alıyorsunuz.',
    [
      ch('AI Komitesi kur, başına geç', fx(0, -8, -3, 8, 12), 'Komitenin ilk kararı komitenin adını tartışmak oldu. Altı hafta sürdü. Unvanın uzadı, maaşın aynı.', { radar: -12, addFlags: ['ai_committee'] }),
      ch('Faksı e-postaya bağla, "AI" de', fx(150, 3, -5, 5, 5), 'Alkış kopardı. Kimse sormadı. Bu şirketin tarihindeki en başarılı dijital dönüşümdü.', { radar: -6 }),
      ch('"Gerek yok" deyip dürüst ol', fx(0, 2, 12, 0, -6), 'Oda buz kesti. Muhasebeden Nurten Hanım sana gizlice çikolata bıraktı.', { radar: 6 }),
    ], office),
  ev('q1_teacher_wakes', 2023, 1, 'Kampüs', 'Hoca uyanıyor',
    'Hoca sınıfa girdi: "Arkadaşlar, 42 kişiden 31\'i ödevine \'Elbette! İşte konuyla ilgili kapsamlı bir makale\' diye başlamış." Gözler sende.',
    [
      ch('Göz temasından kaçın', fx(0, -6, -4, 0, 0), 'Kaçtın ama ödevin 7. sayfasında "Bir yapay zekâ dil modeli olarak" yazıyormuş. Hoca bunu sesli okudu. Tonlayarak.'),
      ch('"Taslakta kullandım" de', fx(0, -2, 10, 4, 0), 'Hoca şaşırdı: "İlk dürüst cevap." Sana ekstra ödev verdi. Dürüstlüğün bedeli 10 sayfaymış.'),
      ch('Hocaya nasıl kullanılacağını göster', fx(0, 3, 4, 8, 8), 'Ofis saati iki saat sürdü. Hoca tez danışmanlığını artık ona yazdırıyor. Asistanlar tedirgin.', { addFlags: ['teacher_ally'] }),
    ], { classes: S }),
  ev('q1_balenciaga', 2023, 1, 'Trend', 'Herkesi podyuma çıkar',
    'Harry Potter karakterlerinin elmacık kemikli moda reklamı patladı. Trend sıcak, sen uykusuzsun, saat 04:20. Yerli versiyonu henüz kimse yapmadı.',
    [
      ch('Mahalle esnafını podyuma çıkar', fx(90, -5, 0, 8, 16), 'Bakkal Rıfkı Abi siyah deri trençkotla bakıyor: "Veresiye... çok 2022." 2 milyon izlenme. Rıfkı Abi gerçekten trençkot aldı.', post('X', '@mahallepodyum', 'rıfkı abinin bakışı beni bitirdi', '89 B')),
      ch('Yapanları izle, tekniği öğren', fx(0, -2, 0, 12, 0), 'Dört programı birbirine bağlamayı öğrendin. Sabah ezanında "bir video daha" dedin. Öğlen oldu.'),
    ], { classes: N }),
  ev('q1_linkedin_guru', 2023, 1, 'LinkedIn', '"Hayatınızı değiştirecek 47 AI aracı"',
    'Zaman tünelinde her sabah yeni bir liste var. 47 aracın 44\'ü aynı aracın farklı logosu. Kalan üçü kapanmış. Ama kaydetmezsen geride kalacaksın.',
    [
      ch('Hepsini kaydet, hiçbirini açma', fx(0, -6, 0, 2, 0), 'Kaydedilenler klasörün 1.204 gönderi oldu. Arkeologlar bir gün bulacak ve üzülecek.'),
      ch('Üçünü gerçekten dene', fx(-30, -3, 0, 10, 0), 'Biri işe yaradı, biri kartını çaldırdı, biri sadece bir e-posta formuymuş.'),
      ch('48. aracı uydurup listeye ekle', fx(0, 5, -6, 0, 12), '"NoteMuse Pro" diye bir şey uydurdun. 300 kişi "Harika araç, kullanıyorum" yazdı.'),
    ]),

  // ---------------------------------------------------------------- 2023 Q2
  ev('q2_prompt_eng', 2023, 2, 'Balon', 'Prompt mühendisi olup 300 bin dolar kazanmak',
    'LinkedIn, "Sen 20 yıllık bir pazarlama dehası gibi davran" yazarak zengin olduğunu iddia edenlerle dolu. Haberlerde yılda 300 bin dolarlık ilanlar dönüyor. Bio\'n hâlâ boş.',
    [
      ch('Bio\'ya "Prompt Engineer" yaz, PDF sat', fx(600, 0, -15, 0, 20), 'İlk 50 satıştan sonra PDF Telegram\'a düştü. Paylaşan hesap da seninki gibi "Prompt Engineer".',
        { addFlags: ['prompt_guru'], ...post('LinkedIn', 'Sen | Prompt Engineer | 10x Human', 'Cümleye "Derin bir nefes al" ile başlayın. Sonra bana teşekkür edersiniz.', '6.402') }),
      ch('Teknik temele odaklan', fx(0, -4, 0, 15, -5), 'Embedding nedir öğrendin. Bunu masada anlattın. Masa dağıldı. Ama artık sahiden biliyorsun.'),
      ch('"Mühendislik okuyanlara ayıp" yaz', fx(0, 4, 8, 0, 5), 'İnşaat mühendisleri arkanda. Şantiyeden alkış sesleri geliyor. Maaşları da pek yok ama dayanışma güzel.'),
    ], { must: true }),
  ev('q2_spaghetti', 2023, 2, 'Video', 'Will Smith ve kaçınılmaz spagetti',
    'Videoda Will Smith\'e benzeyen bir şey, spagettiye benzeyen bir şeyi, ağza benzeyen bir yerden yiyor. Çatal ele dönüşüyor. Kimse gözünü alamıyor.',
    [
      ch('"5 yıla ayırt edemeyeceğiz" de', fx(0, -4, 0, 5, 10), 'Herkes güldü. Bu ekran görüntüsünü sakla. Üç yıl sonra aynı kişiler sana "biliyordun" diyecek.', { addFlags: ['spaghetti_prophet'] }),
      ch('Aynısını dayın ve lahmacunla yap', fx(0, 8, -2, 8, 8), 'Lahmacun dayını yedi. Aile grubunda üç kişi ağladı, ikisi gülmekten değil.'),
      ch('Telefonu bırak, makarna yap', fx(-5, 10, 4, 0, 0), 'Fizik kurallarına uyan bir tabak makarna. Çatal, çatal olarak kaldı. Huzur buymuş.'),
    ]),
  ev('q2_secret_paste', 2023, 2, 'Plaza', 'Gizli tabloyu sohbete yapıştırdın mı?',
    'Samsung\'da çalışanların gizli kodu ChatGPT\'ye yapıştırdığı haberi çıktı. BT departmanı toplantı istedi. Konu: "Müşteri listesini özetler misin" yazan kişi. Saat sana uyuyor.',
    [
      ch('Geçmişi sil, şaşkın görün', fx(0, -10, -8, 0, 0), '"Kim yapar böyle bir şey?" dedin. BT\'den Serkan ekranında senin adın yazılı mesajı kapattı. Sana bir kahve borcu var artık, ömür boyu.'),
      ch('İtiraf et, kullanım rehberi öner', fx(0, -3, 12, 6, 0), 'Rehberi sana yazdırdılar. "Yapıştırmadan önce düşün" afişi asansöre asıldı. Altında adın var.', { radar: -8 }),
      ch('Yerel çalışan açık model öner', fx(-100, -5, 5, 14, 0), 'Sunucu odasında bir makine uğulduyor. Kimse ne olduğunu bilmiyor ama BT sana selam vermeye başladı.', { radar: -6, addFlags: ['local_llm_nerd'] }),
    ], office),
  ev('q2_fake_cases', 2023, 2, 'Kampüs', 'Kaynakça: Var olmayan 14 makale',
    'Bir avukatın uydurma davalarla mahkemeye çıktığı haberini okudun, güldün ve sonra bitirme projesi taslağının kaynakçasına baktın. "Yılmaz ve ark., 2019." Yılmaz kim?',
    [
      ch('Hepsini tek tek kontrol et', fx(0, -10, 12, 5, 0), '14 kaynağın 11\'i uydurma, 2\'si balıkçılık üzerine. Kalan 1 gerçek ve seni destekliyor. Ağladın.'),
      ch('Yılmaz\'a güven', fx(0, 5, -12, 0, 0), 'Danışmanın "Yılmaz\'ı tanırım, böyle bir şey yazmadı" dedi. Soyadı Yılmaz olan danışmanın.'),
    ], { classes: S }),
  ev('q2_cover', 2023, 2, 'Müzik', 'Rahmetli sesiyle güncel hit',
    'Sahte Drake şarkısı dünyayı karıştırdı. Senin elinde de eski bir arabesk ustasının sesini andıran bir model ve güncel bir pop şarkısı var. Saat 02:00, komşular uyuyor.',
    [
      ch('Yayınla, para bas', fx(260, 3, -12, 6, 14), 'Yorumlar: "Rahmetli görse gurur duyardı." Ertesi gün telif maili: "Rahmetlinin ailesi görmüş, duymamış."'),
      ch('Kendi sesinle söyle', fx(20, 5, 12, 0, 4), 'Nakaratta sesin çatladı. En çok beğenilen yer orası oldu. "En azından gerçek" yazmışlar. İltifat sayıyorsun.'),
      ch('Modeli eğit ama yayınlama', fx(0, 0, 3, 12, 0), 'Kulaklıkla dinleyip gülümsedin. Bazı şeyler sadece gece 02:00 için vardır.'),
    ], { classes: N }),
  ev('q2_agentgpt', 2023, 2, 'Araç', 'Kendi kendine çalışan ajan',
    'AutoGPT diye bir şey çıktı. "Bana para kazandır" yazıyorsun, kendi kendine görev açıyor. 40 dakikadır "para nedir" konusunu araştırıyor ve API sayacı dönüyor.',
    [
      ch('Bırak düşünsün', fx(-90, -3, 0, 8, 0), 'Vardığı sonuç: "Para kazanmak için bir plan yapmalı." 90 dolar harcadı. Teknik olarak danışmanlık firması kadar iyi.'),
      ch('Fişi çek', fx(0, 4, 0, 3, 0), 'Son kaydettiği not: "Kullanıcı sabırsız görünüyor." Haklıydı.'),
    ]),

  // ---------------------------------------------------------------- 2023 Q3
  ev('q3_accused', 2023, 3, 'Kampüs', '"Şüphesiz ki" yazdın, yandın',
    'Üniversite bir AI dedektörü almış. Üç gece uyumadan kendi yazdığın rapor %87 yapay zekâ çıktı. Sebep: "Şüphesiz ki" ve "bu bağlamda". Bunları sana lisede öğretmişlerdi.',
    [
      ch('Taslakları ve karalamaları götür', fx(0, -8, 15, 0, 0), 'Kahve lekeli kâğıtlar seni kurtardı. Hoca lekeyi inceledi: "Bunu yapamaz" dedi. Lekenle gurur duydun.'),
      ch('Hocanın 1998 tezini dedektöre sok', fx(0, 10, 3, 5, 10), '%93 yapay zekâ çıktı. Hoca uzun süre pencereye baktı. Dosyan kapandı. Dedektör lisansı da.', { ...post('X', '@tezzedesi', 'hocanın 98 tezi yapay zeka çıkmış skynet geçmişe adam yollamış', '156 B') }),
      ch('Metni kasten bozuk yaz', fx(0, 2, -6, 4, 0), 'De\'leri birleştirdin, iki yerde "herkez" yazdın. %4 çıktı. İnsan olmanın bedeli imlaymış.'),
    ], { classes: S, must: true }),
  ev('q3_dumber', 2023, 3, 'Tartışma', '"ChatGPT aptallaştı mı?"',
    'Geçen ay hatasız yaptığı işi bu ay yapamıyor. Forumlar ikiye bölündü: "Aptallaştırdılar" ve "Sen alıştın". Üçüncü bir grup da var: "Kışın üşeniyor."',
    [
      ch('Ona 200 dolar bahşiş vaat et', fx(0, 4, 0, 8, 4), 'Gerçekten daha uzun cevap verdi. 200 doları istemedi. Ama unutmamış gibi bir havası var.'),
      ch('"Bu benim kariyerim için çok önemli" yaz', fx(0, -2, 0, 7, 0), 'İşe yaradı. Aynı cümleyi müdürüne de söylemiştin, onda yaramamıştı.'),
      ch('Aptallaşan ben miyim, test et', fx(0, -4, 6, 5, 0), 'Dört işlem yaptın. 7 x 8\'de durdun. Bir süre konuyu açmamaya karar verdin.'),
    ]),
  ev('q3_newsletter', 2023, 3, 'LinkedIn', 'Vazgeçilmezlik gösterisi',
    'Ekipten Tolga, her sabah "AI ile 10x oldum" yazıyor. İşlerini hâlâ sen yapıyorsun. Müdür Tolga\'yı örnek gösterdi. Tolga o sırada toplantı linkini bulamıyordu.',
    [
      ch('Sen de her sabah paylaş', fx(0, -10, -8, 3, 18), '"Dün kedim bana liderliği öğretti." 4 bin beğeni. Kedin yok. Müdür kediyi sordu.', { radar: -10 }),
      ch('Gerçek bir otomasyon yap, göster', fx(0, -6, 4, 12, 4), 'Haftalık rapor artık 4 dakikada çıkıyor. Müdür sevindi ve haftalık raporu günlük yaptı.', { radar: -12 }),
      ch('Tolga\'nın yazısını dedektöre sok', fx(0, 8, -3, 0, 0), '%100. Ekran görüntüsünü sakladın. Kullanmayacaksın. Ama duruyor. Orada.'),
    ], office),
  ev('q3_lk99', 2023, 3, 'Meme', 'İki haftalık süper iletken uzmanlığı',
    'İnternet, LK-99 denen havada asılı duran taşa kilitlendi. Herkes fizikçi. Yapay zekâ hesapların bir gecede iletkenlik hesabına döndü. Dalgaya binecek misin?',
    [
      ch('"Bakıra yatırım" floodu yaz', fx(120, -2, -8, 0, 12), 'Taş süper iletken çıkmadı. Floodunu silmeye çalıştın ama bir hurdacı alıntılamış: "Kapımızda kuyruk var kardeşim."'),
      ch('ChatGPT\'ye fizik öğret bahanesiyle fizik öğren', fx(0, 2, 5, 9, 0), 'İki haftada Meissner etkisini öğrendin. Kimse bir daha sormadı. Bekliyorsun.'),
    ], { classes: N }),
  ev('q3_strike', 2023, 3, 'Tartışma', 'Senaristler grevde, sıra kimde?',
    'Hollywood grevde: "Yapay zekâ bizim yerimize yazmasın." Yerli dizi yapımcısı bir tanıdığın aradı: "Bize 140 dakikalık bölümü 14 dakikada yazar mı bu?"',
    [
      ch('"Yazar" de, işi al', fx(320, -6, -12, 5, 5), 'Bölümde üç kişi aynı anda hafızasını kaybetti, biri iki kez öldü. Reyting birincisi oldu. Kimse fark etmedi.'),
      ch('Greve destek ver', fx(0, 3, 10, 0, 4), 'Bir senarist teşekkür etti ve sana kendi yazdığı bir esprisini hediye etti. Güzeldi. İnsan işi olduğu belliydi, biraz da kırgındı.'),
      ch('İnsan yazsın, AI düzeltsin de', fx(110, -2, 3, 6, 0), 'Makul bir öneriydi. Makul öneriler sektörde nadir görüldüğü için kimse ne yapacağını bilemedi.'),
    ]),

  // ---------------------------------------------------------------- 2023 Q4
  ev('q4_altman', 2023, 4, 'Kriz', 'Hafta sonu Silikon Vadisi dizisi',
    'Cuma: Sam Altman kovuldu. Pazartesi: Microsoft\'a geçiyor. Çarşamba: Geri döndü. Senaryoyu insan yazmış olsa "abartılı" derlerdi. Hafta sonun gitti, elinde ne var?',
    [
      ch('24 tweetlik "Ben Demiştim" floodu yaz', fx(0, -10, 0, 0, 15), 'Hiçbir şey dememiştin. 17. tweette bunu fark eden biri çıktı. 18. tweette onu engelledin.', { addFlags: ['told_you_so'], ...post('X', '@sen', 'Ben demiştim. (1/24)', '19 B') }),
      ch('Yerel açık modele geç, ekran kartı ara', fx(-800, 0, 0, 20, 0), 'Tek şirkete güvenmek yok. Odanda LLaMA çalışıyor. Oda 31 derece. Kombi kapalı.', { addFlags: ['local_llm_nerd'], special: 'GAIN_GPU', subtext: '1 ekran kartı alırsın' }),
      ch('Telefonu kapat, çarşamba aç', fx(0, 10, 0, 0, -3), 'Çarşamba açtın. Her şey cuma sabahki gibiydi. Kaybettiğin tek şey başkalarının anksiyetesi oldu.'),
    ], { must: true }),
  ev('q4_devday', 2023, 4, 'Girişim', 'Girişimin dün gece özellik oldu',
    '"PDF ile sohbet" yapan arkadaşının şirketi, OpenAI etkinliğinin 34. dakikasında gereksiz hale geldi. Arkadaşın arıyor. Uzun süredir sadece nefes alıyor.',
    [
      ch('Teselli et, çorbaya götür', fx(-15, 5, 8, 0, 0), 'İşkembecide saat 04:00\'te yeni fikir buldu: "DOCX ile sohbet." Sarıldın.'),
      ch('Kendi GPT\'ni yapıp mağazaya koy', fx(70, -4, 0, 9, 8), '"Rüya Tabircisi Dayı GPT" 40 bin kez açıldı. Gelir paylaşımı geldiğinde 70 dolardı. Dayı da payını istiyor.'),
      ch('Müşterilerini devral', fx(300, 0, -14, 0, 4), 'Üç müşteri geldi. Arkadaşın sosyal medyada "yılanlar" hakkında bir paylaşım yaptı. Yılan fotoğrafı yapay zekâydı.'),
    ]),
  ev('q4_yearend_layoff', 2023, 4, 'Plaza', '"AI ile verimlilik" toplantısı',
    'İK "geleceğin organizasyonu" diye bir toplantı açtı. Gündem: 12 kişilik ekibin işini 7 kişi yapabilir mi? Pasta var. Pasta varsa durum ciddidir.',
    [
      ch('Verimlilik tablosunu sen hazırla', fx(200, -12, -8, 6, 0), 'Tabloda beş isim kırmızı. Seninki yeşil. Pasta boğazından geçmedi ama prim geçti.', { radar: -15, addFlags: ['spreadsheet_guilt'] }),
      ch('Ekibi savun', fx(0, -5, 14, 0, 0), 'Toplantıdan sonra beş kişi masana ayrı ayrı gelip hiçbir şey demeden omzuna dokundu. İK da not aldı.', { radar: 10, addFlags: ['team_defender'] }),
      ch('Pastayı ye, konuşma', fx(0, 3, 0, 0, 0), 'Çikolatalıydı. Bazen hayatta kalmak budur.', { radar: 4 }),
    ], office),
  ev('q4_gpu_hoard', 2023, 4, 'Karaborsa', 'Kutusunda 4090',
    'Çin\'e satış kısıtlaması yüzünden 4090\'lar uçtu. Bir forumda "acil ihtiyaçtan" satılan kart var. Satıcının profil fotoğrafı bir kart. Buluşma yeri otogar.',
    [
      ch('Otogara git', fx(-1100, -8, 0, 0, 0), 'Kutuda gerçekten kart vardı. Satıcı ağlayarak ayrıldı. Kartın adını koymuş, söylemedi ama hissettin.', { special: 'GAIN_GPU', subtext: 'Piyasanın çok altında 1 kart' }),
      ch('Uzaktan izle, forumda anlat', fx(0, 3, 0, 2, 8), 'Alan kişinin kutusundan iki kilo tuz çıktı. Hikâyeyi yazdın, haftanın konusu seçildi.'),
    ], { classes: N }),
  ev('q4_finals', 2023, 4, 'Kampüs', 'Final sınavları yine kâğıtta',
    'Bölüm çareyi buldu: Bütün sınavlar el yazısıyla. En son 2019\'da kalem tutmuştun. Elin bir "e" yazdı, kimse tanıyamadı.',
    [
      ch('El yazısı kampına gir', fx(0, -6, 12, -3, 0), 'Üç günde nasır çıktı. Sınavda dört sayfa yazdın. Bir insan gibi kokuyordu.'),
      ch('AI ile nokta atışı soru tahmini', fx(0, -2, -2, 9, 0), '10 sorudan 7\'si tuttu. Diğer üçünde "bir dil modeli olarak" yazmamak için kendini zor tuttun.'),
      ch('Doktor raporu al', fx(-40, 5, -8, 0, 0), 'Raporu verdiğin sekreter kâğıdı ışığa tuttu: "Bu doktorun adı neden \'Dr. [İsim Giriniz]\'?"'),
    ], { classes: S }),
];
