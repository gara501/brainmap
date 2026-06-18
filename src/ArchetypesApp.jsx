import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import * as THREE from 'three'
import { jungData } from './data/archetipes.js'
import { archetypeTest } from './data/archetypeTest.js'
import jungBackdrop from './assets/jung.jpg'
import collectiveImage from './assets/inconsciente.png'
import './styles/archetypes.css'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const cardImageModules = import.meta.glob('./assets/cards/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const pageImageModules = import.meta.glob('./assets/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const archetypesIntroImage = pageImageModules['./assets/arquetipos.png'] ?? collectiveImage
const cognitiveDynamicsImage = cardImageModules['./assets/cards/sync.png'] ?? archetypesIntroImage
const individuationImage = cardImageModules['./assets/cards/indi.png'] ?? archetypesIntroImage

const ARCHETYPES_INTRO_TEXT =
  'Los arquetipos son patrones universales, formas primordiales e imágenes heredadas que residen en el inconsciente colectivo. Funcionan como "moldes" o plantillas mentales que estructuran la psique humana, permitiéndonos reconocer y experimentar personajes, símbolos y situaciones recurrentes (como el Héroe, la Madre o el Sabio) en nuestros sueños, mitos, religiones y comportamientos, independientemente de nuestra cultura o época.'

const SYNCHRONICITY_TEXT =
  'Ocurrencia de eventos que, aunque carecen de una relación causal física o mecánica, están unidos por un profundo significado simbólico para el individuo, creando lo que conocemos como "coincidencias significativas".'
 
const ESSAY_PARAGRAPHS = [
  'Haz consciente lo inconsciente: "Hasta que no hagas consciente lo inconsciente, este dirigirá tu vida y tú lo llamarás destino".',
  'Acepta tu sombra: No puedes ser completo si rechazas tus partes oscuras o inaceptables. "Lo que niegas te somete; lo que aceptas te transforma".',
  'El proceso de individuación: El propósito de la vida es convertirse en el individuo único y auténtico que realmente eres, integrando tu ego con tu totalidad interior (el Sí-mismo).',
  'Reconoce el inconsciente colectivo: La humanidad está conectada a través de un estrato profundo de la mente que contiene símbolos, mitos y arquetipos universales.',
  'Equilibra los opuestos: La psique funciona como un sistema de energía que busca el equilibrio entre fuerzas contradictorias (como el ánima y el ánimus, o la introversión y la extraversión).'
]
 
const COLLECTIVE_UNCONSCIOUS_PAGES = [
  'Naturaleza heredada: A diferencia del inconsciente personal —que almacena vivencias reprimidas u olvidadas—, el inconsciente colectivo se hereda genéticamente y es idéntico en todos los seres humanos, independientemente de su cultura.',
  'Los Arquetipos: Es la manifestación de este inconsciente. Son formas preexistentes y universales (imágenes, símbolos o narrativas) que estructuran nuestra manera de percibir la realidad.',
  'Símbolos universales: Explica por qué diferentes civilizaciones, que nunca tuvieron contacto entre sí, comparten mitos similares. Estos temas se expresan repetidamente en religiones, cuentos de hadas, arte y sueños.',
  'Arquetipos clave: Jung destacó patrones recurrentes específicos que moldean nuestra identidad, como el Anima/Animus (lo femenino y masculino en la psique), la Sombra (nuestros instintos reprimidos), la Persona (la máscara social) y el Sí mismo.',
  'Proceso de individuación: Para lograr el equilibrio psicológico y la salud mental, es necesario hacer conscientes estos contenidos universales e integrarlos en la personalidad. A este proceso de autorrealización se le conoce como individuación.',
]
 
const ARCHETYPE_TONES = [
  '#d8bb74',
  '#565bff',
  '#d85f96',
  '#f06f3c',
  '#9bd3bd',
  '#c4f04b',
  '#f4d6a4',
  '#c95f71',
  '#7db7ff',
  '#f4ef82',
]

const TEST_ARCHETYPE_MATCHES = {
  Heroe: 'Héroe',
  Forajido: 'Rebelde',
  'Hombre Corriente': 'Ciudadano',
  Bufon: 'Bufón',
}
 
const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'manifiesto', label: 'Manifesto' },
  { id: 'inconsciente', label: 'Inconsciente colectivo' },
  { id: 'arquetipos', label: 'Arquetipos' },
  { id: 'sincronicidad', label: 'Sincronicidad' },
  { id: 'individuacion', label: 'Individuacion' },
  { id: 'dinamica-funciones', label: 'Dinamica Funciones Cognitivas' },
]
 
