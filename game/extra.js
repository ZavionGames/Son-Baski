const acts=[
["Karbon kâğıdı","Bir vapur listesinin üçüncü nüshası arşivde yok. Karayel'in kıyısında, bunun ne anlama geldiğini bilen insanlar hâlâ yaşıyor."],
["Kıyı defteri","Haneyle ev, evle kapı numarası birbirini tutmuyor. Kâğıt üzerindeki çizgilerin sokağa nasıl düştüğünü araştır."],
["Daralan sütun","Dizgiye giren her isim bir başkasının kapısına dayanıyor. Haberin izini sürerken kaynağının yükünü de tart."],
["Öteki kayıt","Kasabanın tuttuğu defterle kasaba hakkında tutulan defter ilk kez aynı masada."],
["Açık oturum","Karayel'de söz sırası kimde? Tutanaklar kapanmadan tanıkları dinle ve itirazların izini sür."],
["Son forma","Kararlar açıklanırken gazetenin otuz günlük arşivi de bir tanığa dönüşüyor. Son baskıyı sen imzalayacaksın."]
];
const letters=[
"Abim, çekmecende duran kırık ‘e’ harfini attı sanıyorsun. Cebimde götürdüm. Yeni dükkânda eksik çıkarsa diye değil. İnsan evden ne alacağını o sabah anlayamıyor. — Nevin",
"Burada ilk maaşımı zarfla verdiler. Zarfın üstünde adımın son harfi yoktu. Eve giderken bütün yol o harfi düşündüm. Sen başkasının adını basarken benimkini de hatırla.",
"Annemin evinde kapının arkasında bir çizgi vardı, boylarımızı ölçerdik. Nakliyeci kapıyı yerinden söktüğünde çizgiler de onunla gitti. Sandıkta kapı diye bir satır açtın mı?",
"Şehirde pazara gittim. Balıkçının ‘Karayel kefali’ diye sattığı balığın gözleri çoktan çökmüştü. Nereden geldiğini sordum. ‘Abla, isminin nereden geldiğini mi soruyorsun, kendisinin mi?’ dedi.",
"Seninle küçükken yaptığımız gazeteyi buldum. Haberimiz sadece şuydu: ‘Bugün dükkâna kedi girdi.’ Altında altı tanığın imzası. Galiba o zamanlar mesleği daha ciddiye alıyorduk.",
"Matbaanın kurşun harflerini yanlışlıkla aynadan okuyan çırak vardı ya. Burada tramvayda karşıma çıktı. Beni camdaki yansımamdan tanıdı. Bazı şeyler insanın en iyi bildiği yönden geliyor.",
"Geçen sayını aynı fabrikada çalıştığım Fatma’ya okudum. Hiç Karayel'e gitmemiş. Sokağın kokusunu sordu. Demek ki haberin içine bir sokak sığmış da kokusu dışarıda kalmış.",
"Yokuştaki ayakkabıcının bir çift çocuk çizmesini camdan kaldırmasına sebep bendim. Param yetmemişti. Ertesi gün dükkânın önünde adıma sarılı bir paket buldum. İsmini gazeteye verirsen utanır.",
"Bana evimizin bir fotoğrafını yolla dedim, sen cepheden çekmişsin. Ben mutfak penceresinden bakınca görülen yeri istiyordum. Evi hangi taraftan hatırladığımı sana söylememişim.",
"Gazeteyi ütüleyip saklayan bir komşum var. Her kırışığı tek tek düzeltiyor. Geçen gün ‘Sakladığın haber mi?’ dedim. ‘Babamın okuyup bıraktığı yer’ dedi.",
"Bankada beklerken herkes numaraya bakıyordu. Sırası gelen kadın ayağa kalkmadı. ‘Ben rakam bilmiyorum’ dedi. Memur o günden beri kapıya çıkıp adıyla çağırıyormuş. Bir satırın nasıl değiştiğine bak.",
"Bizim sokaktaki dut kesildi mi? Mektuba bir dut yaprağı koymuştum, zarfın dibi mor olmuş. Postacı ‘Bir yeriniz mi kanadı?’ diye sordu. Ne tuhaf, bir insanın meyve lekesini açıklaması.",
"İş çıkışı kitap ciltlemeyi öğreniyorum. En güzel sayfayı öne koyduğumda usta söktürdü. Önce hangi sayfanın hangisini tuttuğunu bulacakmışım. Haberlerin de bir sırtı var mı?",
"Apartmanın kapıcısı gazeteni görünce vapur saatine baktı. On iki senedir burada, hâlâ kalkıp bir vapura yetişecekmiş gibi cebinden saatini çıkarıyor. Onun Karayel’i hangi sayfanda?",
"Bu sabah mektup yazmak istemedim. Akşam olunca fikrim değişti. Gazeteye de bazen bir gece daha tanıyabiliyor musun, yoksa makine günün fikrini gece yarısına çiviliyor mu?",
"Kızım okulda ailesini çizmiş. Bizi bir çatı altına sığdıramayınca resmin üstüne iki ayrı çatı kondurmuş. Öğretmeni ‘İki eviniz mi var?’ diye sormuş. O da ‘Birinde dayım var’ demiş.",
"Radyoda memleketten hava durumu vardı. ‘Parçalı bulutlu’ dediler. Babam olsa ‘İskele açık, tepe kapalı’ derdi. Bazen bir kelime bütün tepeyi örter.",
"Bugün kırık ‘e’ harfi elimden düştü. Masanın altına girip ararken yıllar evvel düşürdüğüm başka bir şey buldum: valizin anahtarı. Anahtarın sakladığı valizi çoktan verdim.",
"Üzerinde annemin yazısı bulunan bir tarif geldi. Un miktarı yerine ‘aldığı kadar’ yazmış. Gazetecinin başına gelse kızarsın. Ama hamuru yoğurunca ne demek istediğini elim biliyor.",
"İskeleye döndüğümde ilk çayı nerede içeceğime karar verdim. En güzel manzarası olan yerde değil. Bana çayı getirenin adını bildiğim yerde.",
"Komşunun küçük oğlu iki gündür bizim mektup penceresini kolluyor. ‘Dayın bir kasabayı gerçekten zarfın içine koyabiliyor mu?’ diye sordu. Postacıyı görünce ilk o koşuyor.",
"Bir kağıt fabrikasında çalışan kadınla tanıştım. Kâğıdın sesinden kalınlığını anlıyor. Senin gazeteyi kapalı gözle eline verdim. ‘Bu acele katlanmış’ dedi. O gün neye yetişiyordun?",
"Dün rüyamda vapur iskelesinde bilet topluyordum. Herkesin elinde başka bir şey vardı: bir düğme, bir çay kaşığı, bir anahtar. Hepsini kabul ettim. Uyandığımda hâlâ vardiya bendeydi.",
"Bazen seni yanlış buluyorum. Bunu mektuplarda söylemeyince yazdığım her şey eksik kalıyor. Uzakta olanı sadece sevmenin yettiğini sanmışım. Bu sabah gazetene kurşunkalemle iki itiraz düştüm.",
"Çocuk ‘Tutanağı niye herkes imzalamıyor?’ dedi. Ona açıklamaya çalışırken ben de bilmediğimi anladım. Bir dahaki sayında imza atamayanın nasıl itiraz ettiğini de anlat.",
"İstasyona bilet sormaya gittim. Gişedeki adam dönüş tarihimi istedi. Gitmenin tarihini seçmek kolaymış. Dönüş kutucuğunu boş bırakınca ilk defa gerçekten geleceğime inandım.",
"Yol için küçük bir defter aldım. İlk sayfasına ‘Döndüğümde değişmiş bulduklarım’ yazdım. İkinci sayfaya da ‘Değişmiş gelen ben’ yazmam gerektiğini sonra fark ettim.",
"Valizi açtım. Bu kez içine eski evden bir şey koymak zorunda değilim. Sana bir kilo mandalina getiriyorum. Kâğıda sararken manşeti okudum. Aynı sayının bende ikinci bir işi oldu.",
"Yoldayım. Son virajda denizi ilk kimin göreceğine dair otobüstekiler iddiaya girdi. Ben gözlerimi kapadım. Önce kokusundan tanımak istedim.",
"Abim, bu son satırı sana postalamıyorum. Masana kendim bıraktım. Kırık ‘e’ harfini de dizgi kasasına geri koydum. Bir izi var diye işe yaramaz sanma. Biz onu nerede görsek tanırız. — Nevin"
];
const meetings=[
["Kime söz hakkı?","Emektar dağıtıcı Zehra, iskelede satılan gazeteyi yokuşun sonundaki kiracıların okuyamadığını söylüyor. Mürettip ise arka sayfaya belgelerin tıpkıbasımını istiyor. İlk ayıracağın boş sütun kime gidecek?",["Belgelerin okunaklı dökümü","Mahalleden imzalı mektuplar","İdareye açık sorular"],["Okurlar bir rakamın aslını görmek için arşive uğramaya başladı.","Kapı altından gelen ilk mektubu Zehra kendi elleriyle getirdi.","Kalem müdürü soruları her cuma yazılı almayı kabul etti."]],
["Kâğıdın bedeli","Kâğıtçı bu ayki borcun yarısını istiyor. Matbaada iki çay birden soğuyor. Gazeteyi kimin ayakta tuttuğu bundan sonraki sayılarda hissedilecek.",["Arşiv ciltlerini abonelere sat","Mahalle aboneliğini başlat","Esnafa ücretli ek bastır"],["Eski ciltler kütüphanelere gitti. Belge isteyenler adres bırakıyor.","Çay ocağında ortak abonelik defteri açıldı.","Matbaada gece lambası yanıyor. Ücretli ekin künyesine ayrı bir yayıncı yazıldı."]],
["İsimsiz mektup","Pazar sabahı zarfsız bir kâğıt geliyor. Suçlanan kişi cevap vermek istiyor. Mektubu yazan ise sesini tanıyacaklarından korkuyor.",["Önce bağımsız kayıt iste","Kaynağa güvenli buluşma öner","İddia yayımlanmadan yanıt al"],["Dosyanın kapağına kırmızı kalemle ‘belge bekleniyor’ yazıldı.","Kaynak kendine ait bir cümleyi haberde ilk defa tanıdı.","İlk cevap saat ve tarih taşıyan kapalı zarfa girdi."]],
["İki baskı arası","Selim’in gece vardiyası uzadı. Muhtar sabah herkesten erken bir deste almak istiyor. Matbaanın anahtarı avucunda, dağıtım çizelgesi masada.",["Bir desteyi arşive ayır","İlk desteyi kıyıya bırak","Herkese aynı saatte dağıt"],["Arşivdeki kuru nüshalar yağmurdan sonraki başvurularda kullanıldı.","Zehra vapura varmadan son nüshayı da dağıttı.","Paketler aynı anda açıldı. Kimin önce okuduğu o gün haber olmadı."]],
["Tanık sandalyesi","Salonda bir kişilik daha yer var. Herkesin adı sırayla okundu ama dışarıda bekleyenler içeride söyleneni duyamıyor.",["Tutanak kâtibini içeri al","Dönüşümlü bir mahalle koltuğu aç","Soruları dışarıdan yazılı topla"],["Kâtibin karbon kopyası akşam duvara asıldı.","Sandalyenin ayak izleri üç ayrı sıranın önünde kaldı.","Selim yazılı sorular için boş prova kâğıtlarını gönderdi."]],
["Gazetenin yarını","Son forma bağlanmadan önce masada otuz günlük tomar duruyor. Yarın bu gazetenin kapısını hangi sözle açacağına şimdi karar vereceksin.",["Herkese açık bir belge arşivi","Her hafta mahalle toplantısı","Yerine getirilen sözler köşesi"],["Dükkânın anahtarından kütüphaneye de bir tane yaptırıldı.","İlk toplantı için tabureleri okurlar getirdi.","Eski vaatlerin yanına tarih atılacak boş bir sütun açıldı."]]
];
