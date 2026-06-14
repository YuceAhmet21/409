/* iklim.js
   İklim bilgi kartları + iklim soru üretim/veri kısmı.
   Harita, zoom, şehir seçimi ve kaydırmalı kart motoru script.js içinde kalır.
*/

const cityInfoCards = {
  "İstanbul": {
    title: "İstanbul",
    subtitle: "Marmara Geçiş İklimi",
    region: "İstanbul Marmara Bölgesi’nde yer alır.",
    features: [
      "Marmara Geçiş İklimi kuşağındadır.",
      "Yazlar genellikle sıcak, kışlar serin ve yağışlı geçer.",
      "Karadeniz ve Akdeniz iklimleri arasında geçiş özellikleri gösterir.",
      "Yıllık sıcaklık farkı iç bölgelere göre daha düşüktür.",
      "Yağış yıl içine dağılmıştır."
    ]
  },
  "Kocaeli": {
    title:"Kocaeli", subtitle:"Marmara Geçiş İklimi",
    features:["Karadeniz etkisi belirgindir.","Her mevsim yağış alır.","Nem oranı yüksektir.","Orman alanları geniştir.","Sanayiye rağmen yağışlı yapı korunur."]
  },
  "Sakarya": {
    title:"Sakarya", subtitle:"Marmara Geçiş İklimi",
    features:["Karadeniz etkisi güçlüdür.","Yıl boyu yağış görülür.","Yazlar sıcak ve nemlidir.","Kışlar serin geçer.","Doğal bitki örtüsü ormandır."]
  },
  "Yalova": {
    title:"Yalova", subtitle:"Marmara Geçiş İklimi",
    features:["Deniz etkisi kuvvetlidir.","Kışlar ılımandır.","Yazlar sıcak ve nemlidir.","Yağış dört mevsime yayılır.","Meyvecilik gelişmiştir."]
  },
  "Bursa": {
    title:"Bursa", subtitle:"Marmara Geçiş İklimi",
    features:["Kuzeyde Marmara etkisi görülür.","Uludağ iklimi etkiler.","Yağış yıl içine dağılmıştır.","Kışın kar görülebilir.","Geçiş ikliminin tipik örneğidir."]
  },
  "Tekirdağ": {
    title:"Tekirdağ", subtitle:"Marmara Geçiş İklimi",
    features:["Deniz etkisi belirgindir.","Yazlar sıcak geçer.","Kışlar ılımandır.","Bağcılık gelişmiştir.","İç kesimlerde karasallık artar."]
  },
  "Edirne": {
    title:"Edirne", subtitle:"Marmara Geçiş İklimi",
    features:["Karasal etki daha belirgindir.","Yıllık sıcaklık farkı yüksektir.","Yazlar sıcaktır.","Kışlar daha soğuktur.","Trakya'nın iç kesim özelliklerini taşır."]
  },
  "Kırklareli": {
    title:"Kırklareli", subtitle:"Marmara Geçiş İklimi",
    features:["Karadeniz ve Balkan etkileri görülür.","Yağış yıl içine yayılmıştır.","Orman alanları geniştir.","Kışlar serindir.","İğneada çevresi nemlidir."]
  },
  "Çanakkale": {
    title:"Çanakkale", subtitle:"Marmara Geçiş İklimi",
    features:["Marmara ve Akdeniz arasında geçiştir.","Rüzgar etkisi yüksektir.","Kışlar ılımandır.","Yazlar sıcak geçer.","Boğaz çevresinde deniz etkisi görülür."]
  },
  "Balıkesir": {
    title:"Balıkesir", subtitle:"Marmara Geçiş İklimi",
    features:["Kuzeyde Marmara etkisi görülür.","Güneyde Akdeniz etkisi hissedilir.","İç kesimlerde karasallık artar.","Tarıma elverişlidir.","Önemli geçiş alanlarından biridir."]
  },

  "Düzce": {
    title:"Düzce", subtitle:"Karadeniz İklimi",
    features:["Batı Karadeniz etkisi belirgindir.","Her mevsim yağış alır.","Yazlar serin ve nemli geçer.","Kışlar ılık ve yağışlıdır.","Orman bitki örtüsü yaygındır."]
  },
  "Zonguldak": {
    title:"Zonguldak", subtitle:"Karadeniz İklimi",
    features:["Karadeniz kıyı iklimi belirgindir.","Yağış yıl içine düzenli dağılır.","Nem oranı yüksektir.","Yazlar çok sıcak geçmez.","Gür orman örtüsü görülür."]
  },
  "Bartın": {
    title:"Bartın", subtitle:"Karadeniz İklimi",
    features:["Her mevsim yağışlı Karadeniz iklimi görülür.","Yazlar serin ve nemlidir.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü ormandır.","Akarsu ve vadi çevrelerinde nemlilik fazladır."]
  },
  "Kastamonu": {
    title:"Kastamonu", subtitle:"Karadeniz İklimi",
    features:["Kıyı kesimlerinde Karadeniz iklimi görülür.","İç kesimlerde karasal etki artar.","Kıyıda yağış yıl içine yayılır.","Dağların uzanışı kıyı ile iç kesim farkını artırır.","Orman alanları geniştir."]
  },
  "Sinop": {
    title:"Sinop", subtitle:"Karadeniz İklimi",
    features:["Karadeniz kıyı iklimi görülür.","Yıllık sıcaklık farkı düşüktür.","Yağış yıl içine dağılır.","Yazlar serin, kışlar ılımandır.","Denizellik etkisi belirgindir."]
  },
  "Samsun": {
    title:"Samsun", subtitle:"Karadeniz İklimi",
    features:["Orta Karadeniz kıyı iklimi görülür.","Yağış yıl içine yayılır.","Yazlar nemli ve ılıktır.","Kışlar kıyıda ılıman geçer.","İç kesimlere gidildikçe karasallık artar."]
  },
  "Ordu": {
    title:"Ordu", subtitle:"Karadeniz İklimi",
    features:["Nemli Karadeniz iklimi belirgindir.","Her mevsim yağış görülür.","Yaz kuraklığı belirgin değildir.","Fındık tarımı için elverişlidir.","Doğal bitki örtüsü gür ormandır."]
  },
  "Giresun": {
    title:"Giresun", subtitle:"Karadeniz İklimi",
    features:["Doğu Karadeniz'e yakın nemli iklim özellikleri taşır.","Yağış yıl boyunca fazladır.","Yazlar serin ve nemlidir.","Kışlar ılıman ve yağışlıdır.","Fındık tarımı yaygındır."]
  },
  "Trabzon": {
    title:"Trabzon", subtitle:"Doğu Karadeniz İklimi",
    features:["Doğu Karadeniz iklimi belirgindir.","Her mevsim bol yağış alır.","Yıllık sıcaklık farkı düşüktür.","Yazlar serin, kışlar ılımandır.","Çay ve fındık tarımı için elverişlidir."]
  },
  "Rize": {
    title:"Rize", subtitle:"Doğu Karadeniz İklimi",
    features:["Türkiye'nin en yağışlı iklim alanlarından biridir.","Her mevsim bol yağış görülür.","Yaz kuraklığı yoktur.","Nem oranı çok yüksektir.","Çay tarımının en belirgin görüldüğü ildir."]
  },
  "Artvin": {
    title:"Artvin", subtitle:"Karadeniz İklimi",
    features:["Kıyı kesimlerinde Karadeniz iklimi görülür.","İç ve yüksek kesimlerde karasal etki artar.","Yağış miktarı kıyıda fazladır.","Dağlık yapı iklim çeşitliliğini artırır.","Orman ve dağ çayırları yaygındır."]
  },

  "Ankara": {
    title:"Ankara", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak, kışlar soğuk geçer.","Yıllık sıcaklık farkı belirgindir.","Yağış en fazla ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı ve küçükbaş hayvancılık yaygındır."]
  },
  "Konya": {
    title:"Konya", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar soğuk ve kar yağışlı geçebilir.","Yağış azdır ve daha çok ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Buğday, arpa ve şeker pancarı tarımı önemlidir."]
  },
  "Kayseri": {
    title:"Kayseri", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Yıllık sıcaklık farkı fazladır.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı ve hayvancılık yaygındır."]
  },
  "Sivas": {
    title:"Sivas", subtitle:"Karasal İklim",
    features:["Yükselti nedeniyle kışlar uzun ve serttir.","Yazlar kısa, sıcak ve kuraktır.","Yıllık sıcaklık farkı fazladır.","Bozkır bitki örtüsü yaygındır.","Büyükbaş ve küçükbaş hayvancılık önemlidir."]
  },
  "Yozgat": {
    title:"Yozgat", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Yağışlar çoğunlukla ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı yaygındır."]
  },
  "Kırşehir": {
    title:"Kırşehir", subtitle:"İç Anadolu Karasal İklimi",
    features:["Karasal iklim belirgindir.","Yaz kuraklığı görülür.","Kışlar soğuk geçer.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı ve küçükbaş hayvancılık yaygındır."]
  },
  "Nevşehir": {
    title:"Nevşehir", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlı olabilir.","Yağış miktarı azdır.","Doğal bitki örtüsü bozkırdır.","Bağcılık ve tahıl tarımı önemlidir."]
  },
  "Aksaray": {
    title:"Aksaray", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Yağış az ve düzensizdir.","Bozkır bitki örtüsü yaygındır.","Tahıl tarımı öne çıkar."]
  },
  "Niğde": {
    title:"Niğde", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Yıllık sıcaklık farkı fazladır.","Doğal bitki örtüsü bozkırdır.","Patates ve tahıl tarımı önemlidir."]
  },
  "Karaman": {
    title:"Karaman", subtitle:"İç Anadolu Karasal İklimi",
    features:["Karasal iklim özellikleri görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Doğal bitki örtüsü bozkırdır.","Tahıl ve elma üretimi önemlidir."]
  },
  "Kırıkkale": {
    title:"Kırıkkale", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuktur.","Yağış en fazla ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı yaygındır."]
  },
  "Çankırı": {
    title:"Çankırı", subtitle:"Karasal İklim",
    features:["İç kesimlerde karasal iklim belirgindir.","Yazlar sıcak ve kuraktır.","Kışlar soğuk ve kar yağışlıdır.","Bozkır bitki örtüsü görülür.","Tahıl tarımı ve hayvancılık yaygındır."]
  },
  "Eskişehir": {
    title:"Eskişehir", subtitle:"İç Anadolu Karasal İklimi",
    features:["Karasal iklim özellikleri görülür.","Yazlar sıcak ve kurak, kışlar soğuktur.","Yağışlar daha çok ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl ve şeker pancarı tarımı önemlidir."]
  },
  "Afyonkarahisar": {
    title:"Afyonkarahisar", subtitle:"Karasal İklim",
    features:["İç Batı Anadolu'da karasal etki belirgindir.","Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Bozkır bitki örtüsü yaygındır.","Haşhaş, patates ve tahıl tarımı önemlidir."]
  },
  "Uşak": {
    title:"Uşak", subtitle:"Karasal İklim",
    features:["İç kesimlerde karasal özellikler görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Yağışlar kıyılara göre azdır.","Tahıl tarımı ve küçükbaş hayvancılık yaygındır."]
  },
  "Erzurum": {
    title:"Erzurum", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Kışlar çok uzun, soğuk ve kar yağışlıdır.","Yazlar kısa ve serindir.","Yıllık sıcaklık farkı çok fazladır.","Doğal bitki örtüsü çayırdır.","Büyükbaş hayvancılık gelişmiştir."]
  },
  "Kars": {
    title:"Kars", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Sert karasal iklim belirgindir.","Kışlar uzun ve çok soğuktur.","Yazlar kısa ve serin geçer.","Doğal bitki örtüsü yaz yağışlarına bağlı çayırlardır.","Büyükbaş hayvancılık yaygındır."]
  },
  "Ardahan": {
    title:"Ardahan", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Türkiye'nin en soğuk iklim alanlarındandır.","Kışlar uzun ve serttir.","Yazlar kısa ve serindir.","Çayır bitki örtüsü yaygındır.","Büyükbaş hayvancılık önemlidir."]
  },
  "Ağrı": {
    title:"Ağrı", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Sert karasal iklim görülür.","Kışlar çok soğuk ve kar yağışlıdır.","Yazlar kısa ve kuraktır.","Yıllık sıcaklık farkı fazladır.","Hayvancılık önemli geçim kaynağıdır."]
  },
  "Iğdır": {
    title:"Iğdır", subtitle:"Karasal İklim",
    features:["Doğu Anadolu'da mikroklima özelliği gösterir.","Çevresine göre kışlar daha ılımandır.","Yazlar sıcak ve kuraktır.","Yağış miktarı azdır.","Pamuk ve meyvecilik yapılabilmesiyle ayırt edilir."]
  },
  "Erzincan": {
    title:"Erzincan", subtitle:"Karasal İklim",
    features:["Karasal iklim özellikleri görülür.","Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Yıllık sıcaklık farkı fazladır.","Tarım vadilerde yoğunlaşır."]
  },
  "Muş": {
    title:"Muş", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Kışlar uzun, soğuk ve kar yağışlıdır.","Yazlar kısa ve sıcak geçer.","Yıllık sıcaklık farkı fazladır.","Çayır ve bozkır alanları görülür.","Hayvancılık yaygındır."]
  },
  "Bingöl": {
    title:"Bingöl", subtitle:"Karasal İklim",
    features:["Yükselti nedeniyle karasal iklim belirgindir.","Kışlar soğuk ve kar yağışlıdır.","Yazlar sıcak ve kuraktır.","Doğal bitki örtüsü bozkır ve çayırdır.","Hayvancılık önemlidir."]
  },
  "Tunceli": {
    title:"Tunceli", subtitle:"Karasal İklim",
    features:["Dağlık yapı iklimi sertleştirir.","Kışlar soğuk ve kar yağışlıdır.","Yazlar sıcak ve kuraktır.","Yıllık sıcaklık farkı fazladır.","Bozkır ve dağ çayırları görülür."]
  },
  "Elazığ": {
    title:"Elazığ", subtitle:"Karasal İklim",
    features:["Karasal iklim özellikleri görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Yağışlar daha çok ilkbaharda görülür.","Üzüm ve kayısı gibi ürünler yetiştirilebilir."]
  },
  "Malatya": {
    title:"Malatya", subtitle:"Karasal İklim",
    features:["Karasal iklim görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Yağış miktarı kıyılara göre azdır.","Kayısı üretimiyle ayırt edilir."]
  },
  "Van": {
    title:"Van", subtitle:"Doğu Anadolu Karasal İklimi",
    features:["Karasal iklim görülür.","Van Gölü çevresinde denizellik etkisi sınırlı yumuşatma yapar.","Kışlar soğuk ve kar yağışlıdır.","Yazlar kısa ve kuraktır.","Hayvancılık yaygındır."]
  },
  "Bitlis": {
    title:"Bitlis", subtitle:"Doğu Anadolu Karasal İklimi",
    features:["Yükselti nedeniyle kışlar sert geçer.","Kar yağışı fazladır.","Yazlar kısa ve serindir.","Doğal bitki örtüsü bozkır ve çayırdır.","Hayvancılık önemlidir."]
  },
  "Hakkari": {
    title:"Hakkari", subtitle:"Doğu Anadolu Karasal İklimi",
    features:["Dağlık yapı iklimi sertleştirir.","Kışlar soğuk ve kar yağışlıdır.","Yazlar kısa ve kuraktır.","Yükselti etkisi belirgindir.","Hayvancılık yaygındır."]
  },
  "Diyarbakır": {
    title:"Diyarbakır", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar çok sıcak ve kuraktır.","Kışlar İç Anadolu'ya göre daha ılıktır.","Yağışlar en fazla kış ve ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Buğday, mercimek ve pamuk tarımı önemlidir."]
  },
  "Şanlıurfa": {
    title:"Şanlıurfa", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar çok sıcak ve kuraktır.","Kışlar ılık geçer.","Yağış azdır ve daha çok kışın görülür.","Bozkır bitki örtüsü yaygındır.","Pamuk ve mercimek tarımı önemlidir."]
  },
  "Mardin": {
    title:"Mardin", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar çok sıcak ve kuraktır.","Kışlar kısa ve ılımandır.","Yağışlar daha çok kış ve ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Mercimek ve buğday tarımı yaygındır."]
  },
  "Batman": {
    title:"Batman", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar çok sıcak ve kuraktır.","Kışlar ılıman geçer.","Yağışlar kış ve ilkbaharda görülür.","Bozkır bitki örtüsü yaygındır.","Pamuk ve tahıl tarımı önemlidir."]
  },
  "Siirt": {
    title:"Siirt", subtitle:"Güneydoğu Karasal İklimi",
    features:["Güneydoğu karasal iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar çevresine göre daha ılımandır.","Yağışlar kış ve ilkbaharda artar.","Fıstık ve tahıl üretimi görülür."]
  },
  "Şırnak": {
    title:"Şırnak", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar yüksek kesimlerde daha soğuk geçer.","Yağışlar daha çok kış ve ilkbaharda görülür.","Bozkır bitki örtüsü yaygındır.","Hayvancılık ve tahıl tarımı görülür."]
  },
  "Adıyaman": {
    title:"Adıyaman", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar ılık geçer.","Yağışlar daha çok kış ve ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Pamuk, buğday ve mercimek tarımı yapılır."]
  },
  "Gaziantep": {
    title:"Gaziantep", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar kısa ve serin geçer.","Yağışlar daha çok kış aylarında görülür.","Bozkır bitki örtüsü yaygındır.","Antep fıstığı, zeytin ve tahıl tarımı önemlidir."]
  },
  "Kilis": {
    title:"Kilis", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar ılıman geçer.","Yağışlar daha çok kış aylarında görülür.","Bozkır bitki örtüsü görülür.","Zeytin ve tahıl tarımı önemlidir."]
  }
,
  "Çorum": {
    title:"Çorum", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak, kışlar soğuk geçer.","Yıllık sıcaklık farkı belirgindir.","Yağışlar en fazla ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı yaygındır."]
  },
  "Amasya": {
    title:"Amasya", subtitle:"Karasal Geçiş İklimi",
    features:["Karadeniz ile İç Anadolu arasında geçiş özelliği gösterir.","Yazlar sıcak ve kurak geçer.","Kışlar kıyı Karadeniz'e göre daha soğuktur.","Yağışlar kıyıya göre daha azdır.","Elma tarımıyla ayırt edilir."]
  },
  "Tokat": {
    title:"Tokat", subtitle:"Karasal Geçiş İklimi",
    features:["Karadeniz ve karasal iklim arasında geçiş özelliği gösterir.","Yazlar sıcak, kışlar soğuk geçer.","Yağış miktarı kıyı Karadeniz'e göre daha azdır.","Doğal bitki örtüsü yer yer bozkır ve ormandır.","Tarım ürünleri çeşitliliği fazladır."]
  },
  "Kütahya": {
    title:"Kütahya", subtitle:"İç Batı Anadolu Karasal İklimi",
    features:["İç Batı Anadolu'da karasal iklim görülür.","Yazlar sıcak ve kurak, kışlar soğuk geçer.","Yıllık sıcaklık farkı kıyılara göre fazladır.","Doğal bitki örtüsü bozkır ve orman geçişidir.","Tahıl tarımı ve hayvancılık yaygındır."]
  },
  "Bilecik": {
    title:"Bilecik", subtitle:"Karasal Geçiş İklimi",
    features:["Marmara ile İç Anadolu arasında geçiş özelliği gösterir.","İç kesimlerde karasal etki artar.","Yazlar sıcak, kışlar soğuk geçer.","Yağışlar kıyı Marmara'ya göre daha azdır.","Tarım ve ormancılık faaliyetleri görülür."]
  },
  "Bayburt": {
    title:"Bayburt", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Kışlar uzun, soğuk ve kar yağışlıdır.","Yazlar kısa ve serin geçer.","Yıllık sıcaklık farkı fazladır.","Doğal bitki örtüsü çayır ve bozkırdır.","Büyükbaş hayvancılık önemlidir."]
  },
  "Gümüşhane": {
    title:"Gümüşhane", subtitle:"Karasal Geçiş İklimi",
    features:["Kıyı Karadeniz ile Doğu Anadolu arasında geçiş özelliği gösterir.","Yükselti nedeniyle karasal etki belirgindir.","Kışlar soğuk ve kar yağışlıdır.","Yazlar kısa ve serin geçer.","Hayvancılık ve sınırlı tarım faaliyetleri görülür."]
  }

,
  "İzmir": {
    title:"İzmir", subtitle:"Akdeniz İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar ılık ve yağışlıdır.","Yaz kuraklığı belirgindir.","Doğal bitki örtüsü makidir.","Zeytin, üzüm, incir ve turunçgil tarımı önemlidir."]
  },
  "Aydın": {
    title:"Aydın", subtitle:"Akdeniz İklimi",
    features:["Yazlar sıcak ve kurak, kışlar ılık ve yağışlıdır.","Yaz kuraklığı belirgindir.","Doğal bitki örtüsü makidir.","İncir üretimiyle öne çıkar.","Zeytin ve pamuk tarımı da yaygındır."]
  },
  "Muğla": {
    title:"Muğla", subtitle:"Akdeniz İklimi",
    features:["Kıyı kesimlerinde Akdeniz iklimi görülür.","Yazlar sıcak ve kurak geçer.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü maki ve kızılçamdır.","Zeytin, turunçgil ve seracılık önemlidir."]
  },
  "Denizli": {
    title:"Denizli", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Akdeniz iklimi ile karasal iklim arasında geçiş özelliği gösterir.","Yazlar sıcak ve kuraktır.","Kışlar kıyılara göre daha soğuktur.","Yağışlar çoğunlukla kış ve ilkbaharda görülür.","Üzüm ve pamuk tarımı önemlidir."]
  },
  "Manisa": {
    title:"Manisa", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Ege etkisiyle Akdeniz iklimi özellikleri görülür.","Yazlar sıcak ve kuraktır.","Kışlar ılık, iç kesimlerde daha serin geçer.","Doğal bitki örtüsü maki ve bozkır geçişidir.","Üzüm, zeytin ve pamuk tarımı önemlidir."]
  },
  "Antalya": {
    title:"Antalya", subtitle:"Akdeniz İklimi",
    features:["Tipik Akdeniz iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü makidir.","Turunçgil, muz ve seracılık önemlidir."]
  },
  "Burdur": {
    title:"Burdur", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Akdeniz ile İç Anadolu arasında geçiş iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar kıyı Akdeniz'e göre daha soğuktur.","Doğal bitki örtüsü bozkır ve maki geçişidir.","Tahıl tarımı ve hayvancılık görülür."]
  },
  "Isparta": {
    title:"Isparta", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Göller Yöresi'nde geçiş iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk ve yer yer kar yağışlıdır.","Doğal bitki örtüsü bozkır, maki ve orman geçişidir.","Gül üretimiyle ayırt edilir."]
  },
  "Mersin": {
    title:"Mersin", subtitle:"Akdeniz İklimi",
    features:["Kıyı kesimlerinde tipik Akdeniz iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü makidir.","Turunçgil, muz ve seracılık önemlidir."]
  },
  "Adana": {
    title:"Adana", subtitle:"Akdeniz İklimi",
    features:["Akdeniz iklimi görülür.","Yazlar çok sıcak ve kuraktır.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü makidir.","Pamuk, turunçgil ve mısır tarımı önemlidir."]
  },
  "Osmaniye": {
    title:"Osmaniye", subtitle:"Akdeniz İklimi",
    features:["Akdeniz iklimi özellikleri görülür.","Yazlar sıcak ve kurak geçer.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü maki ve kızılçamdır.","Yer fıstığı ve tahıl tarımı önemlidir."]
  },
  "Hatay": {
    title:"Hatay", subtitle:"Akdeniz İklimi",
    features:["Akdeniz iklimi belirgindir.","Yazlar sıcak ve kurak geçer.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü makidir.","Turunçgil, zeytin ve pamuk tarımı önemlidir."]
  },
  "Kahramanmaraş": {
    title:"Kahramanmaraş", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Akdeniz ile karasal iklim arasında geçiş özelliği gösterir.","Yazlar sıcak ve kuraktır.","Kışlar kıyı Akdeniz'e göre daha soğuktur.","Yağışlar kış ve ilkbaharda artar.","Tarım ve hayvancılık birlikte görülür."]
  }


};

