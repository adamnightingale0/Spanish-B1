import type { TenseGuideEntry, DrillItem, UnitPack, FocusPack, GrammarPoint, ExamProfile, WhyId, VocabCard, ReadingTask, ListeningTask, WritingTask, TargetedPack, PhrasePack } from './schema';
import targetedData from '../../content/targeted/dirigido.json';
import phraseData from '../../content/phrases/correo.json';
import gpData from '../../content/grammar-points.json';
import focusData from '../../content/focus/past-tenses.json';
import usb1 from '../../content/exam-profiles/us-b1.json';
import manifest from '../../content/manifest.json';
import tenseGuideData from '../../content/tenses/guide.json';
import tensePracticeData from '../../content/tenses/practice.json';
import ortografiaData from '../../content/ortografia/ortografia.json';

// All unit packs are bundled into the JS, so they are precached with the app and work offline.
const unitModules = import.meta.glob('../../content/units/*.json', { eager: true, import: 'default' });

export const CONTENT_VERSION = manifest.version;
export const grammarPoints = gpData as unknown as GrammarPoint[];
export const gpById = new Map(grammarPoints.map((g) => [g.id, g]));
export const focus = focusData as unknown as FocusPack;
export const examProfile = usb1 as unknown as ExamProfile;

export const units: UnitPack[] = Object.values(unitModules as Record<string, UnitPack>).sort(
  (a, b) => (a.unit || 99) - (b.unit || 99)
);
export const unitByNumber = new Map(units.map((u) => [u.unit, u]));

const vocabModules = import.meta.glob('../../content/vocab/*.json', { eager: true, import: 'default' });
export const vocabCards: VocabCard[] = Object.values(vocabModules as Record<string, { cards: VocabCard[] }>)
  .flatMap((p) => p.cards)
  .sort((a, b) => a.unit - b.unit);
export const cardById = new Map(vocabCards.map((c) => [c.id, c]));

export const tenseGuide = tenseGuideData as unknown as TenseGuideEntry[];
export const tenseItems = (tensePracticeData as unknown as { items: DrillItem[] }).items;
/** Spelling items (grammar points orto-*), each tagged with the unit whose spelling point it practises. */
export const ortografiaItems = (ortografiaData as unknown as { items: DrillItem[] }).items;
export const isOrtografia = (i: { grammarPoint: string }) => i.grammarPoint.startsWith('orto-');
export const ortografiaPoints = grammarPoints.filter((g) => g.id.startsWith('orto-'));
export const allItems: DrillItem[] = [...focus.items, ...units.flatMap((u) => u.items), ...tenseItems, ...ortografiaItems];
/**
 * Entreno dirigido (targeted daily drills). These items are kept OUT of allItems, so the general daily session,
 * Practicar filters and the placement check never serve them; only the targeted section does.
 */
export const targeted = targetedData as unknown as TargetedPack;
export const targetedItems = targeted.items;
export const isTargetedId = (id: string) => id.startsWith('tg-');
/** The email phrase bank (flashcards). */
export const phraseBank = phraseData as unknown as PhrasePack;
export const itemById = new Map([...allItems, ...targetedItems].map((i) => [i.id, i]));

export const PAST_POINTS = new Set(['past-review', 'pluscuamperfecto', 'past-combined']);
export const isFocusItem = (i: DrillItem) => PAST_POINTS.has(i.grammarPoint);

export const unitLabel = (n: number) => (n === 0 ? 'Programa' : `Unidad ${n}`);

export const WHY_LABELS: Record<WhyId, { es: string; en: string }> = {
  'time-marker-open': { es: 'Periodo abierto / experiencia', en: 'hoy, este año, ya, alguna vez' },
  'time-marker-closed': { es: 'Periodo cerrado', en: 'ayer, en 2019, hace dos años' },
  'completed-action': { es: 'Acción terminada', en: 'an event that moves the story on' },
  'background-description': { es: 'Descripción / contexto', en: 'scene, circumstances, states' },
  habit: { es: 'Hábito', en: 'repeated past action' },
  'interrupted-action': { es: 'Acción en curso', en: 'in progress when something happened' },
  'prior-past': { es: 'Anterior a otro pasado', en: 'pluscuamperfecto' }
};

