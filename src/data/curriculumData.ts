import { Unit, SubTopic } from '../types';
import { unit1 } from './units/unit1';
import { unit2 } from './units/unit2';
import { unit3 } from './units/unit3';
import { unit4 } from './units/unit4';
import { allEnrichmentData } from './enrichment';
import { extraContentByTopicId } from './extraDialoguesAndTf';
import { AKTIF_KITAP, Kitap, UnitePlani, OgrenmeCiktisi } from './kitaplar';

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
const ekDosyalari = import.meta.glob<KonuEki>('./ek-oo-islam1/*.json', { eager: true, import: 'default' });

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

function kitapUniteleri(k: Kitap): Unit[] {
  if (k.id === 'oo-islam1') {
    return [unit1, unit2, unit3, unit4].map((u) => ({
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
const konuDosyalari = import.meta.glob<Partial<SubTopic>>('./books/*/*.json', { eager: true, import: 'default' });

function icerikBagla(k: Kitap, iskelet: SubTopic): SubTopic {
  const icerik = konuDosyalari[`./books/${k.id}/${iskelet.id}.json`];
  if (!icerik) return iskelet;
  // Kimlik, numara ve kazanım kodu her zaman plandan gelir.
  const { id, unitId, number, ciktiKodu } = iskelet;
  return { ...iskelet, ...icerik, id, unitId, number, ciktiKodu, taslak: false };
}

export const allUnits: Unit[] = kitapUniteleri(AKTIF_KITAP);

export function getAllSubTopics(): SubTopic[] {
  return allUnits.flatMap((u) => u.subTopics);
}

export function getSubTopicById(id: string): SubTopic | undefined {
  return getAllSubTopics().find((t) => t.id === id);
}

export function getUnitBySubTopicId(subTopicId: string): Unit | undefined {
  return allUnits.find((u) => u.subTopics.some((t) => t.id === subTopicId));
}
