import { Unit, SubTopic, EnrichmentSection } from '../types';
import { AKTIF_KITAP, Kitap, UnitePlani, OgrenmeCiktisi } from './kitaplar';

// İçerik dosyaları yalnız gerektiğinde indirilir (bkz. icerikYukle).
let extraContentByTopicId: typeof import('./extraDialoguesAndTf').extraContentByTopicId = {};
let allEnrichmentData: Record<string, EnrichmentSection> = {};
let ekDosyalari: Record<string, KonuEki> = {};
let konuDosyalari: Record<string, Partial<SubTopic>> = {};

function hydrateTopic(topic: SubTopic): SubTopic {
  const extra = extraContentByTopicId[topic.id];
  const enrichment = allEnrichmentData[topic.id];

  // Merge extra dialogues up to 10
  let dialogues = [...topic.section2.dialogues];
  if (extra && extra.dialogues) {
    const existingIds = new Set(dialogues.map((d) => d.id));
    for (const d of extra.dialogues) {
      if (!existingIds.has(d.id)) {
        dialogues.push(d);
        existingIds.add(d.id);
      }
    }
  }

  // Merge extra true/false questions up to 10
  let tfQuestions = [...topic.section3.questions];
  if (extra && extra.tfQuestions) {
    const existingIds = new Set(tfQuestions.map((q) => q.id));
    for (const q of extra.tfQuestions) {
      if (!existingIds.has(q.id)) {
        tfQuestions.push(q);
        existingIds.add(q.id);
      }
    }
  }

  return {
    ...topic,
    enrichment: enrichment || topic.enrichment,
    section2: {
      ...topic.section2,
      dialogues,
    },
    section3: {
      ...topic.section3,
      questions: tfQuestions,
    },
  };
}

// ---- İçeriği henüz hazırlanmamış kitaplar için plandan iskelet konu üretimi ----

function konuBasligi(c: OgrenmeCiktisi): string {
  if (c.esma) return `Allah’ın Güzel İsimleri: ${c.esma.join(', ')}`;
  if (c.sahsiyet) return `Örnek Şahsiyet: ${c.sahsiyet}`;
  return c.metin;
}

function taslakKonu(u: UnitePlani, c: OgrenmeCiktisi, sira: number): SubTopic {
  const no = `${u.no}.${sira}`;
  return {
    id: no,
    unitId: u.no,
    number: no,
    title: konuBasligi(c),
    summary: `${c.kod} — ${c.metin}. Bu konunun içeriği hazırlanıyor.`,
    keyConcepts: c.esma || (c.sahsiyet ? [c.sahsiyet] : []),
    taslak: true,
    ciktiKodu: c.kod,
    section1: {
      leadIn: `Bu konu (${c.kod}) için keşif anlatımı, temsilî hikâye, ayet ve hadisler hazırlanıyor.`,
      natureAnalogy: {
        title: 'Hazırlanıyor',
        story: `Öğrenme çıktısı: ${c.metin}.`,
        lesson: 'İçerik, ders kitabı ve öğretim programıyla karşılaştırılıp denetlendikten sonra eklenecek.',
      },
      mainExplanation: [],
      verses: [],
      hadiths: [],
      reflectiveQuestions: [],
    },
    section2: { dialogues: [] },
    section3: { questions: [] },
    section4: { questions: [] },
  };
}

function taslakUnite(k: Kitap, u: UnitePlani): Unit {
  return {
    id: u.no,
    title: `${u.no}. ÜNİTE: ${u.ad.toLocaleUpperCase('tr-TR')}`,
    badge: `${u.saat} ders saati`,
    color: u.renk,
    description: u.ciktilar.map((c) => c.kod).join(' · '),
    subTopics: u.ciktilar.map((c, i) => taslakKonu(u, c, i + 1)),
  };
}

// Ortaokul İslam 1 için ders kitabıyla karşılaştırmada eksik çıkan bilgi, ayet ve hadisler.
type KonuEki = Pick<SubTopic['section1'], 'mainExplanation' | 'verses' | 'hadiths'>;
const ekYukleyicileri = import.meta.glob<KonuEki>('./ek-oo-islam1/*.json', { import: 'default' });

