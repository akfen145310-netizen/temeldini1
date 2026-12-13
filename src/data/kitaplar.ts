// Kitap kayıt defteri: uygulamadaki her Temel Dinî Bilgiler kitabı burada tanımlanır.
// Ünite adları, ders saatleri, öğrenme çıktıları ve esmaülhüsna listeleri
// İslam 1 kitaplarında MEB TYMM 2026 programından, İslam 2 kitaplarında TYMM sitesinde
// yayındaki ders kitaplarının (2023 ve 2024 onaylı) içindekiler sayfalarından alınmıştır:
//   Ortaokul: mufredat.meb.gov.tr PID=2215 (Ortaokul ve İmam Hatip Ortaokulu TDB İslam 1-2, 2026)
//   Lise:     mufredat.meb.gov.tr PID=2214 (Ortaöğretim TDB İslam 1-2, 2026)
// İçeriği hazır olan kitap "hazir", yalnızca planı girilmiş kitap "taslak" durumundadır.

export type KitapId = 'oo-islam1' | 'oo-islam2' | 'lise-islam1' | 'lise-islam2';

export interface OgrenmeCiktisi {
  kod: string;
  metin: string;
  /** Konu bir esmaülhüsna konusuysa isimler */
  esma?: string[];
  /** Lise programındaki "örneklik" şahsiyeti */
  sahsiyet?: string;
}

export interface UnitePlani {
  no: number;
  ad: string;
  saat: number;
  renk: string; // Tailwind renk adı
  ciktilar: OgrenmeCiktisi[];
}

export interface Kitap {
  id: KitapId;
  kademe: 'Ortaokul' | 'Lise';
  seviye: 'İslam 1' | 'İslam 2';
  kisaAd: string;
  tamAd: string;
  programKodu: string;
  programAdresi: string;
  kitapSayfasi: string;
  durum: 'hazir' | 'taslak';
  uniteler: UnitePlani[];
}

