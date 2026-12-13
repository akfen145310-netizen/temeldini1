import { GlossaryTerm } from '../types';
import { AKTIF_KITAP } from './kitaplar';

// Şimdilik yalnız Ortaokul İslam 1 sözlüğü var; diğer kitapların sözlüğü içerik aşamasında eklenecek.
export const glossaryTerms: GlossaryTerm[] = AKTIF_KITAP.id !== 'oo-islam1' ? [] : [
  {
    term: 'Adalet',
    definition: 'Hak ve hukuka uygunluk, hakkı gözetme; herkese kendine uygun düşeni ve kendi hakkı olanı verme.',
    category: 'ahlak'
  },
  {
    term: 'Ahenk',
    definition: 'Bir bütünün parçaları arasında bulunan kusursuz uygunluk ve uyum. Kâinattaki ölçü ve düzen.',
    category: 'inanc'
  },
  {
    term: 'Ahiret',
    definition: 'Dünya hayatından sonra başlayıp ebediyen devam edecek olan ikinci ve asıl hayat.',
    category: 'inanc'
  },
  {
    term: 'Alçak Gönüllü (Mütevazı)',
    definition: 'Başkalarını küçük görmeyen, böbürlenmeyen, engin gönüllü ve kibirden uzak olan kimse.',
    category: 'ahlak'
  },
  {
    term: 'Amel',
    definition: 'İnsanın iradesiyle yaptığı her türlü iş, eylem ve fiil.',
    category: 'ibadet'
  },
  {
    term: 'Ashap (Sahabe)',
    definition: 'Hz. Muhammed’i (s.a.v) mümin olarak görmüş ve onun sohbetinde bulunmuş Müslümanlar.',
    category: 'inanc'
  },
  {
    term: 'Edep',
    definition: 'İyi ahlak, incelik, terbiye. Söz ve davranışlarında zarif ve güzel olanı tercih etme erdemi.',
    category: 'ahlak'
  },
  {
    term: 'Emanet',
    definition: 'Korunması, zarar verilmemesi ve sahibinin istediği şekilde özenle kullanılması gereken her türlü değer (ömür, sağlık, çevre vb.).',
    category: 'ahlak'
  },
  {
    term: 'Ensar',
    definition: 'Mekke’den Medine’ye hicret eden muhacir Müslümanlara evlerini ve gönüllerini açıp her türlü yardımı yapan Medineli Müslümanlar.',
    category: 'ahlak'
  },
  {
    term: 'Esmâ-i Hüsnâ',
    definition: 'Allah’ın (c.c) her an, her yerde tecelli eden varlığını, birliğini ve kâinattaki sonsuz mükemmelliğini belirten en güzel 99 adı.',
    category: 'esma'
  },
  {
    term: 'Farz',
    definition: 'Yüce Allah’ın Kur’an-ı Kerim’de yapılmasını kesin ve bağlayıcı olarak emrettiği ibadetler (5 vakit namaz, Ramazan orucu vb.).',
    category: 'ibadet'
  },
  {
    term: 'Fıtrat',
    definition: 'Her insanın yaradılışında doğuştan getirdiği tertemiz öz, Allah’a inanma ihtiyacı ve iyiliğe yönelme kabiliyeti.',
    category: 'inanc'
  },
  {
    term: 'Hamt',
    definition: 'Allah’ı (c.c) eşsiz sıfatları ve kâinattaki harika sanatları sebebiyle övmek, yüceltmek ve O’na kalpten teşekkür etmek.',
    category: 'ibadet'
  },
  {
    term: 'Hayâ',
    definition: 'Kişinin Allah’a duyduğu içten sevgi ve saygıdan dolayı kötü ve çirkin davranışlardan, günahlardan rahatsız olup kaçınması.',
    category: 'ahlak'
  },
  {
    term: 'Helal',
    definition: 'Dinin kurallarına aykırı olmayan, yapılmasına ve tüketilmesine izin verilmiş temiz ve faydalı şeyler.',
    category: 'ahlak'
  },
  {
    term: 'Haram',
    definition: 'Din kurallarına aykırı olan, yapılması kesinlikle yasaklanmış zararlı şeyler.',
    category: 'ahlak'
  },
  {
    term: 'İhlas',
    definition: 'Söz ve davranışlarda sadece Allah (c.c) rızasını gözetmek, ibadetleri gösterişten ve riyadan arındırıp sırf O’nun için yapmak.',
    category: 'ibadet'
  },
  {
    term: 'İlim',
    definition: 'İnsana doğruyu gösteren, gerçeğe uygun, sağlam ve güvenilir bilgi. Kâinatı ve dini anlama meşalesi.',
    category: 'ahlak'
  },
  {
    term: 'İman',
    definition: 'Allah’ın varlığına, birliğine ve peygamberi vasıtasıyla bildirdiklerine şüphe duymaksızın kalben inanıp (tasdik) dil ile söylemek (ikrar).',
    category: 'inanc'
  },
  {
    term: 'İrade',
    definition: 'İnsanın düşünüp karar verebilmesi, önüne çıkan seçeneklerden birini bilinçli olarak tercih edebilme gücü.',
    category: 'ahlak'
  },
  {
    term: 'İsraf',
    definition: 'Gereksiz yere saçıp savurmak, harcamalarda ölçüyü aşmak, nimetleri ve zamanı hoyratça tüketmek.',
    category: 'ahlak'
  },
  {
    term: 'İtidal',
    definition: 'İnsanın inanç, ibadet, duygu ve davranışlarında aşırılıktan uzak durup dengeli ve ölçülü bir orta yol izlemesi.',
    category: 'ahlak'
  },
  {
    term: 'Kâfir',
    definition: 'İslam dininin temel esaslarını, Allah’ın varlığını ve birliğini açıkça reddeden kişi.',
    category: 'inanc'
  },
  {
    term: 'Kanaat',
    definition: 'İnsanın elindeki meşru rızıkla yetinmesi, gönül tokluğu göstermesi ve açgözlülükten uzak durması.',
    category: 'ahlak'
  },
  {
    term: 'Mahremiyet',
    definition: 'Kişinin kendisinin, ailesinin ve başkalarının özel hayatına ait bilgileri koruması ve kişisel alanlarına saygı göstermesi.',
    category: 'ahlak'
  },
  {
    term: 'Muhacir',
    definition: 'İslam’ın ilk yıllarında inançları sebebiyle Mekke’deki evlerini ve yurtlarını geride bırakıp Medine’ye göç eden Müslümanlar.',
    category: 'ahlak'
  },
  {
    term: 'Mümin',
    definition: 'Allah’ın varlığını ve birliğini, Hz. Muhammed’in O’nun kulu ve elçisi olduğunu kalbiyle tasdik edip diliyle ikrar eden kimse.',
    category: 'inanc'
  },
  {
    term: 'Münafık',
    definition: 'Kalben inanmadığı halde Müslümanların yanında inandığını söyleyerek ikiyüzlü bir tavır sergileyen kişi.',
    category: 'inanc'
  },
  {
    term: 'Mükellef',
    definition: 'Akıl sağlığı yerinde olan ve ergenlik çağına ulaşmış, dinî emir ve yasaklardan sorumlu olan Müslüman.',
    category: 'ibadet'
  },
  {
    term: 'Müstehap',
    definition: 'İslam’da yapılması hoş ve güzel karşılanan, Peygamberimizin de ara sıra yaptığı nafile ibadet ve davranışlar.',
    category: 'ibadet'
  },
  {
    term: 'Nezaket',
    definition: 'Başkalarına karşı saygılı, kibar, ince ve tatlı dilli davranma hali.',
    category: 'ahlak'
  },
  {
    term: 'Nimet',
    definition: 'Yaşamak için gerekli her şey; Allah’ın (c.c) kullarına lütfettiği maddi ve manevi her türlü güzellik.',
    category: 'inanc'
  },
  {
    term: 'Salih Amel',
    definition: 'Allah rızası için yapılan, sevap kazanmaya vesile olan her türlü iyi, doğru, dürüst ve faydalı davranış.',
    category: 'ibadet'
  },
  {
    term: 'Sünnet',
    definition: 'Hz. Peygamber’in (s.a.v) sözleri, davranışları ve sahabenin yaptığı güzel uygulamaları onaylaması.',
    category: 'inanc'
  },
  {
    term: 'Tasdik',
    definition: 'Bir şeyin doğruluğunu kalben onaylama, gerçekliğini tereddütsüz kabul etme ve gönülden bağlanma.',
    category: 'inanc'
  },
  {
    term: 'Tasarruf',
    definition: 'Sahip olunan nimetleri ve imkânları bilinçli, ölçülü ve sorumluluk duygusuyla kullanma, savurganlıktan kaçınma.',
    category: 'ahlak'
  },
  {
    term: 'Tecessüs',
    definition: 'Başkalarının gizli hallerini, ayıplarını ve kusurlarını izinsizce araştırmak (dinen haram kılınmıştır).',
    category: 'ahlak'
  },
  {
    term: 'Tesettür',
    definition: 'Kadın ve erkeğin vücudunda dinen örtülmesi gereken yerlerin edebe uygun şekilde kapatılması.',
    category: 'ahlak'
  },
  {
    term: 'Tevekkül',
    definition: 'İnsanın bir iş için üzerine düşen tüm tedbir ve gayreti gösterdikten sonra sonucu Allah’a bırakıp O’na güvenmesi.',
    category: 'inanc'
  },
  {
    term: 'Ümmet',
    definition: 'Hz. Muhammed’in (s.a.v) tebliğ ettiği dine inanan ve ırk, dil, renk ayrımı olmaksızın birbirini kardeş bilen tüm Müslümanlar topluluğu.',
    category: 'inanc'
  },
  {
    term: 'Vacip',
    definition: 'Farz kadar açık olmamakla birlikte yapılması dinimizce emredilen bağlayıcı ibadetler (Kurban, fitre, bayram namazı vb.).',
    category: 'ibadet'
  }
];