function ekle(topic: SubTopic): SubTopic {
  const ek = ekDosyalari[`./ek-oo-islam1/${topic.number}.json`];
  if (!ek) return topic;
  const s = topic.section1;
  return {
    ...topic,
    section1: {
      ...s,
      mainExplanation: [...s.mainExplanation, ...ek.mainExplanation],
      verses: [...s.verses, ...ek.verses],
      hadiths: [...s.hadiths, ...ek.hadiths],
    },
  };
}

function kitapUniteleri(k: Kitap, hazirUniteler: Unit[]): Unit[] {
  if (k.id === 'oo-islam1') {
    return hazirUniteler.map((u) => ({
      ...u,
      subTopics: u.subTopics.map((t, i) => ({
        ...ekle(hydrateTopic(t)),
        ciktiKodu: k.uniteler[u.id - 1]?.ciktilar[i]?.kod,
      })),
    }));
  }
  // Yeni kitaplar: books/<kitapId>/<konuNo>.json varsa o içerik, yoksa plan iskeleti gösterilir.
  return k.uniteler.map((u) => {
    const unite = taslakUnite(k, u);
    return { ...unite, subTopics: unite.subTopics.map((t) => icerikBagla(k, t)) };
  });
}

/** Denetlenmiş konu dosyaları (scripts/denetle.mjs ile kontrol edilir). */
const konuYukleyicileri = import.meta.glob<Partial<SubTopic>>('./books/*/*.json', { import: 'default' });

async function hepsiniYukle<T>(yukleyiciler: Record<string, () => Promise<T>>, onek: string) {
  const girdiler = Object.entries(yukleyiciler).filter(([yol]) => yol.startsWith(onek));
  return Object.fromEntries(await Promise.all(girdiler.map(async ([yol, yukle]) => [yol, await yukle()] as const)));
}

/** Seçili kitabın içeriğini indirir. Uygulama çizilmeden önce bir kez çağrılır (main.tsx). */
export async function icerikYukle(): Promise<void> {
  let hazirUniteler: Unit[] = [];
  if (AKTIF_KITAP.id === 'oo-islam1') {
    const [u1, u2, u3, u4, zengin, ek, ekler] = await Promise.all([
      import('./units/unit1'),
      import('./units/unit2'),
      import('./units/unit3'),
      import('./units/unit4'),
      import('./enrichment'),
      import('./extraDialoguesAndTf'),
      hepsiniYukle(ekYukleyicileri, './ek-oo-islam1/'),
    ]);
    hazirUniteler = [u1.unit1, u2.unit2, u3.unit3, u4.unit4];
    allEnrichmentData = zengin.allEnrichmentData;
    extraContentByTopicId = ek.extraContentByTopicId;
    ekDosyalari = ekler;
  } else {
    konuDosyalari = await hepsiniYukle(konuYukleyicileri, `./books/${AKTIF_KITAP.id}/`);
  }
  allUnits = kitapUniteleri(AKTIF_KITAP, hazirUniteler);
}

function icerikBagla(k: Kitap, iskelet: SubTopic): SubTopic {
  const icerik = konuDosyalari[`./books/${k.id}/${iskelet.id}.json`];
  if (!icerik) return iskelet;
  // Kimlik, numara ve kazanım kodu her zaman plandan gelir.
  const { id, unitId, number, ciktiKodu } = iskelet;
  return { ...iskelet, ...icerik, id, unitId, number, ciktiKodu, taslak: false };
}

export let allUnits: Unit[] = [];

export function getAllSubTopics(): SubTopic[] {
  return allUnits.flatMap((u) => u.subTopics);
}

export function getSubTopicById(id: string): SubTopic | undefined {
  return getAllSubTopics().find((t) => t.id === id);
}

export function getUnitBySubTopicId(subTopicId: string): Unit | undefined {
  return allUnits.find((u) => u.subTopics.some((t) => t.id === subTopicId));
}