export const KITAPLAR: Kitap[] = [
  {
    id: 'oo-islam1',
    kademe: 'Ortaokul',
    seviye: 'İslam 1',
    kisaAd: 'Ortaokul İslam 1',
    tamAd: 'Ortaokul ve İmam Hatip Ortaokulu Temel Dinî Bilgiler (İslam 1)',
    programKodu: 'TYMM 2026 · PID 2215',
    programAdresi: 'https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2215',
    kitapSayfasi: 'https://tymm.meb.gov.tr/kitap/533/temel-dini-bilgiler-ders-kitabi-islam-1',
    durum: 'hazir',
    uniteler: [
      {
        no: 1, ad: 'Dinimiz İslam', saat: 16, renk: 'emerald',
        ciktilar: [
          { kod: 'TDB.1.1.1', metin: 'Kur’an ve sünnetin hayatındaki yerini özetleyebilme' },
          { kod: 'TDB.1.1.2', metin: 'Niçin inandığıyla ilgili Kur’an-ı Kerim meallerine başvurabilme' },
          { kod: 'TDB.1.1.3', metin: 'Mümin kimliği hakkında müşahede edebilme' },
          { kod: 'TDB.1.1.4', metin: 'Allah’ın (cc) güzel isimlerini ayırt edebilme', esma: ['Hâdi', 'Vekîl', 'Selam'] },
        ],
      },
      {
        no: 2, ad: 'Hayatımız İbadet', saat: 18, renk: 'teal',
        ciktilar: [
          { kod: 'TDB.1.2.1', metin: 'İbadetle ilgili öğrendiklerini kendi hayatına yansıtabilme' },
          { kod: 'TDB.1.2.2', metin: 'İbadetin temel ilkeleri konusunda analitik düşünebilme' },
          { kod: 'TDB.1.2.3', metin: 'İbadetlerin hükümlerini mukayese yapabilme' },
          { kod: 'TDB.1.2.4', metin: 'Allah’ın (cc) güzel isimlerini ayırt edebilme', esma: ['Rakib', 'Şekur', 'Hamid'] },
        ],
      },
      {
        no: 3, ad: 'İslam Ölçülü Olmamızı İster', saat: 18, renk: 'sky',
        ciktilar: [
          { kod: 'TDB.1.3.1', metin: 'Mahremiyette ölçümüzü müşahede edebilme' },
          { kod: 'TDB.1.3.2', metin: 'Kardeşlikte ölçümüzü idrak edebilme' },
          { kod: 'TDB.1.3.3', metin: 'Tasarrufta ölçümüzle ilgili Kur’an-ı Kerim meallerine başvurabilme' },
          { kod: 'TDB.1.3.4', metin: 'Allah’ın (cc) güzel isimlerini ayırt edebilme', esma: ['Hafiz', 'Vedud', 'Kerim'] },
        ],
      },
      {
        no: 4, ad: 'İslam’la Değerlenen Hayatımız', saat: 16, renk: 'amber',
        ciktilar: [
          { kod: 'TDB.1.4.1', metin: 'Müslüman’ın iradesine sahip çıkmasını ve onu bilinçli biçimde kullanmasını müşahede edebilme' },
          { kod: 'TDB.1.4.2', metin: 'Müslüman’ın ilimle yücelmesini idrak edebilme' },
          { kod: 'TDB.1.4.3', metin: 'Müslüman’ın hayâ ile güzelleşmesini anlayabilme' },
          { kod: 'TDB.1.4.4', metin: 'Allah’ın (cc) güzel isimlerini ayırt edebilme', esma: ['Muktedir', 'Hakîm', 'Cemîl'] },
        ],
      },
    ],
  },
  {
    id: 'oo-islam2',
    kademe: 'Ortaokul',
    seviye: 'İslam 2',
    kisaAd: 'Ortaokul İslam 2',
    tamAd: 'Ortaokul ve İmam Hatip Ortaokulu Temel Dinî Bilgiler (İslam 2)',
    programKodu: 'MEB ders kitabı · TTK 02.06.2023',
    programAdresi: 'https://tymm.meb.gov.tr/kitap/534/temel-dini-bilgiler-ders-kitabi-islam-2',
    kitapSayfasi: 'https://tymm.meb.gov.tr/kitap/534/temel-dini-bilgiler-ders-kitabi-islam-2',
    durum: 'hazir',
    uniteler: [
      {
        no: 1, ad: 'İslam ve Ahlak', saat: 16, renk: 'emerald',
        ciktilar: [
          { kod: 'TDB.2.1.1', metin: 'Allah’a (cc) Karşı Ahlaki Sorumluluklarımız' },
          { kod: 'TDB.2.1.2', metin: 'Peygamberimize (sav) ve Kur’an’a Karşı Sorumluluklarımız' },
          { kod: 'TDB.2.1.3', metin: 'Topluma Karşı Ahlaki Sorumluluklarımız' },
          { kod: 'TDB.2.1.4', metin: 'Allah’ın Güzel İsimleri: Aziz, Rahman, Selam', esma: ['Aziz', 'Rahman', 'Selam'] },
        ],
      },
      {
        no: 2, ad: 'İslam ve Temizlik', saat: 16, renk: 'teal',
        ciktilar: [
          { kod: 'TDB.2.2.1', metin: 'Temizlik İmanın Yarısıdır ve Temizlik Çeşitleri' },
          { kod: 'TDB.2.2.2', metin: 'İbadete Hazırlanıyorum' },
          { kod: 'TDB.2.2.3', metin: 'Allah’ın Güzel İsimleri: Kerim, Kuddûs, Tevvâb', esma: ['Kerim', 'Kuddûs', 'Tevvâb'] },
        ],
      },
      {
        no: 3, ad: 'İslam’ın Direği Namaz', saat: 20, renk: 'sky',
        ciktilar: [
          { kod: 'TDB.2.3.1', metin: 'Namazla İlgili Hükümler, Sehiv ve Tilavet Secdesi' },
          { kod: 'TDB.2.3.2', metin: 'Namazda Okunan Dua ve Tesbihler' },
          { kod: 'TDB.2.3.3', metin: 'Allah’ın Evleri: Mescitler' },
          { kod: 'TDB.2.3.4', metin: 'Allah’ın Güzel İsimleri: Rab, Mucîb, Gafûr, Câmi', esma: ['Rab', 'Mucîb', 'Gafûr', 'Câmi'] },
        ],
      },
      {
        no: 4, ad: 'İslam ve Günlük Hayat', saat: 20, renk: 'amber',
        ciktilar: [
          { kod: 'TDB.2.4.1', metin: 'İslam Ahlakının Özü: Edep, Hayâ ve Dostluk' },
          { kod: 'TDB.2.4.2', metin: 'Şükür ve Kul Hakkını Gözetmek' },
          { kod: 'TDB.2.4.3', metin: 'Allah’ın Güzel İsimleri: Afüv, Raûf, Şekûr', esma: ['Afüv', 'Raûf', 'Şekûr'] },
        ],
      },
    ],
  },
  {
    id: 'lise-islam1',
    kademe: 'Lise',
    seviye: 'İslam 1',
    kisaAd: 'Lise İslam 1',
    tamAd: 'Ortaöğretim Temel Dinî Bilgiler (İslam 1)',
    programKodu: 'TYMM 2026 · PID 2214',
    programAdresi: 'https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2214',
    kitapSayfasi: 'https://tymm.meb.gov.tr/kitap/531/temel-dini-bilgiler-ders-kitabi-islam-1',
    durum: 'hazir',
    uniteler: [
      {
        no: 1, ad: 'Hayatın Anlamı', saat: 14, renk: 'emerald',
        ciktilar: [
          { kod: 'TDB.1.1.1', metin: 'İnsanın değeri ve sorumluluğu konusunda temel kaynakları kullanabilme' },
          { kod: 'TDB.1.1.2', metin: 'İlkeli yaşamanın önemini idrak edebilme' },
          { kod: 'TDB.1.1.3', metin: 'Necmeddin Okyay’ın örnekliğini müşahede edebilme', sahsiyet: 'Necmeddin Okyay' },
        ],
      },
      {
        no: 2, ad: 'Birlikte Yaşamanın İlkeleri', saat: 18, renk: 'teal',
        ciktilar: [
          { kod: 'TDB.1.2.1', metin: 'Aile kurumunun önemini yapılandırabilme' },
          { kod: 'TDB.1.2.2', metin: 'Huzurlu toplumun özelliklerini çözümleyebilme' },
          { kod: 'TDB.1.2.3', metin: 'Aliya İzzetbegoviç’in örnekliğini müşahede edebilme', sahsiyet: 'Aliya İzzetbegoviç' },
        ],
      },
      {
        no: 3, ad: 'Adaletin Teminatı: İslam Hukuku', saat: 16, renk: 'sky',
        ciktilar: [
          { kod: 'TDB.1.3.1', metin: 'İslam hukukunun mahiyetini özetleyebilme' },
          { kod: 'TDB.1.3.2', metin: 'İslam hukukunun temel ilkelerini yorumlayabilme' },
          { kod: 'TDB.1.3.3', metin: 'Hz. Ömer’in örnekliğini müşahede edebilme', sahsiyet: 'Hz. Ömer' },
        ],
      },
      {
        no: 4, ad: 'Helal Kazanç ve İş Ahlakı', saat: 20, renk: 'amber',
        ciktilar: [
          { kod: 'TDB.1.4.1', metin: 'İslam ekonomisine ilişkin konuları çözümleyebilme' },
          { kod: 'TDB.1.4.2', metin: 'Ekonomik hayatı olumsuz etkileyen uygulamaları sorgulayabilme' },
          { kod: 'TDB.1.4.3', metin: 'Hz. Hatice’nin örnekliğini müşahede edebilme', sahsiyet: 'Hz. Hatice' },
        ],
      },
    ],
  },
  {
    id: 'lise-islam2',
    kademe: 'Lise',
    seviye: 'İslam 2',
    kisaAd: 'Lise İslam 2',
    tamAd: 'Ortaöğretim Temel Dinî Bilgiler (İslam 2)',
    programKodu: 'MEB ders kitabı · TTK 28.02.2024',
    programAdresi: 'https://tymm.meb.gov.tr/kitap/532/temel-dini-bilgiler-ders-kitabi-islam-2',
    kitapSayfasi: 'https://tymm.meb.gov.tr/kitap/532/temel-dini-bilgiler-ders-kitabi-islam-2',
    durum: 'hazir',
    uniteler: [
      {
        no: 1, ad: 'İman', saat: 18, renk: 'emerald',
        ciktilar: [
          { kod: 'TDB.2.1.1', metin: 'İman, İslam ve İnancın Temel Kaynakları' },
          { kod: 'TDB.2.1.2', metin: 'İmanın Mahiyeti, Şartları ve İnanç Bakımından İnsanlar' },
          { kod: 'TDB.2.1.3', metin: 'İslam İnanç Esasları' },
        ],
      },
      {
        no: 2, ad: 'Namaz', saat: 18, renk: 'teal',
        ciktilar: [
          { kod: 'TDB.2.2.1', metin: 'İnsanın Yaratılış Amacı: İbadet' },
          { kod: 'TDB.2.2.2', metin: 'Namaz Kılmanın Önemi ve Beş Vakit Namaz' },
          { kod: 'TDB.2.2.3', metin: 'Cemaatle, Cuma, Bayram, Cenaze ve Diğer Namazlar' },
        ],
      },
      {
        no: 3, ad: 'Oruç ve Zekât', saat: 18, renk: 'sky',
        ciktilar: [
          { kod: 'TDB.2.3.1', metin: 'Sabır ve İrade Eğitimi: Oruç' },
          { kod: 'TDB.2.3.2', metin: 'Malın Bereketlenmesi: Zekât' },
          { kod: 'TDB.2.3.3', metin: 'İnfak ve Sadaka' },
        ],
      },
      {
        no: 4, ad: 'Hac ve Kurban', saat: 18, renk: 'amber',
        ciktilar: [
          { kod: 'TDB.2.4.1', metin: 'Allah’ın Evinde Misafirlik: Hac' },
          { kod: 'TDB.2.4.2', metin: 'Umre ve Kurban' },
          { kod: 'TDB.2.4.3', metin: 'Cihat' },
        ],
      },
    ],
  },
];

