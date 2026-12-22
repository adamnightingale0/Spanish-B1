import { useApp, navigate } from '../state';
import { Header, MasteryBar } from '../components/common';
import { targeted } from '../lib/content';
import { masteryBySubPoint, daysUntil } from '../lib/stats';
import {
  PLAN,
  TRACK_A,
  TRACK_B,
  buildTargetedSession,
  buildSubPointDrill,
  doneToday,
  errorStatus,
  estimatedMinutes,
  misStates,
  dueReviews,
  storyPool
} from '../lib/targeted';

const STATUS_ICON = { pendiente: '○', 'en progreso': '◐', superado: '●' } as const;

/** #/dirigido — Entreno dirigido: today's session, the 4-week plan, mastery per sub-point and the email's errors. */
export function TargetedPage() {
  const app = useApp();
  const { settings, attempts } = app;
  const spec = buildTargetedSession(attempts, settings);
  const done = doneToday(settings);
  const sub = masteryBySubPoint(attempts);
  const days = daysUntil(settings.examDate);
  const mis = misStates(attempts);
  const retired = [...mis.values()].filter((m) => m.retired).length;
  const due = dueReviews(attempts).length;
  const after = days < 0 && !settings.targetedAfterExam;

  const subRow = (s: (typeof TRACK_A)[number]) => (
    <div class="row" style={{ padding: '6px 0' }}>
      <div class="grow">
        <MasteryBar m={sub.get(s.id)} label={s.title} />
      </div>
      <button
        class="btn-small"
        aria-label={`Practicar ${s.title}`}
        disabled={s.id === 'pas-historias' && !storyPool().length}
        onClick={() => app.startSession(buildSubPointDrill(s.id, attempts), 'dirigido')}
      >
        ▶
      </button>
    </div>
  );

  return (
    <div class="screen">
      <Header title="🎯 Entreno dirigido" back="practice" />
      <p class="small muted">
        Ejercicios extra, aparte de la sesión de hoy, sobre los dos puntos de tu correo a Nuria: los pasados (indefinido / imperfecto / perfecto) y el
        subjuntivo de los consejos.
      </p>

      <div class={`card ${done ? '' : 'highlight'}`}>
        <div class="row spread">
          <b>{spec.phase.label}</b>
          {done ? <span class="pill">✓ hecho hoy</span> : <span class="pill accent">~{estimatedMinutes(spec.items)} min</span>}
        </div>
        <p class="small">{spec.phase.note}</p>
        <p class="tiny muted">
          Tus frases {spec.counts.mis} · Pasados {spec.counts.a} · Consejos {spec.counts.b}
          {spec.counts.produce ? ' · 1 frase propia' : ''}
          {due ? ` · ${due} repasos pendientes` : ''}
        </p>
        {after && <p class="small warn-line">El examen ya pasó: el entreno diario está desactivado. Puedes activarlo en Ajustes.</p>}
        <button class="btn-primary btn-block" disabled={!spec.items.length} onClick={() => app.startSession(spec, 'dirigido')}>
          {done ? 'Otra ronda' : '▶ Empezar'}
        </button>
      </div>

      <h2>Plan hasta el examen</h2>
      <div class="card">
        {PLAN.filter((p) => p.id !== 'despues' || settings.targetedAfterExam).map((p) => (
          <div class="row spread small" style={{ padding: '4px 0', fontWeight: p.id === spec.phase.id ? 700 : 400 }}>
            <span>
              {p.id === spec.phase.id ? '▶ ' : ''}
              {p.label}
            </span>
            <span class="muted tiny">{p.a + p.b ? `${p.a} pasados · ${p.b} consejos` : 'calentamiento'}</span>
          </div>
        ))}
        {settings.targetedMix !== 'auto' && <p class="tiny muted">Ajustes: mezcla fija «{settings.targetedMix}».</p>}
      </div>

      <h2>A · Los pasados</h2>
      <div class="card">{TRACK_A.map(subRow)}</div>

      <h2>B · Subjuntivo y consejos</h2>
      <div class="card">{TRACK_B.map(subRow)}</div>

      <h2>Tus frases y frase propia</h2>
      <div class="card">
        {targeted.subPoints
          .filter((s) => s.track === 'mis' || s.track === 'prod')
          .map((s) => subRow(s))}
        <p class="tiny muted">
          Tus frases: {retired}/{mis.size} superadas (bien en 3 días distintos; después salen una vez por semana).
        </p>
      </div>

      <h2>Los errores de tu correo</h2>
      <div class="card">
        {targeted.sourceErrors.map((e) => {
          const st = errorStatus(e.id, attempts);
          return (
            <div style={{ padding: '6px 0', borderBottom: '1px solid var(--line, #0001)' }}>
              <div class="row spread small">
                <span>
                  <s class="muted">{e.wrote}</s>
                </span>
                <span class="pill" title={st.status}>
                  {STATUS_ICON[st.status]} {st.status}
                </span>
              </div>
              <div class="small">
                → <b>{e.correct}</b>
              </div>
              <details class="small">
                <summary class="muted">{e.why} · ¿por qué?</summary>
                <p class="small">{e.explain}</p>
              </details>
            </div>
          );
        })}
        <p class="tiny muted">«Superado»: al menos el 80 % de los últimos 5 intentos bien, y tu propia frase bien la última vez.</p>
      </div>

      <button class="btn-block" onClick={() => navigate('frases')} style={{ marginTop: 12 }}>
        📝 Banco de frases del correo
      </button>
    </div>
  );
}