let activeScrollTween = null
 
function shouldReduceMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
 
function getMaxScrollY() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}
 
function clampScrollY(value) {
  return Math.min(Math.max(value, 0), getMaxScrollY())
}
 
function smoothScrollToY(targetY, duration = 1100) {
  if (activeScrollTween) {
    activeScrollTween.kill()
  }
 
  const finalY = clampScrollY(targetY)
 
  activeScrollTween = gsap.to(window, {
    duration: duration / 1000,
    ease: 'power3.inOut',
    overwrite: 'auto',
    scrollTo: {
      y: finalY,
      autoKill: true,
    },
    onComplete: () => {
      activeScrollTween = null
    },
    onInterrupt: () => {
      activeScrollTween = null
    },
  })
}
 
function smoothScrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (!section) return
 
  smoothScrollToY(section.getBoundingClientRect().top + window.scrollY)
  window.history.replaceState(null, '', `#${sectionId}`)
}
 
const JUNG_VERTEX_SHADER = `
  varying vec2 vUv;
 
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
 
const JUNG_FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uPlaneAspect;
  uniform float uImageAspect;
  varying vec2 vUv;
 
  float hash(vec2 point) {
    return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453123);
  }
 
  vec2 coverUv(vec2 uv) {
    vec2 coveredUv = uv;
 
    if (uPlaneAspect > uImageAspect) {
      coveredUv.y = (uv.y - 0.5) * (uImageAspect / uPlaneAspect) + 0.5;
    } else {
      coveredUv.x = (uv.x - 0.5) * (uPlaneAspect / uImageAspect) + 0.5;
    }
 
    return coveredUv;
  }
 
  void main() {
    vec2 centered = vUv - 0.5;
    float focus = 1.0 - smoothstep(0.14, 0.78, length(centered));
    vec2 uv = coverUv(vUv);
 
    float horizontalWave = sin((uv.y * 8.0) + (uTime * 0.24)) * 0.014;
    float verticalWave = sin((uv.x * 11.0) - (uTime * 0.18)) * 0.009;
    float occultDrift = sin(((uv.x + uv.y) * 17.0) + (uTime * 0.31)) * 0.005;
    uv += vec2(horizontalWave + occultDrift, verticalWave - occultDrift) * (0.45 + focus);
 
    vec4 image = texture2D(uTexture, uv);
    float vignette = smoothstep(0.88, 0.22, length(centered));
    float grain = hash(gl_FragCoord.xy + floor(uTime * 18.0)) * 0.035;
 
    vec3 color = image.rgb;
    color = pow(color, vec3(1.12));
    color *= vec3(0.66, 0.58, 0.44);
    color *= 0.46 + vignette * 0.82;
    color += vec3(0.13, 0.1, 0.045) * vignette;
    color += grain;
 
    gl_FragColor = vec4(color, 1.0);
  }
`
 
function repairMojibake(value) {
  if (Array.isArray(value)) return value.map(repairMojibake)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, repairMojibake(item)]))
  }
  if (typeof value !== 'string' || !/[ÃÂ]/.test(value)) return value
 
  const bytes = Uint8Array.from([...value].map((character) => character.charCodeAt(0) & 255))
  return new TextDecoder('utf-8').decode(bytes)
}

function getArchetypeField(archetype, fieldName) {
  return archetype[fieldName] ?? archetype[fieldName[0].toUpperCase() + fieldName.slice(1)] ?? ''
}