const SECIM_ANAHTARI = 'tdb_aktif_kitap';

function aktifKitabiBul(): Kitap {
  let id: string | null = null;
  try {
    id = new URLSearchParams(window.location.search).get('kitap') || localStorage.getItem(SECIM_ANAHTARI);
  } catch {
    id = null;
  }
  return KITAPLAR.find((k) => k.id === id) || KITAPLAR[0];
}

/** Sayfa açılırken seçilen kitap. Kitap değişince sayfa yeniden yüklenir. */
export const AKTIF_KITAP: Kitap = aktifKitabiBul();

export function kitapDegistir(id: KitapId) {
  localStorage.setItem(SECIM_ANAHTARI, id);
  const url = new URL(window.location.href);
  url.searchParams.delete('kitap');
  window.location.replace(url.toString());
}

/**
 * Tarayıcı deposu anahtarı. İlk kitap (oo-islam1) eski uygulamanın anahtarlarını aynen kullanır
 * ki eski kullanıcının verisi kaybolmasın; diğer kitaplar kendi ön ekini alır.
 */
export function depoAnahtari(ad: string): string {
  return AKTIF_KITAP.id === 'oo-islam1' ? `din_atolyesi_${ad}` : `din_atolyesi_${AKTIF_KITAP.id}_${ad}`;
}

/**
 * Firestore belge kimliği. Kurallar yalnız [a-zA-Z0-9_-] kabul eder; konu kimliğindeki nokta ("1.1")
 * eski uygulamada kayıtları reddettiriyordu. Nokta tireye çevrilir ve kitap kimliği eklenir.
 */
export function etkinlikKimligi(uid: string, konuId: string): string {
  return `${uid}_${AKTIF_KITAP.id}_${konuId.replace(/\./g, '-')}`;
}
