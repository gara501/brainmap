export const testIndividuacion = [
  {
    test_metadatos: {
      nombre: "Test del Proceso de Individuación de Carl Jung",
      descripcion:
        "Determina tu etapa actual de evolución psicospiritual y maduración del inconsciente.",
      instrucciones:
        "Responde de acuerdo a tu realidad actual, no a tu estado ideal. Escala 1-5 (1: Totalmente en desacuerdo, 5: Totalmente de acuerdo).",
    },
    cuestionario: [
      {
        id: 1,
        fase: "Persona",
        afirmacion:
          "Me preocupa mucho lo que los demás piensen de mí y a menudo adapto mi comportamiento para encajar o ser aceptado.",
      },
      {
        id: 2,
        fase: "Persona",
        afirmacion:
          "Siento que mi identidad está casi por completo definida por mi profesión, mi estatus social o mis roles familiares.",
      },
      {
        id: 3,
        fase: "Persona",
        afirmacion:
          "Prefiero mantener las apariencias y el orden social antes que expresar una verdad incómoda que cause conflictos.",
      },
      {
        id: 4,
        fase: "Persona",
        afirmacion:
          "A veces siento que llevo una máscara puesta y que la gente no conoce al verdadero ser humano que hay detrás.",
      },
      {
        id: 5,
        fase: "Sombra",
        afirmacion:
          "Cuando alguien me irrita profundamente, me detengo a pensar qué rasgo de esa persona estoy rechazando en mí mismo.",
      },
      {
        id: 6,
        fase: "Sombra",
        afirmacion:
          "He aprendido a aceptar mis pensamientos más oscuros, celos o miedos sin juzgarme ni castigarme emocionalmente.",
      },
      {
        id: 7,
        fase: "Sombra",
        afirmacion:
          "Ya no culpo a mis padres, a mi ex o al sistema por mis fracasos; entiendo que mis reacciones son mi responsabilidad.",
      },
      {
        id: 8,
        fase: "Sombra",
        afirmacion:
          "A menudo analizo mis errores recurrentes y crisis como oportunidades para descubrir partes mías que tenía reprimidas.",
      },
      {
        id: 9,
        fase: "Anima_Animus",
        afirmacion:
          "Me siento completamente cómodo equilibrando mi lado lógico/competitivo con mi lado intuitivo, sensible y empático.",
      },
      {
        id: 10,
        fase: "Anima_Animus",
        afirmacion:
          "En mis relaciones de pareja, ya no busco a alguien que me 'complete' o me salve; me siento una persona entera por mí mismo.",
      },
      {
        id: 11,
        fase: "Anima_Animus",
        afirmacion:
          "He logrado integrar tanto mi energía de acción y protección como mi capacidad de escuchar y nutrir mi creatividad.",
      },
      {
        id: 12,
        fase: "Anima_Animus",
        afirmacion:
          "Mis sueños o intuiciones artísticas tienen el mismo peso e importancia en mis decisiones que mis análisis racionales.",
      },
      {
        id: 13,
        fase: "Self",
        afirmacion:
          "Siento una profunda sensación de paz interior y conexión con el universo, incluso cuando mi vida exterior está en caos.",
      },
      {
        id: 14,
        fase: "Self",
        afirmacion:
          "He experimentado momentos de sincronicidad (coincidencias significativas) que me demuestran que estoy alineado con mi propósito.",
      },
      {
        id: 15,
        fase: "Self",
        afirmacion:
          "Acepto las paradojas de la vida (la vida y la muerte, el éxito y el fracaso) como partes necesarias de un todo perfecto.",
      },
      {
        id: 16,
        fase: "Self",
        afirmacion:
          "Ya no busco el éxito basado en el ego; mi mayor motivación es servir de canal para algo más grande que yo mismo.",
      },
    ],
    logica_calificacion: {
      instrucciones:
        "Suma los puntajes (1 al 5) de las 4 preguntas correspondientes a cada fase. Cada fase tendrá un puntaje entre 4 y 20 puntos. La fase con mayor puntuación actual define tu 'Umbral de Consciencia'. Sin embargo, para la interpretación se analiza el progreso acumulativo.",
    },
    diagnosticos: {
      Predominio_Persona: {
        titulo: "Etapa 1: El Despertar de la Máscara",
        descripcion:
          "Estás en una etapa donde el Ego está fuertemente enfocado en el mundo exterior. Tu energía se va en cumplir con el deber, adaptarte y proteger tu imagen pública. El peligro aquí es el vacío existencial.",
        desafio:
          "Empezar a cuestionar qué deseos o verdades tuyas has enterrado para complacer a la sociedad.",
        ejercicio:
          "Escribe una lista de tres cosas que haces solo por aprobación y que dejarías de hacer hoy mismo si nadie te juzgara.",
      },
      Predominio_Sombra: {
        titulo: "Etapa 2: El Descenso al Inframundo (Confrontación)",
        descripcion:
          "¡Felicidades! Has roto la ilusión de la máscara. Estás en un proceso valiente de mirar de frente tus traumas, complejos y aquello que te incomoda de ti mismo. Es una etapa incómoda y caótica, pero sumamente fértil.",
        desafio:
          "No caer en la culpa ni en el autodesprecio. La sombra no se destruye, se integra.",
        ejercicio:
          "Identifica qué rasgo de la persona que más te cae mal en este momento se parece a un miedo o impulso oculto tuyo.",
      },
      Predominio_Anima_Animus: {
        titulo: "Etapa 3: El Matrimonio Sagrado (Conjunción)",
        descripcion:
          "Estás sanando tus relaciones y reconciliando tus polaridades internas. Si eres hombre, estás integrando tu sensibilidad, intuición y empatía sin miedo. Si eres mujer, estás reclamando tu lógica, firmeza y capacidad de conquista sin culpa (y viceversa).",
        desafio:
          "Evitar proyectar tus necesidades psicológicas no resueltas en tus parejas sentimentales.",
        ejercicio:
          "Dedica tiempo a actividades creativas y abstractas que desafíen por completo tu profesión o rutina lógica diaria.",
      },
      Predominio_Self: {
        titulo: "Etapa 4: El Retorno a la Totalidad (El Sí-Mismo)",
        descripcion:
          "Estás experimentando el estado de individuación madura. Tu Ego se ha rendido ante el Sí-Mismo (el centro de la psique total). Experimentas paz, guías internas y juegas el juego de la sociedad pero sabiendo que es solo un juego [1].",
        desafio:
          "La inflación del ego. Creerse 'iluminado' o superior a quienes están en etapas anteriores.",
        ejercicio:
          "Practica el servicio desinteresado y mantén un registro estricto de las sincronisidades de tu día a día.",
      },
    },
  },
];
