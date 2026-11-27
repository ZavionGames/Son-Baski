const boards = [
  {
    title: "Mürettiphanenin dört zarfı",
    scene: "Gazetenin arka kapısından sabah dört prova zarfı geçmiş. Pencere aralıktı. İç sayfadaki adres yanlışının düzeltmesini hangi mürettibe yetiştirebileceğini anlamak için zarfları taşıyanları bulmalısın. Her taşıyıcı ayrı bir zarf getirdi. Nöbet fişindeki saatler sağlam, emanet sütununu demlik devrilince mürekkep götürmüş. Vahit masanın kenarına cetvelle dört çizgi çekiyor. «Çay lekesine isim yakıştırmayız. Hatırlayanlara sor.»",
    who: ["Münevver", "Tahir", "Tülay", "Şevket"],
    objects: ["Adres düzeltmesi", "Vapur ilanı", "Maç sonucu", "Pazar cetveli"],
    times: ["06.10", "06.25", "06.40", "06.55"],
    clues: [
      "Şevket’in teslimiyle maç sonucunun teslimi art arda yapıldı. Kapıcı hangisinin önce olduğunu anımsamıyor.",
      "Şevket, adres düzeltmesini taşımadığını söylüyor. O zarfın kenarındaki mavi mühür eline bulaşırdı.",
      "Vapur ilanını getiren Münevver’di. İlanın aslı hâlâ onun vazife defterine iğneli.",
      "Tahir zarfını teslim etti. Bir sonraki imza Şevket’indi.",
      "İlk teslimde spor sayfası hâlâ açıktı. Maç sonucu ilk zarfla gelmedi.",
      "Maç sonucunun teslimiyle Münevver’in daha sonraki gelişi arasına tam bir başka teslim girdi."
    ],
    solution: [[1,3],[2,1],[0,0],[3,2]],
    reveal: "Düzeltmeyi Tülay saat 06.10’da getirmiş. Koşup onu yakalıyorsun. «Ben o kapıda büyüdüm,» diyor. «Orası on dört A. On dört ayrı ev.» Forma henüz bağlanmamış. Vahit kurşun satırı sökerken çayın nasıl devrildiğini de anlatıyor. Pencerenin önüne bir serçe inmiş. Dosyada serçeye yer yok, ama sabah baskısında bir evin kendine ait kapısı var."
  },
  {
    title: "Santral makarasındaki sesler",
    scene: "Öğle arasında santralci, arızalanan kordonları yenilerken dört görüşmenin numara pullarını tek gözde biriktirmiş. Ücret çizelgesinde dört arayanın adı ve dört bağlantı saati var. Gazete, dört hattı da aynı kişinin aradığı yolunda bir ihbar aldı. Santral memuresi kimsenin konuştuğu cümleleri size vermeyecek. Herkesin bir kez aradığı, her hattın bir kez bağlandığı bu çeyrekte kimin nereyi aradığını birlikte çıkarabilirsiniz.",
    who: ["Vecdi", "Aliye", "Ragıp", "İlhan"],
    objects: ["Eczane hattı", "İskele hattı", "Fırın hattı", "Garaj hattı"],
    times: ["12.02","12.06","12.10","12.14"],
    clues: [
      "Ragıp telefonu, fırın hattına bağlantı verilmeden önce kapattı.",
      "Vecdi’nin imzası, İlhan’ın imzasından önce atıldı.",
      "Garaj bağlantısından hemen sonraki görüşmeyi İlhan yaptı.",
      "Vecdi’nin görüşmesi ile fırın hattına yapılan görüşme çizelgede birbirine komşu iki satırda.",
      "Aliye, 12.14’teki son görüşmeye ait ücreti kendi kesesinden ödedi.",
      "İskele hattı için kesilmiş makbuz Aliye’ye ait değil."
    ],
    solution: [[3,1],[0,3],[1,0],[2,2]],
    reveal: "İskeleye Ragıp ulaşmış. «Benimkini de mi yazacaksınız?» diye soruyor Aliye, eczane makbuzunu avcuna sıkıştırırken. Hayır. Çizelgeden çıkarılabilecek haber, dört ayrı abonenin varlığı. Eczaneden hangi ilacın beklendiğini sormuyorsun. Gazeteye dönerken Ragıp’ı bulup neden iskeleyi aradığını kendi ağzından dinlemeye karar veriyorsun."
  },
  {
    title: "Büyütme odasının kırmızı ışığı",
    scene: "Fotoğrafçı dükkânındaki laborant avuç kadar dört kareyi ayrı ayrı basmış. Her müşteriye bir tek baskı verdiğini biliyor. Panoda görüntüler duruyor, arkalardaki teslim notları yerinden çıkmış. Fırtınanın ardından büro kapısının açık olduğunu gösterdiği söylenen kareyi doğrulayacaksan, önce işi kimin ısmarladığını bulman gerek. Duvardaki dört saat film çekimini değil, müşterinin banyodan çıkan kâğıdı ne zaman aldığını gösteriyor.",
    who: ["Nermin", "Cemil", "Dursun", "Ayten"],
    objects: ["Bekleme salonu", "Büro kapısı", "Ambar duvarı", "İskele merdiveni"],
    times: ["14.00","14.20","14.40","15.00"],
    clues: [
      "Ambar duvarı ile iskele merdiveni baskıları arka arkaya teslim edildi.",
      "Cemil ambar duvarı baskısını almadı.",
      "Ayten, Nermin’den önce uğradı. Laborant henüz Nermin’in parasını almamıştı.",
      "Dursun gittiğinde büro kapısı görüntüsü hâlâ maşayla ipe asılıydı. O baskı daha sonra teslim edildi.",
      "Dursun’un teslim saati ve büro kapısı baskısının teslim saati çizelgede bitişik.",
      "Bekleme salonu görüntüsünün hemen ardından büro kapısı görüntüsü teslim edildi.",
      "Cemil saat 14.00’teki ilk baskının müşterisiydi."
    ],
    solution: [[1,3],[3,0],[0,2],[2,1]],
    reveal: "Büro kapısını Nermin almış. Baskıyı kâğıt kenarının tamamıyla görmek istiyorsun. Kesilmemiş nüshanın sağ yanında çocuk boyunda bir süpürge, kapının iç tarafında bir tahta takoz var. Nermin dükkânı taşkından iki yaz sonra boyayan ustanın kızıymış. Fotoğrafın teslim saati kesin. Çekim gününü ise o dört saatten hiçbirine bağlayamazsın."
  },
  {
    title: "Dilekçe masasındaki karbon",
    scene: "Dilekçe yazıcısı öğleden önceki dört başvuru sırasında hep aynı karbonu kullanmış. Üst üste binen izlerden tek tek isim çıkarmak boşuna. Başvuran dört kişinin her biri birbirinden farklı tek bir ek teslim etti. Odadan çıktıklarında kapıda bekleyen çırak saatleri ayrı kâğıda kaydetmiş. Bir başvuru sahibinin özel mektubu kamuya açık ekler arasına karışmış. Asıl sahibine kapalı zarf içinde ulaştırmak için teslim sırasını onar.",
    who: ["Pakize", "Hakkı", "Necla", "Osman"],
    objects: ["Kira makbuzu", "Aile mektubu", "Kuyu krokisi", "Kantar fişi"],
    times: ["09.00","09.30","10.00","10.30"],
    clues: [
      "Pakize’nin başvurusu ile kantar fişli başvuru arasında başka bir işlem yapılmadı. Bunlar iki ayrı başvuruydu.",
      "Pakize’nin başvurusu ve kira makbuzlu başvuru da art arda geldi.",
      "Hakkı’nın giriş saati 10.30 değildi.",
      "Osman başvurdu, araya tam bir başka başvuru girdi, sonra Hakkı geldi.",
      "Kuyu krokisini teslim eden kişinin hemen ardından Hakkı’nın başvurusu alındı.",
      "Pakize ödeme pulunu iade aldığında kantar fişli başvuru henüz masaya gelmemişti."
    ],
    solution: [[2,1],[3,2],[1,3],[0,0]],
    reveal: "Necla’ya ulaşmak için kâğıtçının yanındaki dar merdiveni çıkıyorsun. Zarfı eline aldığında içine bakmıyor bile. «Ablamın yazısı arkadan belli olur,» diyor. Mektubun okunmadığını haber vermene gerek kalmadı. Ertesi gün büro kapısında basit bir değişiklik görüyorsun. Mühür bekleyen dilekçelerle şahsi emanetler için iki ayrı sepet konmuş."
  },
  {
    title: "Salonun dışındaki sandalyeler",
    scene: "İtiraz kurulu toplantıya gelenleri her on dakikada bir içeri almış. Dört tanık da ayrı bir meseleyi anlattı. Muhabirinin kâğıtları gaz sobasının önünde kururken sıraları karışmış. Kurul sekreteri yalnızca söz verilen saatleri doğrulayabiliyor. Kasabada birinin hem taşınan eşyalar hem geçici barınma hakkında ifade verdiği söyleniyor. Kimin hangi sıfatla konuştuğunu saptamadan bu söylentiyi baskıya taşımayacaksın.",
    who: ["Refika", "Sezai", "Leman", "Kadir"],
    objects: ["Emanet sandığı", "Geçici barınma", "Gece seferi", "Sıcak yemek"],
    times: ["15.10","15.20","15.30","15.40"],
    clues: [
      "Refika, geçici barınma meselesi için çağrılmıştı. Avluda bekleyen kadınlar ona yatak sayısını yeniden hatırlattı.",
      "Emanet sandığı ile sıcak yemek konuları peş peşe ele alındı. Sekreter hangisinin önce olduğunu kaydetmemiş.",
      "Leman emanet sandığı hakkında konuşmadı.",
      "Sezai’nin ifadesinden sonra bir başka tanık daha konuştu. Ardından emanet sandığı konusu açıldı.",
      "Gece seferi, geçici barınmadan önce ele alındı.",
      "Geçici barınma ile gece seferi ifadeleri ardışık iki oturumdaydı."
    ],
    solution: [[1,1],[2,0],[3,3],[0,2]],
    reveal: "Emanet sandığı için Kadir söz almış, barınma için Refika. Sandığın üzerinde ikisinin de soyadının görünmesi seni yanıltacaktı. Kadir, Refika’nın ailesine geçici bir oda vermiş. Eşyalarını daha sonra teslim alabilsinler diye sandığı beraberce imzalamışlar. Kurul iki ayrı beyan dinlemiş. Gazetenin dizgisinde nihayet iki ayrı imza için yer açılıyor."
  },
  {
    title: "Gece postasının dört nüshası",
    scene: "Son araştırma sayfasının düzeltilmiş dört nüshasını basın odasından dört ayrı kişi almış. Biri gazete arşivine, biri muhtarın panosuna, biri vapurun okuma sepetine, biri okulun dolabına ayrıldı. Bir nüshada kaynak adı kurşunkalemle açıkta kalmış. Arşiv zarfından çıkan boş kopyada isim yok. Pano için ayrılan nüshanın kime verildiğini zamanında bul ki asılmadan önce adın üstünü örtebilesin.",
    who: ["Saadet", "Ünal", "Afife", "Yaşar"],
    objects: ["Muhtar panosu", "Okul dolabı", "Vapur sepeti", "Gazete arşivi"],
    times: ["21.05","21.15","21.25","21.35"],
    clues: [
      "Okul dolabına ayrılan nüsha ile vapur sepetine ayrılan nüsha bitişik iki sırada verildi.",
      "Saadet’e teslim edilen nüsha muhtar panosu için değildi.",
      "Yaşar, Ünal’dan önce çıktı.",
      "Ünal çıktıktan hemen sonra verilen nüsha muhtar panosu içindi.",
      "Yaşar nüshasını aldığında vapur sepetinin nüshası masada bekliyordu. Onunki daha sonra alındı.",
      "21.35 satırında Saadet’in teslim imzası var."
    ],
    solution: [[3,3],[2,1],[0,2],[1,0]],
    reveal: "Afife’yi kahvenin arkasındaki panoda, cebinde bir avuç raptiyeyle buluyorsun. Kâğıt hâlâ katlı. Matbaadan temiz bir baskı getirene kadar ikiniz panonun önünde oturuyorsunuz. «Sizin iş hep son dakikada mı?» diye soruyor. Bu sefer cevabını biliyorsun. «Bugün bir dakika erken geldik.» Yeni nüsha geldiğinde son raptiyeyi Afife çakıyor."
  }
];
