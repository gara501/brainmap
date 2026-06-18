import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { testIndividuacion } from './data/individuacion.js'

const LIKERT_OPTIONS = [
  { value: 1, label: 'Totalmente en desacuerdo' },
  { value: 2, label: 'En desacuerdo' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'De acuerdo' },
  { value: 5, label: 'Totalmente de acuerdo' },
]

const PHASE_ORDER = ['Persona', 'Sombra', 'Anima_Animus', 'Self']
const PHASE_LABELS = {
  Persona: 'Persona',
  Sombra: 'Sombra',
  Anima_Animus: 'Ánima / Ánimus',
  Self: 'Sí-Mismo',
}

const DIAGNOSTIC_BY_PHASE = {
  Persona: 'Predominio_Persona',
  Sombra: 'Predominio_Sombra',
  Anima_Animus: 'Predominio_Anima_Animus',
  Self: 'Predominio_Self',
}

function repairMojibake(value) {
  if (Array.isArray(value)) return value.map(repairMojibake)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, repairMojibake(item)]))
  }
  if (typeof value !== 'string' || !/[ÃƒÃ‚]/.test(value)) return value

  const bytes = Uint8Array.from([...value].map((character) => character.charCodeAt(0) & 255))
  return new TextDecoder('utf-8').decode(bytes)
}

function createEmptyPhaseScores() {
  return Object.fromEntries(PHASE_ORDER.map((phase) => [phase, 0]))
}

function calculateIndividuationResult(testData, answers) {
  const scores = createEmptyPhaseScores()

  testData.cuestionario.forEach((question) => {
    scores[question.fase] += answers[question.id] ?? 0
  })

  const dominantPhase = PHASE_ORDER.reduce((topPhase, phase) => {
    if (scores[phase] > scores[topPhase]) return phase
    return topPhase
  }, PHASE_ORDER[0])

  const phaseIndex = PHASE_ORDER.indexOf(dominantPhase)
  const accumulatedScore = PHASE_ORDER.slice(0, phaseIndex + 1).reduce((total, phase) => total + scores[phase], 0)
  const diagnostic = testData.diagnosticos[DIAGNOSTIC_BY_PHASE[dominantPhase]]

  return {
    scores,
    dominantPhase,
    accumulatedScore,
    diagnostic,
  }
}