const cityQuestionBank = {
  "Ankara": [
    {
      question: "Ankara çevresinde bozkır bitki örtüsünün yaygın olmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Yağış miktarının yetersiz olması", "Yaz yağışlarının fazla olması", "Karadeniz etkisinin güçlü olması", "Kışların ılık geçmesi", "Maki bitki örtüsünün yaygın olması"],
      answer: "Yağış miktarının yetersiz olması"
    },
    {
      question: "İç Anadolu'da nadas uygulamasının yaygın olmasının temel sebebi aşağıdakilerden hangisidir?",
      choices: ["Yağış azlığı", "Toprakların çok nemli olması", "Yazların serin geçmesi", "Ormanların geniş yer kaplaması", "Her mevsim yağış görülmesi"],
      answer: "Yağış azlığı"
    },
    {
      question: "Ankara'da yıllık sıcaklık farkının kıyılara göre fazla olmasında aşağıdakilerden hangisi etkilidir?",
      choices: ["Karasallık", "Denizellik", "Yaz yağışları", "Muson rüzgarları", "Maki bitki örtüsü"],
      answer: "Karasallık"
    },
    {
      question: "Ankara'da yağışların daha çok ilkbaharda görülmesi aşağıdaki bölgelerden hangisinin tipik özelliğidir?",
      choices: ["İç Anadolu", "Doğu Karadeniz", "Akdeniz kıyıları", "Marmara kıyıları", "Ege kıyıları"],
      answer: "İç Anadolu"
    }
  ],
  "Konya": [
    {
      question: "Konya Ovası'nda yer altı su kullanımının artmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Kuraklık ve yağış yetersizliği", "Yıl boyu bol yağış", "Denizellik etkisi", "Ormanların geniş olması", "Yazların serin geçmesi"],
      answer: "Kuraklık ve yağış yetersizliği"
    },
    {
      question: "Tuz Gölü çevresinde buharlaşmanın fazla olmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Yaz sıcaklıklarının yüksek ve yağışın az olması", "Kışların çok yağışlı olması", "Denizelliğin güçlü olması", "Nem oranının çok yüksek olması", "Yazların serin geçmesi"],
      answer: "Yaz sıcaklıklarının yüksek ve yağışın az olması"
    },
    {
      question: "Konya'da tahıl tarımının yaygın olmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Karasal iklime uyumlu ürünler olması", "Çay tarımına elverişli olması", "Muz üretiminin yaygın olması", "Her mevsim bol yağış alması", "Kışların ılık geçmesi"],
      answer: "Karasal iklime uyumlu ürünler olması"
    },
    {
      question: "Konya'da doğal bitki örtüsünün bozkır olması hangi iklim özelliğiyle doğrudan ilişkilidir?",
      choices: ["Yağış azlığı", "Yıl boyu nemlilik", "Yaz yağışlarının fazlalığı", "Karadeniz etkisi", "Denizellik"],
      answer: "Yağış azlığı"
    }
  ],
  "Kayseri": [
    {
      question: "Kayseri'de yıllık sıcaklık farkının fazla olmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Karasallık", "Denizellik", "Yaz yağışları", "Maki örtüsü", "Kıyıda yer alması"],
      answer: "Karasallık"
    },
    {
      question: "Erciyes Dağı'nın çevrede sıcaklık ve yağış koşullarını etkilemesi hangi faktörle açıklanır?",
      choices: ["Yükselti", "Denizellik", "Enlem", "Bakı", "Akarsu rejimi"],
      answer: "Yükselti"
    },
    {
      question: "Kayseri'de yağışların daha çok ilkbaharda görülmesi hangi iklim tipinin özelliğidir?",
      choices: ["İç Anadolu karasal iklimi", "Akdeniz iklimi", "Doğu Karadeniz iklimi", "Marmara geçiş iklimi", "Muson iklimi"],
      answer: "İç Anadolu karasal iklimi"
    },
    {
      question: "Kayseri'de tahıl tarımı ve hayvancılığın yaygın olması aşağıdaki koşullardan hangisiyle daha çok ilişkilidir?",
      choices: ["Bozkır ve karasal iklim koşulları", "Yıl boyu bol yağış", "Muz yetiştirme koşulları", "Çay tarımı", "Tropikal iklim"],
      answer: "Bozkır ve karasal iklim koşulları"
    }
  ]
};

