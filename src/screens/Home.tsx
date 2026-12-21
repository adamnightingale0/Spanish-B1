import { useApp, navigate } from '../state';
import { buildTodaySession, focusLabel, focusMasteryValue, focusPool, buildDrill, masteryByPoint, masteryBySubPoint } from '../lib/session';
import { daysUntil, streak, todayCount, lastByItem } from '../lib/stats';
import { focus, gpById, allItems, vocabCards, itemById } from '../lib/content';
import { buildQueue } from '../lib/srs';
import { buildPlacement } from '../lib/placement';
import { suggestTask, skillsAtRisk, checkDue, SKILL_SHORT } from '../lib/skills';
import { MasteryBar } from '../components/common';
import { buildTargetedSession, doneToday, estimatedMinutes } from '../lib/targeted';
import { isTargetedId } from '../lib/content';
import { platform, INSTALL_HINT } from '../lib/platform';

const isStandalone = () =>
  (navigator as Navigator & { standalone?: boolean }).standalone === true || matchMedia('(display-mode: standalone)').matches;

export function Home() {
  const app = useApp();
  const { settings, attempts } = app;
  const days = daysUntil(settings.examDate);
  const lastItems = lastByItem(attempts);
  const vq = buildQueue(vocabCards, app.srs);
  const vocabAvailable = vq.due.length + vq.fresh.length;
  const toReview = [...lastItems.entries()].filter(([id, a]) => !a.correct && itemById.has(id) && !isTargetedId(id)).length;
  const focusM = focusMasteryValue(attempts, settings.focus);
  const subM = masteryBySubPoint(attempts);
  const gpM = masteryByPoint(attempts);
  const atRisk = [...gpM.entries()].filter(([id, m]) => gpById.has(id)).filter(([, m]) => m.accuracy !== null && m.accuracy < 0.7).sort((a, b) => a[1].accuracy! - b[1].accuracy!).slice(0, 3);
  const backupDue = attempts.length > 0 && Date.now() - (settings.lastBackup ?? settings.firstRun) > 14 * 864e5;
  const examDateLabel = new Date(settings.examDate + 'T00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div class="screen">
      <div class="row spread">
        <h1>{settings.name.trim() ? `¡Hola, ${settings.name.trim()}!` : '¡Hola!'}</h1>
        <a class="btn btn-ghost" href="#/settings" aria-label="Ajustes">⚙︎</a>
      </div>
      <p class="muted">
        {days > 0 ? (
          <>
            Faltan <b style={{ color: 'var(--accent)' }}>{days} días</b> para el examen escrito ({examDateLabel}).
          </>
        ) : days === 0 ? (
          <b>¡Hoy es el examen! ¡Mucha suerte!</b>
        ) : (
          <>El examen fue el {examDateLabel}. Cambia la fecha en Ajustes.</>
        )}
      </p>

      {!settings.placementDone && (
        <div class="card highlight">
          <b>Prueba de nivel (15 min)</b>
          <p class="small muted">Unas 40 preguntas de todas las unidades. Así la app sabe desde el primer día qué puntos necesitas practicar más.</p>
          <button class="btn-primary btn-block" onClick={() => app.startSession({ title: 'Prueba de nivel', items: buildPlacement(), kind: 'placement' }, 'progress')}>
            Empezar la prueba de nivel
          </button>
        </div>
      )}

      {(() => {
        const due = checkDue(app.exams);
        if (!due || !settings.placementDone) return null;
        return due === 'mock' ? (
          <div class="card highlight tap" onClick={() => navigate('mock')}>
            <b>⏱ Toca simulacro escrito completo</b>
            <p class="small muted">Desde mediados de diciembre: un simulacro completo cronometrado cada dos semanas (unas 3 horas).</p>
          </div>
        ) : (
          <div class="card highlight tap" onClick={() => navigate('weekly')}>
            <b>📈 Control semanal (15 min)</b>
            <p class="small muted">Una lectura y una audición para actualizar tus estimaciones y ver tu evolución.</p>
          </div>
        );
      })()}

      {skillsAtRisk(app.skills).map((r) => (
        <div class="banner">
          ⚠︎ <b>{SKILL_SHORT[r.skill]}: {Math.round(r.pct * 100)} %</b> — por debajo del 60 % de seguridad. Una sola destreza bajo el 50 % suspende todo el
          escrito.{' '}
          <a href={`#/${r.skill}`}>Practicar</a>
        </div>
      ))}

      {!isStandalone() && (
        <div class="banner">
          <b>Instala la app</b> para que funcione sin conexión y el navegador no borre tu progreso: {INSTALL_HINT[platform()]}
        </div>
      )}
      {backupDue && (
        <div class="banner">
          Han pasado más de 14 días desde tu última copia de seguridad. <a href="#/settings">Exportar progreso</a>
        </div>
      )}

      <div class="row" style={{ margin: '12px 0' }}>
        <div class="stat">
          <b>{streak(attempts)}</b>
          <span>días de racha</span>
        </div>
        <div class="stat">
          <b>{todayCount(attempts)}</b>
          <span>respuestas hoy</span>
        </div>
        <div class="stat tap" onClick={() => navigate('vocab')}>
          <b>{vq.dueCount}</b>
          <span>tarjetas para hoy</span>
        </div>
      </div>

      <button class="btn-primary btn-big" onClick={() => app.startSession(buildTodaySession(attempts, settings, Date.now(), vocabAvailable), 'home')}>
        ▶ Sesión de hoy · {settings.sessionMinutes} min
      </button>
      <p class="tiny muted" style={{ textAlign: 'center' }}>
        Vocabulario + foco + puntos débiles + repaso equilibrado de todas las unidades{toReview ? ` · ${toReview} fallos pendientes` : ''}
      </p>

      {(days >= 0 || settings.targetedAfterExam) && <TargetedCard />}

      {settings.focus !== 'none' && (
        <div class="card highlight">
          <div class="row spread">
            <b>🎯 Foco: {focusLabel(settings.focus)}</b>
            <span class="pill accent">{focusM === null ? 'sin datos' : `${Math.round(focusM * 100)} %`}</span>
          </div>
          <p class="small muted">Ocupa al menos el 25 % de cada sesión diaria hasta superar el 80 %.</p>
          {settings.focus === 'past-tenses' && (
            <div class="stack" style={{ margin: '10px 0' }}>
              {focus.subPoints.map((s) => (
                <MasteryBar m={subM.get(s.id)} label={s.title} />
              ))}
            </div>
          )}
          <div class="row">
            <button
              class="grow"
              onClick={() => app.startSession({ title: focusLabel(settings.focus), items: buildDrill(focusPool(settings.focus), attempts, 20) }, 'home')}
            >
              Practicar foco
            </button>
            {settings.focus === 'past-tenses' && (
              <button class="grow" onClick={() => navigate('sorter')}>
                Marcadores
              </button>
            )}
          </div>
        </div>
      )}

      {(() => {
        const t = suggestTask(app.skills);
        if (!t) return null;
        return (
          <div class="card tap" onClick={() => navigate(t.route)}>
            <div class="row spread">
              <b>{t.label}</b>
              <span class="pill">{t.minutes} min</span>
            </div>
            <p class="small">{t.title}</p>
            <p class="tiny muted">Elegida según tu destreza más débil.</p>
          </div>
        );
      })()}

      {atRisk.length > 0 && (
        <>
          <h2>⚠︎ En riesgo (menos del 70 %)</h2>
          {atRisk.map(([id, m]) => (
            <div
              class="card tap"
              onClick={() =>
                app.startSession({ title: gpById.get(id)?.title ?? id, items: buildDrill(allItems.filter((i) => i.grammarPoint === id), attempts, 12) }, 'home')
              }
            >
              <MasteryBar m={m} label={gpById.get(id)?.title ?? id} />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

/** Entreno dirigido: today's phase of the 4-week plan and a Start button (the full page is #/dirigido). */
function TargetedCard() {
  const app = useApp();
  const { settings, attempts } = app;
  const spec = buildTargetedSession(attempts, settings);
  const done = doneToday(settings);
  const c = spec.counts;
  return (
    <div class={`card ${done ? '' : 'highlight'}`}>
      <div class="row spread">
        <b class="tap" onClick={() => navigate('dirigido')}>🎯 Entreno dirigido</b>
        {done ? <span class="pill">✓ hecho hoy</span> : <span class="pill accent">~{estimatedMinutes(spec.items)} min</span>}
      </div>
      <p class="small">{spec.phase.label}</p>
      <p class="tiny muted">
        Tus frases {c.mis} · Pasados {c.a} · Consejos {c.b}
        {c.produce ? ' · 1 frase propia' : ''}
        {c.review ? ` · ${c.review} repasos` : ''}
      </p>
      <div class="row">
        <button class={`grow ${done ? '' : 'btn-primary'}`} disabled={!spec.items.length} onClick={() => app.startSession(spec, 'home')}>
          {done ? 'Otra ronda' : '▶ Empezar'}
        </button>
        <button class="grow" onClick={() => navigate('dirigido')}>
          Ver plan
        </button>
      </div>
    </div>
  );
}
