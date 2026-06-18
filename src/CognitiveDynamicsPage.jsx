import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { dinamicaCognitiva } from './data/dinamicaCognitiva.js'

const FUNCTION_CODES = ['Se', 'Si', 'Ne', 'Ni', 'Te', 'Ti', 'Fe', 'Fi']
const OPPOSITE_FUNCTION = {
  Se: 'Ni',
  Ni: 'Se',
  Si: 'Ne',
  Ne: 'Si',
  Te: 'Fi',
  Fi: 'Te',
  Ti: 'Fe',
  Fe: 'Ti',
}

const LIKERT_OPTIONS = [
  { value: 1, label: 'Totalmente en desacuerdo' },
  { value: 2, label: 'En desacuerdo' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'De acuerdo' },
  { value: 5, label: 'Totalmente de acuerdo' },
]

function repairMojibake(value) {
  if (Array.isArray(value)) return value.map(repairMojibake)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, repairMojibake(item)]))
  }
  if (typeof value !== 'string' || !/[ÃƒÃ‚]/.test(value)) return value

  const bytes = Uint8Array.from([...value].map((character) => character.charCodeAt(0) & 255))
  return new TextDecoder('utf-8').decode(bytes)
}

function getFunctionAttitude(code) {
  return code.endsWith('e') ? 'Extravertida' : 'Introvertida'
}

function createEmptyScores() {
  return Object.fromEntries(FUNCTION_CODES.map((code) => [code, 0]))
}

function getAuxiliaryCandidates(dominantCode, definitions) {
  const dominantType = definitions[dominantCode].tipo
  const dominantAttitude = getFunctionAttitude(dominantCode)

  return FUNCTION_CODES.filter((code) => {
    const isOppositeType = definitions[code].tipo !== dominantType
    const isOppositeAttitude = getFunctionAttitude(code) !== dominantAttitude

    return isOppositeType && isOppositeAttitude
  })
}

function getTopFunction(scores) {
  return FUNCTION_CODES.reduce((topCode, code) => {
    if (scores[code] > scores[topCode]) return code
    return topCode
  }, FUNCTION_CODES[0])
}

function getTopCandidate(candidates, scores) {
  return candidates.reduce((topCode, code) => {
    if (scores[code] > scores[topCode]) return code
    return topCode
  }, candidates[0])
}

function calculateCognitiveDynamicsResult(testData, answers) {
  const baseScores = createEmptyScores()
  const finalScores = createEmptyScores()
  const crisisSignals = []

  testData.cuestionario.forEach((question) => {
    const score = answers[question.id] ?? 0

    // Las preguntas conscientes alimentan directamente la línea base de cada función.
    if (question.bloque === 'Consciente_Percepcion' || question.bloque === 'Consciente_Juicio') {
      baseScores[question.evalua] += score
      finalScores[question.evalua] += score
      return
    }

    // El bloque de crisis no suma al síntoma inferior: valida con +3 la dominante real asociada.
    if (question.bloque === 'Crisis_Inconsciente' && score >= 4) {
      finalScores[question.dominante_real] += 3
      crisisSignals.push({
        id: question.id,
        score,
        inferior: question.delata_inferior,
        dominant: question.dominante_real,
      })
    }
  })

  const dominant = getTopFunction(finalScores)
  const inferior = OPPOSITE_FUNCTION[dominant]
  const auxiliary = getTopCandidate(getAuxiliaryCandidates(dominant, testData.definicion_funciones), finalScores)
  const tertiary = OPPOSITE_FUNCTION[auxiliary]
  const shadowKey = `${inferior}_Inferior_en_Agarre`

  return {
    baseScores,
    finalScores,
    crisisSignals,
    hierarchy: [
      { id: 'dominante', label: 'Dominante', code: dominant, descriptionKey: 'puesto_1_dominante' },
      { id: 'auxiliar', label: 'Auxiliar', code: auxiliary, descriptionKey: 'puesto_2_auxiliar' },
      { id: 'terciaria', label: 'Terciaria', code: tertiary, descriptionKey: 'puesto_3_terciaria' },
      { id: 'inferior', label: 'Inferior', code: inferior, descriptionKey: 'puesto_4_inferior' },
    ],
    shadow: testData.diagnosticos_renderizado.dinamica_de_sombra_por_inferior[shadowKey],
  }
}