function normalizeChoices(answer, choices) {
  const pool = [
    answer,
    ...choices,
    "Yağış azlığı",
    "Karasallık",
    "Denizellik",
    "Yükselti",
    "Maki bitki örtüsü",
    "Bozkır bitki örtüsü",
    "Her mevsim yağış",
    "Yaz kuraklığı",
    "Kış yağışları",
    "İlkbahar yağışları"
  ];

  return pool
    .filter(Boolean)
    .filter((item, index, arr) => arr.indexOf(item) === index)
    .slice(0, 5);
}

function ensureFiveQuestions(cityName, info, questions) {
  const subtitle = info.subtitle || "İklim";
  const features = Array.isArray(info.features) ? info.features : [];
  const allText = `${subtitle} ${features.join(" ")}`.toLowerCase();
  const completed = [...questions];

  const add = (question, answer, wrongs = []) => {
    if (completed.length >= 5) return;
    if (completed.some(q => q.question === question)) return;
    completed.push({
      question,
      choices: normalizeChoices(answer, wrongs),
      answer
    });
  };

  if (allText.includes("karasal") || allText.includes("bozkır") || allText.includes("ilkbahar")) {
    add(`${cityName} için yıllık sıcaklık farkının kıyı şehirlerine göre fazla olmasının temel nedeni nedir?`,
      "Karasallık",
      ["Denizellik", "Her mevsim yağış", "Maki bitki örtüsü", "Kışların ılık olması"]);

    add(`${cityName} çevresinde bozkırın yaygınlaşması hangi iklim sonucudur?`,
      "Yağış azlığı",
      ["Yağış fazlalığı", "Denizellik", "Ormanların genişlemesi", "Yıl boyu nemlilik"]);

    add(`${cityName} için tahıl tarımının öne çıkması aşağıdaki koşullardan hangisiyle daha çok ilişkilidir?`,
      "Kuraklığa dayanıklı ürünlerin karasal iklime uyum sağlaması",
      ["Çay tarımının yaygın olması", "Muz üretiminin gelişmesi", "Yıl boyu bol yağış", "Tropikal iklim"]);

    add(`${cityName} için yağışların ilkbaharda artması hangi iklim alanının tipik özelliğidir?`,
      "İç kesim karasal iklim alanı",
      ["Doğu Karadeniz kıyısı", "Akdeniz kıyısı", "Muson iklimi", "Tropikal iklim"]);
  }

  if (allText.includes("akdeniz") || allText.includes("maki") || allText.includes("turunçgil") || allText.includes("seracılık")) {
    add(`${cityName} çevresinde yaz kuraklığının belirgin olmasının temel nedeni nedir?`,
      "Akdeniz iklimi etkisi",
      ["Karadeniz etkisi", "Sert karasal iklim", "Yaz yağışları", "Yükselti"]);

    add(`${cityName} çevresinde maki bitki örtüsünün görülmesi hangi iklim özelliğiyle ilişkilidir?`,
      "Yazları sıcak ve kurak, kışları ılık ve yağışlı olması",
      ["Her mevsim yağış", "Kışların çok sert olması", "Yaz yağışlarının fazla olması", "Çayırların yaygın olması"]);

    add(`${cityName} çevresinde turunçgil veya seracılık yapılabilmesi hangi koşulla daha çok ilgilidir?`,
      "Kışların ılık geçmesi",
      ["Don olaylarının fazla olması", "Kışların uzun ve sert olması", "Yağışın çok az olması", "Yükseltinin fazla olması"]);

    add(`${cityName} için yağışların daha çok kış aylarında görülmesi hangi iklim tipine işaret eder?`,
      "Akdeniz iklimi",
      ["Karadeniz iklimi", "Sert karasal iklim", "Muson iklimi", "Tundra iklimi"]);
  }

  if (allText.includes("karadeniz") || allText.includes("orman") || allText.includes("fındık") || allText.includes("çay")) {
    add(`${cityName} çevresinde ormanların yaygın olmasının temel nedeni nedir?`,
      "Yağış ve nemin fazla olması",
      ["Yağış azlığı", "Yaz kuraklığı", "Karasallık", "Bozkır örtüsü"]);

    add(`${cityName} için yaz kuraklığının belirgin olmaması hangi iklimin sonucudur?`,
      "Karadeniz iklimi",
      ["Akdeniz iklimi", "Sert karasal iklim", "Güneydoğu karasal iklimi", "Çöl iklimi"]);

    add(`${cityName} çevresinde yıllık sıcaklık farkının düşük olması hangi faktörle açıklanır?`,
      "Denizellik",
      ["Karasallık", "Yükselti", "Yaz kuraklığı", "Bozkır"]);

    add(`${cityName} çevresinde fındık veya çay gibi ürünlerin yetişmesi hangi koşulla ilgilidir?`,
      "Nemli ve yağışlı iklim",
      ["Kurak yazlar", "Sert karasal kışlar", "Yağış azlığı", "Bozkır iklimi"]);
  }

  if (allText.includes("marmara") || allText.includes("geçiş")) {
    add(`${cityName} için geçiş iklimi denmesinin temel nedeni nedir?`,
      "Birden fazla iklim etkisinin birlikte görülmesi",
      ["Yalnızca çöl iklimi görülmesi", "Sadece sert karasal iklim görülmesi", "Yağışın hiç olmaması", "Yıl boyu don görülmesi"]);

    add(`${cityName} çevresinde deniz etkisinin artması aşağıdakilerden hangisini azaltır?`,
      "Yıllık sıcaklık farkını",
      ["Nem oranını", "Ilımanlığı", "Yağış ihtimalini", "Bitki çeşitliliğini"]);

    add(`${cityName} için kıyıdan iç kesimlere gidildikçe hangi özellik artar?`,
      "Karasallık",
      ["Denizellik", "Nemlilik", "Kış ılımanlığı", "Yıllık yağış düzenliliği"]);

    add(`${cityName} için orman, maki veya bozkır geçişlerinin görülmesi neyi kanıtlar?`,
      "İklim çeşitliliğini",
      ["Tek tip iklimi", "Çölleşmeyi", "Yıl boyu don olayını", "Yaz yağışlarını"]);
  }

  // 25.0: Her şehirde şehre/iklim kuşağına göre 5. soru tamamlayıcıları.
  if (allText.includes("karasal") || allText.includes("bozkır") || allText.includes("ilkbahar")) {
    add(`${cityName} için KPSS'de iklim yorumunda en güçlü ayırt edici bilgi hangisidir?`,
      "Yaz kuraklığı, kış soğuğu ve bozkır ilişkisi",
      ["Her mevsim bol yağış ve orman ilişkisi", "Yaz yağışları ve çayır ilişkisi", "Kış ılımanlığı ve maki ilişkisi", "Denizellik ve düşük sıcaklık farkı"]);
  }

  if (allText.includes("akdeniz") || allText.includes("maki") || allText.includes("turunçgil") || allText.includes("seracılık")) {
    add(`${cityName} için KPSS'de Akdeniz iklimini ayırt ettiren en güçlü bilgi hangisidir?`,
      "Yaz kuraklığı, maki ve kış yağışları ilişkisi",
      ["Her mevsim yağış ve orman ilişkisi", "Yaz yağışları ve çayır ilişkisi", "Kışın uzun süre kar örtüsü", "Yıllık sıcaklık farkının çok fazla olması"]);
  }

  if (allText.includes("karadeniz") || allText.includes("orman") || allText.includes("fındık") || allText.includes("çay")) {
    add(`${cityName} için KPSS'de Karadeniz iklimini ayırt ettiren en güçlü bilgi hangisidir?`,
      "Her mevsim yağış, nemlilik ve orman ilişkisi",
      ["Yaz kuraklığı ve maki ilişkisi", "Bozkır ve nadas ilişkisi", "Kış yağışları ve turunçgil ilişkisi", "Çölleşme ve kuraklık ilişkisi"]);
  }

  if (allText.includes("marmara") || allText.includes("geçiş")) {
    add(`${cityName} için KPSS'de geçiş iklimini ayırt ettiren en güçlü bilgi hangisidir?`,
      "Denizellik ile karasallık etkilerinin birlikte görülmesi",
      ["Yalnızca sert karasal iklim görülmesi", "Yalnızca yaz yağışlarının görülmesi", "Yıl boyu don olayının görülmesi", "Çöl ikliminin baskın olması"]);
  }

  if (completed.length < 5) {
    add(`${cityName} iklimini değerlendirirken aşağıdaki kavramlardan hangisi en çok dikkate alınır?`,
      subtitle,
      ["Bitki örtüsü", "Yer şekilleri", "Ulaşım", "Sanayi"]);

    add(`${cityName} kartındaki iklim bilgisinden hareketle en doğru yorum hangisidir?`,
      features[0] || subtitle,
      ["Türkiye'nin her yerinde aynı iklim görülür", "İklim tarımı etkilemez", "Sıcaklık farkı her bölgede aynıdır", "Bitki örtüsü iklimden bağımsızdır"]);

    add(`${cityName} için iklim sorularında en ayırt edici bilgi hangisidir?`,
      features.find(f => /bozkır|maki|orman|çayır|yağış|kurak|karasal|geçiş/i.test(f)) || subtitle,
      ["Her yerde aynı yağış rejimi vardır", "Yükselti iklimi etkilemez", "Denizellik etkisizdir", "Bitki örtüsü değişmez"]);
  }

  return completed.slice(0, 5);
}