function normalizeArchetypeName(value) {
  return value
    .replace(/^El\s+/i, '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

function getArchetypeImage(archetype) {
  const imageName = getArchetypeField(archetype, 'image')
  return cardImageModules[`./assets/cards/${imageName}`] ?? null
}

function getDisplayTestArchetypeName(testName) {
  return TEST_ARCHETYPE_MATCHES[testName] ?? testName
}

function getArchetypeByTestName(archetypes, testName) {
  const targetName = normalizeArchetypeName(getDisplayTestArchetypeName(testName))

  return archetypes.find((archetype) => normalizeArchetypeName(getArchetypeField(archetype, 'title')) === targetName)
}

function calculateTestScores(answers) {
  const scores = archetypeTest.questions.reduce((result, question) => {
    const currentScore = result[question.archetype] ?? 0
    return {
      ...result,
      [question.archetype]: currentScore + (answers[question.id] ?? 0),
    }
  }, {})

  return Object.entries(scores)
    .map(([archetype, score]) => ({
      archetype,
      label: getDisplayTestArchetypeName(archetype),
      score,
      percentage: Math.round((score / 15) * 100),
    }))
    .sort((first, second) => second.score - first.score)
}
 
function ArchetypeField({ label, children }) {
  return (
    <div className="archetype-field">
      <span>{label}</span>
      <p>{children}</p>
    </div>
  )
}
 
function useWheelScrollSync() {
  useEffect(() => {
    function handleWheel(event) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey) return
      if (event.target?.closest?.('input, textarea, select, [contenteditable="true"], [data-native-scroll]')) return
 
      if (activeScrollTween) {
        activeScrollTween.kill()
        activeScrollTween = null
      }
    }
 
    window.addEventListener('wheel', handleWheel, { passive: true })
 
    return () => {
      window.removeEventListener('wheel', handleWheel)
    }
  }, [])
}
 
function useGsapSectionScrollEffects() {
  useEffect(() => {
    const sections = gsap.utils.toArray('.section-fade')
    const revealSelector =
      '.paragraph-carousel, .collective-image, .collective-content, .archetypes-intro__image, .archetypes-intro__content, .synchronicity-statement, .individuation__image, .individuation__content, .cognitive-dynamics__image, .cognitive-dynamics__content, .section-heading, .deck-layout'
 
    if (shouldReduceMotion()) {
      sections.forEach((section) => {
        gsap.set(section.querySelectorAll(revealSelector), {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
        })
      })
      return undefined
    }

    const context = gsap.context(() => {
      sections.forEach((section) => {
        const targets = section.querySelectorAll(revealSelector)

        gsap
          .timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              end: 'bottom 18%',
              toggleActions: 'play reverse play reverse',
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            targets,
            { autoAlpha: 0, y: 64, scale: 0.985, filter: 'blur(14px)' },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              duration: 1.2,
              stagger: 0.14,
            },
          )
      })

      ScrollTrigger.refresh()
    })
 
    return () => context.revert()
  }, [])
}
 