function CognitiveQuestion({ question, value, onAnswer }) {
  return (
    <fieldset className="cognitive-question">
      <legend>
        <span>{String(question.id).padStart(2, '0')}</span>
        {question.afirmacion}
      </legend>
      <div className="cognitive-likert">
        {LIKERT_OPTIONS.map((option) => (
          <label key={option.value} title={option.label}>
            <input
              type="radio"
              name={`cognitive-${question.id}`}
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

function ScoreRadar({ scores }) {
  return (
    <div className="cognitive-score-grid" aria-label="Puntajes por función">
      {FUNCTION_CODES.map((code) => (
        <div key={code} className="cognitive-score-pill">
          <span>{code}</span>
          <strong>{scores[code]}</strong>
        </div>
      ))}
    </div>
  )
}

function HierarchyMap({ hierarchy, definitions, deliveryCopy }) {
  return (
    <div className="cognitive-hierarchy">
      {hierarchy.map((item, index) => {
        const definition = definitions[item.code]

        return (
          <article key={item.id} className="cognitive-hierarchy-card">
            <span className="cognitive-hierarchy-card__index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <p>{item.label}</p>
              <h3>{item.code}</h3>
              <strong>{definition.nombre}</strong>
            </div>
            <span>{deliveryCopy[item.descriptionKey]}</span>
          </article>
        )
      })}
    </div>
  )
}

export default function CognitiveDynamicsPage() {
  const testData = useMemo(() => repairMojibake(dinamicaCognitiva[0]), [])
  const [answers, setAnswers] = useState({})
  const [activePage, setActivePage] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const resultRef = useRef(null)
  const questionsPerPage = 4
  const pageCount = Math.ceil(testData.cuestionario.length / questionsPerPage)
  const visibleQuestions = testData.cuestionario.slice(
    activePage * questionsPerPage,
    activePage * questionsPerPage + questionsPerPage,
  )
  const answeredCount = testData.cuestionario.filter((question) => answers[question.id] !== undefined).length
  const progress = (answeredCount / testData.cuestionario.length) * 100
  const liveScores = useMemo(() => calculateCognitiveDynamicsResult(testData, answers).finalScores, [answers, testData])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!result) return
    resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [result])

  function handleAnswer(questionId, value) {
    setAnswers((currentAnswers) => {
      const nextAnswers = { ...currentAnswers, [questionId]: value }
      const questionPage = Math.floor((questionId - 1) / questionsPerPage)
      const pageQuestions = testData.cuestionario.slice(
        questionPage * questionsPerPage,
        questionPage * questionsPerPage + questionsPerPage,
      )
      const nextVisibleAnswered = pageQuestions.every((question) => nextAnswers[question.id])

      if (nextVisibleAnswered && questionPage === activePage && activePage < pageCount - 1) {
        window.setTimeout(() => setActivePage(questionPage + 1), 360)
      }

      return nextAnswers
    })
  }

  function handlePrevious() {
    setActivePage((page) => Math.max(page - 1, 0))
  }

  function handleNext() {
    setActivePage((page) => Math.min(page + 1, pageCount - 1))
  }

  function handleFinish() {
    const hasAllAnswers = testData.cuestionario.every((question) => answers[question.id] !== undefined)
    if (!hasAllAnswers) return

    setIsAnalyzing(true)
    window.setTimeout(() => {
      setResult(calculateCognitiveDynamicsResult(testData, answers))
      setIsAnalyzing(false)
    }, 920)
  }

  const canFinish = testData.cuestionario.every((question) => answers[question.id] !== undefined)

  return (
    <main className={`cognitive-page${result ? ' has-result' : ''}`}>
      <nav className="archetypes-page__nav cognitive-nav" aria-label="Navegación del test cognitivo">
        <Link to="/">La mente de Carl Jung</Link>
        <Link to="/test-arquetipos">Test de arquetipos</Link>
      </nav>

      <section className="cognitive-shell">
        <header className="cognitive-header">
          <p>Dinámica funcional</p>
          <h1>Test de Dinámica de Funciones Cognitivas de Carl Jung</h1>
          <span>{testData.test_metadatos.descripcion}</span>
        </header>

        {!result ? (
          <section className="cognitive-test-panel" aria-label="Cuestionario de funciones cognitivas">
            <div className="cognitive-progress">
              <div>
                <span>
                  {answeredCount} / {testData.cuestionario.length}
                </span>
                <strong>Bloque {activePage + 1}</strong>
              </div>
              <div className="cognitive-progress__bar">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="cognitive-question-grid">
              {visibleQuestions.map((question) => (
                <CognitiveQuestion
                  key={question.id}
                  question={question}
                  value={answers[question.id]}
                  onAnswer={handleAnswer}
                />
              ))}
            </div>

            <div className="cognitive-test-footer">
              <button type="button" onClick={handlePrevious} disabled={activePage === 0}>
                Pregunta anterior
              </button>
              <ScoreRadar scores={liveScores} />
              {activePage < pageCount - 1 ? (
                <button type="button" onClick={handleNext}>
                  Siguiente bloque
                </button>
              ) : (
                <button type="button" onClick={handleFinish} disabled={!canFinish || isAnalyzing}>
                  Finalizar test
                </button>
              )}
            </div>

            {isAnalyzing ? (
              <div className="cognitive-loading" role="status" aria-live="polite">
                <span />
                Analizando tu inconsciente...
              </div>
            ) : null}
          </section>
        ) : null}
      </section>

      {result ? (
        <section className="cognitive-results" ref={resultRef}>
          <div className="cognitive-results__heading">
            <p>Diagnóstico renderizado</p>
            <h2>Tu mapa psíquico</h2>
          </div>

          <HierarchyMap
            hierarchy={result.hierarchy}
            definitions={testData.definicion_funciones}
            deliveryCopy={testData.diagnosticos_renderizado.estructura_de_entrega}
          />

          <section className="cognitive-shadow">
            <div>
              <p>Estado de crisis</p>
              <h2>En el agarre</h2>
            </div>
            <article>
              <span>⚠️ El Desencadenante</span>
              <p>{result.shadow.desencadenante}</p>
            </article>
            <article>
              <span>🔥 Los Síntomas del Colapso</span>
              <p>{result.shadow.sintomas_colapso}</p>
            </article>
          </section>

          <section className="cognitive-cure">
            <p>El camino de integración</p>
            <h2>La cura</h2>
            <span>{result.shadow.cura_integracion}</span>
          </section>
        </section>
      ) : null}
    </main>
  )
}