function buildGenericQuestions(cityName, info) {
  const subtitle = info.subtitle || "İklim";
  const features = Array.isArray(info.features) ? info.features : [];
  const allText = `${subtitle} ${features.join(" ")}`.toLowerCase();

  const questions = [{
    question: `${cityName} ilinde görülen iklim tipi aşağıdakilerden hangisidir?`,
    choices: [subtitle, "Karadeniz İklimi", "Akdeniz İklimi", "İç Anadolu Karasal İklimi", "Güneydoğu Karasal İklimi"]
      .filter((item, index, arr) => item && arr.indexOf(item) === index)
      .slice(0, 5),
    answer: subtitle
  }];

  if (allText.includes("bozkır")) {
    questions.push({
      question: `${cityName} çevresinde bozkır bitki örtüsünün görülmesi en çok hangi koşulla ilgilidir?`,
      choices: ["Yağış azlığı", "Yıl boyu bol yağış", "Denizellik", "Yaz yağışlarının fazlalığı", "Maki örtüsü"],
      answer: "Yağış azlığı"
    });
  } else if (allText.includes("maki")) {
    questions.push({
      question: `${cityName} çevresinde maki bitki örtüsünün görülmesi hangi iklimle ilişkilidir?`,
      choices: ["Akdeniz iklimi", "Sert karasal iklim", "Doğu Karadeniz iklimi", "Tundra iklimi", "Step iklimi"],
      answer: "Akdeniz iklimi"
    });
  } else if (allText.includes("orman")) {
    questions.push({
      question: `${cityName} çevresinde ormanların görülmesinde en etkili faktör aşağıdakilerden hangisidir?`,
      choices: ["Yağış ve nemin fazla olması", "Yağışın çok az olması", "Yaz kuraklığının çok şiddetli olması", "Sıcaklık farkının çok yüksek olması", "Çölleşme"],
      answer: "Yağış ve nemin fazla olması"
    });
  } else if (allText.includes("çayır")) {
    questions.push({
      question: `${cityName} çevresinde çayırların görülmesi daha çok hangi koşulla ilgilidir?`,
      choices: ["Yaz yağışları ve yükselti", "Yaz kuraklığı", "Denizellik", "Maki örtüsü", "Kıyı iklimi"],
      answer: "Yaz yağışları ve yükselti"
    });
  }

  if (allText.includes("ilkbahar")) {
    questions.push({
      question: `${cityName} için yağışların daha çok ilkbaharda görülmesi hangi iklim alanına işaret eder?`,
      choices: ["İç kesim karasal iklim alanı", "Doğu Karadeniz kıyısı", "Akdeniz kıyısı", "Muson iklimi", "Tropikal iklim"],
      answer: "İç kesim karasal iklim alanı"
    });
  } else if (allText.includes("her mevsim") || allText.includes("yıl boyunca")) {
    questions.push({
      question: `${cityName} için yağışın yıl içine yayılması aşağıdaki iklimlerden hangisine daha yakındır?`,
      choices: ["Karadeniz ya da geçiş iklimi", "Çöl iklimi", "Sert karasal iklim", "Muson iklimi", "Kutup iklimi"],
      answer: "Karadeniz ya da geçiş iklimi"
    });
  } else if (allText.includes("kış") && allText.includes("yağış")) {
    questions.push({
      question: `${cityName} çevresinde yağışların kış aylarında artması hangi iklim etkisini gösterir?`,
      choices: ["Akdeniz etkisi", "Doğu Karadeniz etkisi", "Sert karasal etki", "Tundra etkisi", "Çöl etkisi"],
      answer: "Akdeniz etkisi"
    });
  }

  return ensureFiveQuestions(cityName, info, questions);
}

