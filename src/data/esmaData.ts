import { EsmaItem } from '../types';
import { AKTIF_KITAP } from './kitaplar';

const esmaIslam1: EsmaItem[] = [
  // 1. Ünite
  {
    arabicName: 'الهادي',
    name: 'el-HÂDİ',
    unit: 1,
    meaning: 'İnsanlara doğru yolu gösteren, rehberlik eden, zihinleri ve gönülleri aydınlatarak hayır ve mutluluk veren.',
    poem: 'Ebedi mutluluğa / Bir yol var görüyorum / Yolu gösteren bana / El-Hâdî biliyorum',
    reflection: 'Günde beş vakit Fatiha suresinde "Bizi dosdoğru yola ilet" diyerek Rabbimizin el-Hâdi ismine sığınır ve hidayet dileriz.'
  },
  {
    arabicName: 'السلام',
    name: 'es-SELÂM',
    unit: 1,
    meaning: 'Her türlü eksiklik ve kusurdan uzak olan; kullarına güvenlik, barış, esenlik, sağlık ve huzur bağışlayan.',
    poem: 'Cennetteki herkese / Verir bir güzel selam / Çıkarır selamete / İşte adı; es-Selâm',
    reflection: 'Birbirimize "Selamün aleyküm" dediğimizde, es-Selâm olan Allah’ın sağlık, güven ve iç huzurunu kardeşimize dua etmiş oluruz.'
  },
  {
    arabicName: 'الوكيل',
    name: 'el-VEKÎL',
    unit: 1,
    meaning: 'Bütün varlıkların işlerini en güzel şekilde düzenleyen, idare eden, koruyup gözeten ve kullarının rızkına kefil olan.',
    poem: 'Herkes O’na güvenir / Herkes O’na dayanır / İşleri elbette ki / El-Vekîl sonlandırır',
    reflection: 'Üzerimize düşen tüm gayret ve hazırlığı yaptıktan sonra sonucu Allah’a bırakıp "Hasbünallahu ve ni’mel vekîl" diyerek tevekkül ederiz.'
  },

  // 2. Ünite
  {
    arabicName: 'الرقيب',
    name: 'er-RAKÎB',
    unit: 2,
    meaning: 'Her şeyi, her an ve her yerde görüp gözeten, kontrol eden ve hiçbir şeyden habersiz olmayan.',
    poem: 'Her bir şeyi her zaman / Gözetler, takip eder / Kaçmaz O’ndan çöp saman / Er-Rakîb takib eder',
    reflection: 'Kimsenin görmediği bir yerde dahi günahlardan kaçınırız; çünkü er-Rakîb olan Rabbimizin bizi sevgi ve adaletle izlediğini biliriz.'
  },
  {
    arabicName: 'الشكور',
    name: 'eş-ŞEKÛR',
    unit: 2,
    meaning: 'Kullarının azıcık salih ameline kat kat bol mükâfat veren, iyilikleri asla karşılıksız bırakmayan.',
    poem: 'Azıcık ameline / Hesapsız sevap verir / Bu işin hesabını / Ancak eş-Şekûr bilir',
    reflection: 'Yoldaki bir taşı kenara çekmek veya bir kuşa yem vermek gibi minik iyiliklerimizin bile eş-Şekûr olan Allah katında devleştiğini hatırlarız.'
  },
  {
    arabicName: 'الحميد',
    name: 'el-HAMÎD',
    unit: 2,
    meaning: 'Bütün varlıkların kendisini iyilik ve güzelliklerle övdüğü, şükredilmeye ve övülmeye layık olan tek Yüce Varlık.',
    poem: 'Ne kadar hamd etsen de / Övsen de senâ ile / Layıktır binler kere / El-Hamîd övülmeye',
    reflection: 'Her nimeti O’ndan bilip "Elhamdülillâh" diyerek kâinattaki tüm varlıkların koro halindeki övgüsüne iştirak ederiz.'
  },

  // 3. Ünite
  {
    arabicName: 'الحفيظ',
    name: 'el-HÂFIZ',
    unit: 3,
    meaning: 'Yaratmış olduğu bütün varlıkları rızıklandıran, koruyan, kâinattaki düzen ve dengeyi muhafaza eden.',
    poem: 'Umarsız yaşarken biz / Dikkatsiz ve tedbirsiz / İhmal etmez tedbiri / Korur bizi El-Hafîz',
    reflection: 'Kışın donmayan tohum gibi bizim de bedenimiz, evimiz ve sırlarımız el-Hâfız olan Rabbimizin emanetidir; mahremiyeti bu şuurla koruruz.'
  },
  {
    arabicName: 'الودود',
    name: 'el-VEDÛD',
    unit: 3,
    meaning: 'Salih kullarını çok seven, onlar tarafından çok sevilen, kalplere şefkat ve muhabbet tohumları eken.',
    poem: 'Bir iyilik istersen / İhsan eder O hemen / İyiliği çok seven / El-Vedûd’a dön hemen',
    reflection: 'Anne kuşun yavrusuna duyduğu şefkat el-Vedûd isminin tecellisidir; biz de din kardeşlerimize merhametle ve bağışlayıcılıkla yaklaşırız.'
  },
  {
    arabicName: 'الكريم',
    name: 'el-KERÎM',
    unit: 3,
    meaning: 'Sonsuz cömertlik sahibi olan, kullarına bol bol ve karşılıksız nimet veren, lütfu hiç tükenmeyen.',
    poem: 'Boldur lütfu ihsanı / Çok affeder nisyanı / Cömertlikle doldurur / El-Kerîm her bir ânı',
    reflection: 'Gökten inen yağmur gibi herkese karşılıksız ikram eden Kerîm Rabbimize şükreder, israftan kaçınır ve elimizdekileri paylaşırız.'
  },

  // 4. Ünite
  {
    arabicName: 'المقتدر',
    name: 'el-MUKTEDİR',
    unit: 4,
    meaning: 'Her şeye gücü yeten, yarattığı varlıklara mutlak hâkim olan, kâinattaki her şeyin idaresini elinde tutan.',
    poem: 'Kudretli mi kudretli / Gücü her şeye yetti / Yaratır O kolayca / An El-Muktedir ismini',
    reflection: 'Koca gezegenleri yörüngesinde tüy gibi gezdiren el-Muktedir olan Rabbimiz varken hiçbir zorluk karşısında ümitsizliğe düşmeyiz.'
  },
  {
    arabicName: 'الحكيم',
    name: 'el-HAKÎM',
    unit: 4,
    meaning: 'Her işi ilim ve hikmetle yapan, her şeyi yerli yerinde ve en doğru amaçla yaratan, adaletle hükmeden.',
    poem: 'Diyor ki benim Rabbim / Sözlerim fiillerim / Hikmetlidir işlerim / Bir adım da el-Hakîm',
    reflection: 'Arıların çiçekleri aşılamasından yaprakların dökülüp gübre olmasına kadar evrende hiçbir şeyin boşuna olmadığını Hakîm ismiyle kavrarız.'
  },
  {
    arabicName: 'الجميل',
    name: 'el-CEMÎL',
    unit: 4,
    meaning: 'Mutlak güzellik sahibi olan; yarattığı her şeyi en güzel, en sanatlı ve estetik kılan, güzelliği seven.',
    poem: 'Çiçeklerde renk O’ndan / Kuşlarda ahenk O’ndan / Süslemiş her varlığı / Cemil’dir O’nun adı',
    reflection: '"Allah güzeldir, güzelliği sever" hadisi gereğince sözlerimizi tatlı, yazımızı özenli, çevremizi temiz tutarak Cemîl ismine ayna oluruz.'
  }
];

// Diğer kitaplarda esma listesi öğretim programından gelir; anlam ve şiirler içerik aşamasında eklenecek.
function plandanEsma(): EsmaItem[] {
  return AKTIF_KITAP.uniteler.flatMap((u) =>
    u.ciktilar.flatMap((c) =>
      (c.esma || []).map((ad) => ({
        arabicName: '',
        name: ad,
        unit: u.no,
        meaning: 'Anlamı hazırlanıyor.',
        poem: '',
        reflection: 'Bu ismin günlük hayattaki yansıması içerik aşamasında eklenecek.',
      }))
    )
  );
}

export const esmaList: EsmaItem[] = AKTIF_KITAP.id === 'oo-islam1' ? esmaIslam1 : plandanEsma();