export const TYPE_LABELS: Record<DrillItem['type'], string> = {
  gap: 'Completar',
  choice: 'Elegir',
  conjugate: 'Conjugar',
  transform: 'Transformar',
  cloze: 'Historia (cloze)',
  error: 'Encontrar el error',
  order: 'Ordenar',
  match: 'Relacionar',
  produce: 'Frase propia'
};

export function bookRefFor(item: DrillItem): { page: number; masEjercicios?: number; masGramatica?: number; ejercicios?: string } | undefined {
  return gpById.get(item.grammarPoint)?.bookRef ?? unitByNumber.get(item.unit)?.bookRef;
}

const readingModules = import.meta.glob('../../content/reading/*.json', { eager: true, import: 'default' });
const listeningModules = import.meta.glob('../../content/listening/*.json', { eager: true, import: 'default' });
const allReading = Object.values(readingModules as Record<string, ReadingTask>).sort((a, b) => a.id.localeCompare(b.id));
const allListening = Object.values(listeningModules as Record<string, ListeningTask>).sort((a, b) => a.id.localeCompare(b.id));
/** Practice tasks. Tasks with a mockSet are held back for the full written mock, so its texts are always new. */
export const readingTasks = allReading.filter((t) => !t.mockSet);
export const listeningTasks = allListening.filter((t) => !t.mockSet);
export const skillTaskById = new Map<string, ReadingTask | ListeningTask>([...allReading, ...allListening].map((t) => [t.id, t]));
/** Mock-exam sets (1, 2, 3…), each with one task of every reading and listening format. */
export const mockSets = [...new Set([...allReading, ...allListening].map((t) => t.mockSet).filter((n): n is number => n !== undefined))].sort((a, b) => a - b);
/** The tasks of one mock set for a paper, in exam order (task 1, 2, 3). */
export function mockPaper(set: number, skill: 'reading' | 'listening'): (ReadingTask | ListeningTask)[] {
  const pool: (ReadingTask | ListeningTask)[] = skill === 'reading' ? allReading : allListening;
  const formats: readonly string[] = skill === 'reading' ? READING_FORMATS : LISTENING_FORMATS;
  return formats.map((f) => pool.find((t) => t.mockSet === set && t.taskFormat === f)).filter((t): t is ReadingTask | ListeningTask => !!t);
}

export const FORMAT_LABELS: Record<string, { title: string; short: string; minutes: number; items: number }> = {
  'read-mcq': { title: 'Tarea 1 · Artículo con preguntas', short: 'Selección múltiple', minutes: 20, items: 7 },
  'read-match': { title: 'Tarea 2 · Textos breves y perfiles', short: 'Relacionar', minutes: 20, items: 8 },
  'read-insert': { title: 'Tarea 3 · Completar con fragmentos', short: 'Fragmentos', minutes: 20, items: 7 },
  'listen-reply': { title: 'Tarea 1 · Monólogos breves', short: 'Reacciones', minutes: 8, items: 6 },
  'listen-speakers': { title: 'Tarea 2 · Conversación entre amigos', short: '¿Quién lo dice?', minutes: 10, items: 7 },
  'listen-interview': { title: 'Tarea 3 · Entrevista de radio', short: 'Entrevista', minutes: 12, items: 7 },
  'write-compulsory': { title: 'Tarea 1 · Texto obligatorio', short: 'Tarea 1 (obligatoria)', minutes: 35, items: 1 },
  'write-choice': { title: 'Tarea 2 · Texto a elegir', short: 'Tarea 2 (a elegir)', minutes: 35, items: 1 }
};
const writingModules = import.meta.glob('../../content/writing/*.json', { eager: true, import: 'default' });
export const writingTasks = Object.values(writingModules as Record<string, WritingTask>).sort((a, b) => a.id.localeCompare(b.id));
export const writingById = new Map(writingTasks.map((t) => [t.id, t]));
/** Exam-style sets: Task 1 (compulsory) + two Task 2 options. */
export const writingSets = [...new Set(writingTasks.map((t) => t.set).filter((s): s is number => s !== undefined))]
  .sort((a, b) => a - b)
  .map((set) => ({ set, t1: writingTasks.find((t) => t.set === set && t.examTask === 1)!, t2: writingTasks.filter((t) => t.set === set && t.examTask === 2) }));

export const READING_FORMATS = ['read-mcq', 'read-match', 'read-insert'] as const;
export const LISTENING_FORMATS = ['listen-reply', 'listen-speakers', 'listen-interview'] as const;