function generateClimateQuestions(cityName, info) {
  if (cityQuestionBank[cityName]) return ensureFiveQuestions(cityName, info, cityQuestionBank[cityName]);
if (typeof karasalAQuestions !== "undefined" && karasalAQuestions[cityName]) {
    const baseQuestion = buildGenericQuestions(cityName, info)[0];
    const detailed = karasalAQuestions[cityName].map(q => ({
      question: q.question,
      choices: [
        q.answer,
        "Her mevsim bol yağış",
        "Denizellik etkisi",
        "Yaz yağışlarının fazlalığı",
        "Maki bitki örtüsü"
      ].filter((item, index, arr) => item && arr.indexOf(item) === index).slice(0, 5),
      answer: q.answer
    }));
    return ensureFiveQuestions(cityName, info, [baseQuestion, ...detailed]);
  }

  return buildGenericQuestions(cityName, info);
}

// 23.0 İç Anadolu Karasal İklimi şehirleri için 2-3-4. sorular
const karasalAQuestions = {
"Ankara":[
{question:"Türkiye'de bozkır bitki örtüsünün yaygın olmasının temel nedeni nedir?",answer:"Yağış miktarının yetersiz olması"},
{question:"İç Anadolu'da nadas uygulamasının yaygın olmasının temel sebebi nedir?",answer:"Yağış azlığı"},
{question:"Ankara çevresinde doğal bitki örtüsünün bozkır olması hangi iklim özelliğiyle ilişkilidir?",answer:"Yaz kuraklığı ve az yağış"}
],
"Konya":[
{question:"Konya Ovası'nda yer altı su kullanımının artmasının temel nedeni nedir?",answer:"Kuraklık ve yağış yetersizliği"},
{question:"Tuz Gölü çevresinde buharlaşmanın fazla olmasının temel nedeni nedir?",answer:"Yaz sıcaklıklarının yüksek olması"},
{question:"Konya'da tahıl tarımının yaygın olmasının temel nedeni nedir?",answer:"Karasal iklime uyumlu ürünler olması"}
],
"Kayseri":[
{question:"Erciyes Dağı'nın çevre iklime etkisi hangi kavramla açıklanır?",answer:"Yükselti"},
{question:"Kayseri'de yıllık sıcaklık farkının fazla olmasının temel nedeni nedir?",answer:"Karasallık"},
{question:"Kayseri'de yağışların en fazla görüldüğü mevsim hangisidir?",answer:"İlkbahar"}
]
};