function IndividuationQuestion({ question, value, onAnswer }) {
  return (
    <fieldset className="individuation-test-question">
      <legend>
        <span>{String(question.id).padStart(2, '0')}</span>
        {question.afirmacion}
      </legend>
      <div className="individuation-test-likert">
        {LIKERT_OPTIONS.map((option) => (
          <label key={option.value} title={option.label}>
            <input
              type="radio"
              name={`individuation-${question.id}`}
              value={option.value}
              checked={value === option.value}
              onChange={() => onAnswer(question.id, option.value)}
            />
            <span>{option.value}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function IndividuationPhaseScores({ scores }) {
  return (
    <div className="individuation-test-score-grid" aria-label="Puntajes por fase">
      {PHASE_ORDER.map((phase) => (
        <div key={phase} className="individuation-test-score-card">
          <div>
            <span>{PHASE_LABELS[phase]}</span>
            <strong>{scores[phase]}/20</strong>
          </div>
          <div className="individuation-test-score-track">
            <span style={{ width: `${(scores[phase] / 20) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

function IndividuationPath({ scores, activePhase }) {
  return (
    <div className="individuation-path" aria-label="Camino de individuación">
      {PHASE_ORDER.map((phase, index) => (
        <article key={phase} className={phase === activePhase ? 'is-active' : undefined}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h3>{PHASE_LABELS[phase]}</h3>
          <strong>{scores[phase]}/20</strong>
        </article>
      ))}
    </div>
  )
}

export default function IndividuationTestPage() {
  const testData = useMemo(() => repairMojibake(testIndividuacion[0]), [])
  const [answers, setAnswers] = useState({})
  const [activePage, setActivePage] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const resultRef = useRef(null)
  const pendingAutoAdvancePageRef = useRef(null)
  const questionsPerPage = 4
  const pageCount = Math.ceil(testData.cuestionario.length / questionsPerPage)
  const visibleQuestions = testData.cuestionario.slice(
    activePage * questionsPerPage,
    activePage * questionsPerPage + questionsPerPage,
  )
  const answeredCount = testData.cuestionario.filter((question) => answers[question.id] !== undefined).length
  const progress = (answeredCount / testData.cuestionario.length) * 100
  const liveScores = useMemo(() => calculateIndividuationResult(testData, answers).scores, [answers, testData])
  const canFinish = testData.cuestionario.every((question) => answers[question.id] !== undefined)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!result) return
    resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [result])

  useEffect(() => {
    const pendingPage = pendingAutoAdvancePageRef.current
    if (pendingPage === null || pendingPage !== activePage || activePage >= pageCount - 1) return undefined

    const pageQuestions = testData.cuestionario.slice(
      activePage * questionsPerPage,
      activePage * questionsPerPage + questionsPerPage,
    )
    const isPageComplete = pageQuestions.every((question) => answers[question.id] !== undefined)
    if (!isPageComplete) return undefined

    pendingAutoAdvancePageRef.current = null
    const timeoutId = window.setTimeout(() => {
      setActivePage(activePage + 1)
    }, 360)

    return () => window.clearTimeout(timeoutId)
  }, [activePage, answers, pageCount, testData])

  function handleAnswer(questionId, value) {
    pendingAutoAdvancePageRef.current = Math.floor((questionId - 1) / questionsPerPage)
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: value,
    }))
  }

  function handleFinish() {
    const hasAllAnswers = testData.cuestionario.every((question) => answers[question.id] !== undefined)
    if (!hasAllAnswers) return

    setIsAnalyzing(true)
    window.setTimeout(() => {
      setResult(calculateIndividuationResult(testData, answers))
      setIsAnalyzing(false)
    }, 920)
  }

  return (
    <main className={`individuation-test-page${result ? ' has-result' : ''}`}>
      <nav className="archetypes-page__nav individuation-test-nav" aria-label="Navegación del test de individuación">
        <Link to="/">La mente de Carl Jung</Link>
        <Link to="/test-dinamica-cognitiva">Dinámica cognitiva</Link>
      </nav>

      <section className="individuation-test-shell">
        <header className="individuation-test-header">
          <p>Umbral de consciencia</p>
          <h1>{testData.test_metadatos.nombre}</h1>
          <span>{testData.test_metadatos.descripcion}</span>
        </header>

        {!result ? (
          <section className="individuation-test-panel" aria-label="Cuestionario de individuación">
            <div className="individuation-test-progress">
              <div>
                <span>
                  {answeredCount} / {testData.cuestionario.length}
                </span>
                <strong>Fase {activePage + 1}</strong>
              </div>
              <div className="individuation-test-progress__bar">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="individuation-test-question-grid">
              {visibleQuestions.map((question) => (
                <IndividuationQuestion
                  key={question.id}
                  question={question}
                  value={answers[question.id]}
                  onAnswer={handleAnswer}
                />
              ))}
            </div>

            <div className="individuation-test-footer">
              <button type="button" onClick={() => setActivePage((page) => Math.max(page - 1, 0))} disabled={activePage === 0}>
                Pregunta anterior
              </button>
              <IndividuationPhaseScores scores={liveScores} />
              {activePage < pageCount - 1 ? (
                <button type="button" onClick={() => setActivePage((page) => Math.min(page + 1, pageCount - 1))}>
                  Siguiente fase
                </button>
              ) : (
                <button type="button" onClick={handleFinish} disabled={!canFinish || isAnalyzing}>
                  Finalizar test
                </button>
              )}
            </div>

            {isAnalyzing ? (
              <div className="individuation-test-loading" role="status" aria-live="polite">
                <span />
                Analizando tu proceso de individuación...
              </div>
            ) : null}
          </section>
        ) : null}
      </section>

      {result ? (
        <section className="individuation-test-results" ref={resultRef}>
          <div className="individuation-test-results__heading">
            <p>Diagnóstico de individuación</p>
            <h2>{result.diagnostic.titulo}</h2>
            <span>
              Tu umbral actual se concentra en {PHASE_LABELS[result.dominantPhase]}. Puntaje acumulativo:{' '}
              {result.accumulatedScore}.
            </span>
          </div>

          <IndividuationPath scores={result.scores} activePhase={result.dominantPhase} />

          <div className="individuation-diagnostic-grid">
            <article>
              <span>Lectura psicológica</span>
              <p>{result.diagnostic.descripcion}</p>
            </article>
            <article>
              <span>Desafío</span>
              <p>{result.diagnostic.desafio}</p>
            </article>
            <article className="individuation-diagnostic-grid__exercise">
              <span>Ejercicio de integración</span>
              <p>{result.diagnostic.ejercicio}</p>
            </article>
          </div>
        </section>
      ) : null}
    </main>
  )
}