function VerticalNavigation({ activeSection }) {
  return (
    <nav className="vertical-nav" aria-label="Navegación por secciones">
      <ol>
        {NAV_ITEMS.map((item, index) => {
          const isActive = activeSection === item.id
 
          return (
            <li key={item.id}>
              <button
                type="button"
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => {
                  smoothScrollToSection(item.id)
                }}
              >
                <span className="vertical-nav__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="vertical-nav__dot" />
                <span className="vertical-nav__label">{item.label}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
 
function ArchetypeDetail({ archetype, image, index }) {
  const color = ARCHETYPE_TONES[index % ARCHETYPE_TONES.length]
  const title = getArchetypeField(archetype, 'title')
  const description = getArchetypeField(archetype, 'description')
  const crisis = getArchetypeField(archetype, 'crisis')
  const integration = getArchetypeField(archetype, 'integration')
  const symbolism = getArchetypeField(archetype, 'symbolism')
  const purpose = getArchetypeField(archetype, 'function')
  const positive = getArchetypeField(archetype, 'positive')
  const negative = getArchetypeField(archetype, 'negative')
  const examples = archetype.examples ?? archetype.Examples ?? []
 
  return (
    <article key={title} className="archetype-detail" style={{ '--card-color': color }}>
      <figure className="archetype-detail__image">
        {image ? <img src={image} alt={title} /> : null}
      </figure>
      <div className="archetype-detail__content">
        <span className="archetype-detail__index">{String(index + 1).padStart(2, '0')}</span>
        <h3>{title}</h3>
        <p className="archetype-detail__description">{description}</p>
        <ArchetypeField label="Símbolos">{symbolism}</ArchetypeField>
        <ArchetypeField label="Función">{purpose}</ArchetypeField>
        {positive ? <ArchetypeField label="Luz">{positive}</ArchetypeField> : null}
        {negative ? <ArchetypeField label="Sombra">{negative}</ArchetypeField> : null}
        {crisis ? <ArchetypeField label="Crisis">{crisis}</ArchetypeField> : null}
        {integration ? <ArchetypeField label="Integración">{integration}</ArchetypeField> : null}
        {examples.length > 0 ? (
        <div className="archetype-examples">
          <span>Ejemplos</span>
          <ul>
            {examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
        </div>
        ) : null}
      </div>
    </article>
  )
}
 
function ParagraphCarousel({ paragraphs }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeParagraph = paragraphs[activeIndex]
 
  function goToPrevious() {
    setActiveIndex((index) => (index === 0 ? paragraphs.length - 1 : index - 1))
  }
 
  function goToNext() {
    setActiveIndex((index) => (index === paragraphs.length - 1 ? 0 : index + 1))
  }
 
  return (
    <section id="manifiesto" className="carousel-section section-fade" aria-label="Introducción a los arquetipos">
      <div className="carousel-fog carousel-fog--left" />
      <div className="carousel-fog carousel-fog--right" />
 
      <div className="paragraph-carousel">
        <div className="carousel-meta">
          <span>MANIFESTO</span>
          <strong>La arquitectura invisible de la mente</strong>
        </div>
 
        <div className="carousel-stage" aria-live="polite">
          <span className="carousel-counter">
            {String(activeIndex + 1).padStart(2, '0')} / {String(paragraphs.length).padStart(2, '0')}
          </span>
          <p key={activeParagraph} className="carousel-paragraph">
            {activeParagraph}
          </p>
        </div>
 
        <div className="carousel-controls">
          <button type="button" onClick={goToPrevious} aria-label="Párrafo anterior">
            Anterior
          </button>
          <div className="carousel-dots" aria-label="Seleccionar párrafo">
            {paragraphs.map((paragraph, index) => (
              <button
                key={paragraph}
                type="button"
                className={index === activeIndex ? 'is-active' : ''}
                onClick={() => setActiveIndex(index)}
                aria-label={`Mostrar párrafo ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>
          <button type="button" onClick={goToNext} aria-label="Párrafo siguiente">
            Siguiente
          </button>
        </div>
      </div>
    </section>
  )
}
 
function CollectiveUnconsciousSection({ pages }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activePage = pages[activeIndex]
 
  function goToPrevious() {
    setActiveIndex((index) => (index === 0 ? pages.length - 1 : index - 1))
  }
 
  function goToNext() {
    setActiveIndex((index) => (index === pages.length - 1 ? 0 : index + 1))
  }
 
  return (
    <section id="inconsciente" className="collective-section section-fade" aria-label="El inconsciente colectivo">
      <div className="collective-shell">
        <figure className="collective-image">
          <img src={collectiveImage} alt="Representación visual del inconsciente colectivo" loading="lazy" />
        </figure>
 
        <div className="collective-content">
          <div className="collective-heading">
            <p>Mapa subterráneo</p>
            <h2>El inconsciente colectivo</h2>
          </div>
 
          <div className="collective-page" aria-live="polite">
            <span className="collective-counter">
              Página {String(activeIndex + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}
            </span>
            <p key={activePage}>{activePage}</p>
          </div>
 
          <div className="collective-controls">
            <button type="button" onClick={goToPrevious} aria-label="Página anterior del inconsciente colectivo">
              Anterior
            </button>
            <div className="collective-dots" aria-label="Seleccionar página del inconsciente colectivo">
              {pages.map((page, index) => (
                <button
                  key={page}
                  type="button"
                  className={index === activeIndex ? 'is-active' : ''}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Mostrar página ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                />
              ))}
            </div>
            <button type="button" onClick={goToNext} aria-label="Página siguiente del inconsciente colectivo">
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ArchetypesIntroSection() {
  return (
    <section id="arquetipos" className="archetypes-intro-section section-fade" aria-label="Los arquetipos">
      <div className="archetypes-intro-shell">
        <figure className="archetypes-intro__image">
          <img src={archetypesIntroImage} alt="Representación simbólica de los arquetipos" loading="lazy" />
        </figure>

        <div className="archetypes-intro__content">
          <p>Inventario simbólico</p>
          <h2>Los arquetipos</h2>
          <div className="archetypes-intro__text">
            <p>{ARCHETYPES_INTRO_TEXT}</p>
          </div>
          <div className="archetypes-intro__actions">
            <Link className="archetypes-intro__button" to="/arquetipos">
              Ver arquetipos
            </Link>
            <Link className="archetypes-intro__button archetypes-intro__button--primary" to="/test-arquetipos">
              Tomar test de arquetipos
            </Link>
            <Link className="archetypes-intro__button" to="/test-dinamica-cognitiva">
              Test de dinámica cognitiva
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function SynchronicitySection() {
  return (
    <section id="sincronicidad" className="synchronicity-section section-fade" aria-label="Sincronicidad">
      <div className="synchronicity-shell">
        <article className="synchronicity-statement">
          <p className="synchronicity-kicker">Principio acausal</p>
          <h2>Sincronicidad</h2>
          <p className="synchronicity-copy">{SYNCHRONICITY_TEXT}</p>
          <span className="synchronicity-vanishing-line" aria-hidden="true" />
        </article>
      </div>
    </section>
  )
}

function IndividuationSection() {
  return (
    <section id="individuacion" className="individuation-section section-fade" aria-label="Individuacion">
      <div className="individuation-shell">
        <figure className="individuation__image">
          <img src={individuationImage} alt="Representación simbólica de la individuación" loading="lazy" />
        </figure>

        <div className="individuation__content">
          <p>Proceso de totalidad</p>
          <h2>Individuacion</h2>
          <div className="individuation__text">
            <p>
              El viaje de maduración psicológica a lo largo de la vida cuyo objetivo es la unificación y autorrealización
              de la psique. Consiste en desprenderse de las máscaras sociales y de las expectativas colectivas para
              adentrarse en el inconsciente, donde el individuo debe confrontar e integrar su Sombra (el lado oculto y
              reprimido) y equilibrar sus aspectos masculinos y femeninos internos (Ánima/Ánimus). Al lograr esta
              síntesis armónica entre la mente consciente y la inconsciente, el Yo cede el control absoluto al Sí-Mismo
              (Self), el verdadero centro de la personalidad, transformando al individuo en un ser único, íntegro y en paz
              con su propia totalidad.
            </p>
          </div>
          <Link className="archetypes-intro__button archetypes-intro__button--primary" to="/test-individuacion">
            Hacer test de individuacion
          </Link>
        </div>
      </div>
    </section>
  )
}

function CognitiveDynamicsIntroSection() {
  return (
    <section
      id="dinamica-funciones"
      className="cognitive-dynamics-section section-fade"
      aria-label="Dinamica de Funciones cognitivas"
    >
      <div className="cognitive-dynamics-shell">
        <figure className="cognitive-dynamics__image">
          <img src={cognitiveDynamicsImage} alt="Representación de la dinámica de funciones cognitivas" loading="lazy" />
        </figure>

        <div className="cognitive-dynamics__content">
          <p>Arquitectura funcional</p>
          <h2>Dinamica de Funciones cognitivas</h2>
          <div className="cognitive-dynamics__text">
            <p>
              La vida psicológica es una tensión constante entre estas funciones. La salud mental (el proceso de
              individuación) consiste en aprender a usar la función auxiliar para moderar a la dominante, y trabajar
              conscientemente con la función inferior para que deje de ser una sombra destructiva y se convierta en una
              fuente de sabiduría integrada.
            </p>
          </div>
          <Link className="archetypes-intro__button archetypes-intro__button--primary" to="/test-dinamica-cognitiva">
            Hacer test de la Dinámica de Funciones Cognitivas
          </Link>
        </div>
      </div>
    </section>
  )
}

function ArchetypeMatrixCard({ archetype, image, index, onSelect }) {
  const title = getArchetypeField(archetype, 'title')
  const color = ARCHETYPE_TONES[index % ARCHETYPE_TONES.length]

  return (
    <button
      type="button"
      className="archetype-matrix-card"
      style={{ '--card-color': color }}
      onClick={onSelect}
      aria-label={`Ver detalle de ${title}`}
    >
      <span className="archetype-matrix-card__index">{String(index + 1).padStart(2, '0')}</span>
      {image ? <img src={image} alt={title} loading="lazy" /> : null}
      <span className="archetype-matrix-card__title">{title}</span>
    </button>
  )
}

function ArchetypeModal({ archetype, image, index, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div className="archetype-modal" role="dialog" aria-modal="true" aria-label="Detalle del arquetipo">
      <button className="archetype-modal__backdrop" type="button" onClick={onClose} aria-label="Cerrar detalle" />
      <div className="archetype-modal__panel">
        <button className="archetype-modal__close" type="button" onClick={onClose} aria-label="Cerrar detalle">
          Cerrar
        </button>
        <ArchetypeDetail archetype={archetype} image={image} index={index} />
      </div>
    </div>
  )
}

function ArchetypeTestQuestion({ question, value, scale, onChange }) {
  return (
    <fieldset className="archetype-test-question">
      <legend>
        <span>{String(question.id).padStart(2, '0')}</span>
        {question.text}
      </legend>
      <div className="archetype-test-scale">
        {scale.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(question.id, option.value)}
            />
            <span>{option.value}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function ArchetypeScoreList({ scores }) {
  return (
    <div className="archetype-score-list" aria-label="Puntajes por arquetipo">
      {scores.map((item) => (
        <div key={item.archetype} className="archetype-score-row">
          <div>
            <span>{item.label}</span>
            <strong>{item.score}/15</strong>
          </div>
          <div className="archetype-score-track">
            <span style={{ width: `${item.percentage}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ArchetypeTestPage() {
  const archetypes = useMemo(() => repairMojibake(jungData), [])
  const [answers, setAnswers] = useState({})
  const [scores, setScores] = useState(null)
  const [activePage, setActivePage] = useState(0)
  const resultRef = useRef(null)
  const answeredCount = Object.keys(answers).length
  const isComplete = answeredCount === archetypeTest.questions.length
  const questionsPerPage = 4
  const pageCount = Math.ceil(archetypeTest.questions.length / questionsPerPage)
  const visibleQuestions = archetypeTest.questions.slice(
    activePage * questionsPerPage,
    activePage * questionsPerPage + questionsPerPage,
  )
  const pageAnswerCount = visibleQuestions.filter((question) => answers[question.id]).length
  const liveScores = calculateTestScores(answers)
  const dominantScore = scores?.[0]?.score ?? 0
  const dominantResults = scores?.filter((item) => item.score === dominantScore) ?? []
  const primaryResult = dominantResults[0]
  const primaryArchetype = primaryResult ? getArchetypeByTestName(archetypes, primaryResult.archetype) : null
  const primaryIndex = primaryArchetype ? archetypes.indexOf(primaryArchetype) : 0

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  function handleAnswer(questionId, value) {
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!isComplete) return

    const nextScores = calculateTestScores(answers)
    setScores(nextScores)

    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  function resetTest() {
    setAnswers({})
    setScores(null)
    setActivePage(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className={`archetype-test-page${scores ? ' has-result' : ''}`}>
      <nav className="archetypes-page__nav archetype-test-nav" aria-label="Navegación del test">
        <Link to="/">La mente de Carl Jung</Link>
        <Link to="/arquetipos">Ver cartas</Link>
      </nav>

      <section className="archetype-test-hero">
        <p>Diagnóstico simbólico</p>
        <h1>Test de arquetipos</h1>
        <span>{archetypeTest.description}</span>
      </section>

      <form className="archetype-test-form" onSubmit={handleSubmit}>
        <section className="archetype-test-carousel" aria-label="Preguntas del test">
          <div className="archetype-test-carousel__header">
            <div>
              <span>Bloque {String(activePage + 1).padStart(2, '0')}</span>
              <strong>
                {pageAnswerCount} / {visibleQuestions.length} respuestas
              </strong>
            </div>
            <p>
              Preguntas {activePage * questionsPerPage + 1}-
              {Math.min((activePage + 1) * questionsPerPage, archetypeTest.questions.length)}
            </p>
          </div>

          <div className="archetype-test-questions">
            {visibleQuestions.map((question) => (
              <ArchetypeTestQuestion
                key={question.id}
                question={question}
                scale={archetypeTest.scale}
                value={answers[question.id]}
                onChange={handleAnswer}
              />
            ))}
          </div>

          <div className="archetype-test-carousel__controls">
            <button type="button" onClick={() => setActivePage((page) => Math.max(0, page - 1))} disabled={activePage === 0}>
              Anterior
            </button>
            <div className="archetype-test-carousel__dots" aria-label="PÃ¡ginas de preguntas">
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={index === activePage ? 'is-active' : undefined}
                  onClick={() => setActivePage(index)}
                  aria-label={`Ir al bloque ${index + 1}`}
                  aria-current={index === activePage ? 'true' : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActivePage((page) => Math.min(pageCount - 1, page + 1))}
              disabled={activePage === pageCount - 1}
            >
              Siguiente
            </button>
          </div>
        </section>

        <aside className="archetype-test-panel" aria-label="Progreso y puntajes">
          <div className="archetype-test-progress" aria-label="Progreso del test">
            <div>
              <span>Progreso</span>
              <strong>
                {answeredCount} / {archetypeTest.questions.length}
              </strong>
            </div>
            <div className="archetype-test-progress__track">
              <span style={{ width: `${(answeredCount / archetypeTest.questions.length) * 100}%` }} />
            </div>
          </div>

          <div className="archetype-test-scale-guide" aria-label="Escala de respuestas">
            {archetypeTest.scale.map((option) => (
              <span key={option.value}>
                <strong>{option.value}</strong>
                {option.label}
              </span>
            ))}
          </div>

          <ArchetypeScoreList scores={liveScores} />

          <div className="archetype-test-submit">
            <button type="submit" disabled={!isComplete}>
              Procesar resultado
            </button>
            {!isComplete ? <span>Completa todas las afirmaciones.</span> : null}
          </div>
        </aside>
      </form>

      {scores ? (
        <section className="archetype-test-result" ref={resultRef} aria-live="polite">
          <div className="archetype-test-result__header">
            <p>Arquetipo dominante</p>
            <h2>{dominantResults.map((item) => item.label).join(' / ')}</h2>
            <span>
              {dominantResults.length > 1
                ? 'Hay un empate en la fuerza arquetípica principal.'
                : `Puntaje dominante: ${primaryResult.score}/15`}
            </span>
          </div>

          {primaryArchetype ? (
            <ArchetypeDetail
              archetype={primaryArchetype}
              image={getArchetypeImage(primaryArchetype)}
              index={primaryIndex}
            />
          ) : null}

          <ArchetypeScoreList scores={scores} />

          <button className="archetype-test-reset" type="button" onClick={resetTest}>
            Reiniciar test
          </button>
        </section>
      ) : null}
    </main>
  )
}

export function ArchetypesPage() {
  const archetypes = useMemo(() => repairMojibake(jungData), [])
  const [selectedIndex, setSelectedIndex] = useState(null)
  const selectedArchetype = selectedIndex === null ? null : archetypes[selectedIndex]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="archetypes-page">
      <nav className="archetypes-page__nav" aria-label="Navegación de arquetipos">
        <Link to="/">La mente de Carl Jung</Link>
      </nav>

      <section className="archetypes-page__header">
        <p>Baraja simbólica</p>
        <h1>Los arquetipos</h1>
        <span>{archetypes.length} imágenes primordiales del inconsciente colectivo.</span>
      </section>

      <section className="archetype-matrix" aria-label="Matriz de cartas de arquetipos">
        {archetypes.map((archetype, index) => {
          const title = getArchetypeField(archetype, 'title')

          return (
            <ArchetypeMatrixCard
              key={title}
              archetype={archetype}
              image={getArchetypeImage(archetype)}
              index={index}
              onSelect={() => setSelectedIndex(index)}
            />
          )
        })}
      </section>

      {selectedArchetype ? (
        <ArchetypeModal
          archetype={selectedArchetype}
          image={getArchetypeImage(selectedArchetype)}
          index={selectedIndex}
          onClose={() => setSelectedIndex(null)}
        />
      ) : null}
    </main>
  )
}
 
function DistortedJungBackdrop() {
  const materialRef = useRef()
  const texture = useLoader(THREE.TextureLoader, jungBackdrop)
  const { viewport } = useThree()
 
  useFrame((state) => {
    const uniforms = materialRef.current?.uniforms
    if (!uniforms) return
 
    const image = texture.image
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uPlaneAspect.value = viewport.width / viewport.height
    uniforms.uImageAspect.value = image?.width && image?.height ? image.width / image.height : 1
  })
 
  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={{
          uTexture: { value: texture },
          uTime: { value: 0 },
          uPlaneAspect: { value: 1 },
          uImageAspect: { value: 1 },
        }}
        vertexShader={JUNG_VERTEX_SHADER}
        fragmentShader={JUNG_FRAGMENT_SHADER}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  )
}
 
function ArchetypeConstellation() {
  return (
    <>
      <color attach="background" args={['#000000']} />
      <DistortedJungBackdrop />
    </>
  )
}
 
function HeroBackground() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1 }}
        dpr={[1, 1.35]}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      >
        <ArchetypeConstellation />
      </Canvas>
    </div>
  )
}
 
export default function ArchetypesApp() {
  const [activeSection, setActiveSection] = useState(NAV_ITEMS[0].id)
 
  useWheelScrollSync()
  useGsapSectionScrollEffects()
 
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    let animationFrameId = 0

    function updateActiveSection() {
      const viewportAnchor = window.innerHeight * 0.42
      const nearestSection = sections.reduce((nearest, section) => {
        const rect = section.getBoundingClientRect()
        const distance = Math.abs(rect.top - viewportAnchor)

        if (!nearest || distance < nearest.distance) {
          return { id: section.id, distance }
        }

        return nearest
      }, null)

      if (nearestSection?.id) {
        setActiveSection(nearestSection.id)
      }
    }

    function requestActiveSectionUpdate() {
      window.cancelAnimationFrame(animationFrameId)
      animationFrameId = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', requestActiveSectionUpdate, { passive: true })
    window.addEventListener('resize', requestActiveSectionUpdate)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('scroll', requestActiveSectionUpdate)
      window.removeEventListener('resize', requestActiveSectionUpdate)
    }
  }, [])
 
  return (
    <main className="jung-page">
      <VerticalNavigation activeSection={activeSection} />
 
      <section id="inicio" className="jung-hero hero-reveal">
        <HeroBackground />
        <div className="grain-overlay" />
        <nav className="jung-nav" aria-label="Navegación principal">
          <span>JUNG / ARCHETYPES</span>
        </nav>
        <div className="jung-hero__content">
          <p className="eyebrow">Psique, mito y símbolos universales</p>
          <h1>La mente de Carl Jung</h1>
          <p className="jung-hero__lead">
            Quien mira hacia afuera sueña, quien mira hacia adentro despierta. <br />
          </p>
        </div>
        <div className="scroll-cue">
          <span />
          Scroll
        </div>
      </section>
 
      <ParagraphCarousel paragraphs={ESSAY_PARAGRAPHS} />
      <CollectiveUnconsciousSection pages={COLLECTIVE_UNCONSCIOUS_PAGES} />
 
      <ArchetypesIntroSection />
      <SynchronicitySection />
      <IndividuationSection />
      <CognitiveDynamicsIntroSection />
    </main>
  )
}
 
