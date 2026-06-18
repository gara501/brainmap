export const dinamicaCognitiva = [
  {
    test_metadatos: {
      nombre: "Test Avanzado de Dinámica de Funciones Cognitivas de Jung",
      version: "2.0.0",
      descripcion:
        "Evalúa la jerarquía psíquica del individuo (Dominante, Auxiliar, Terciaria e Inferior) mapeando el comportamiento consciente frente al colapso inconsciente bajo estrés.",
      escala:
        "Likert 1-5 (1: Totalmente en desacuerdo, 5: Totalmente de acuerdo)",
    },
    definicion_funciones: {
      Se: {
        nombre: "Sensación Extravertida",
        tipo: "Percepción",
        foco: "Mundo Exterior / Presente",
        descripcion:
          "Absorbe la realidad física tal y como es en el momento actual a través de los cinco sentidos. Busca estímulos directos, acción e impacto inmediato.",
      },
      Si: {
        nombre: "Sensación Introvertida",
        tipo: "Percepción",
        foco: "Mundo Interior / Pasado",
        descripcion:
          "Compara las experiencias del presente con un detallado archivo de recuerdos e impresiones internas. Busca estabilidad, rutina, memoria y preservación.",
      },
      Ne: {
        nombre: "Intuición Extravertida",
        tipo: "Percepción",
        foco: "Mundo Exterior / Futuro",
        descripcion:
          "Conecta conceptos inconexos en el entorno para detectar posibilidades ocultas, patrones y tendencias futuras. Busca la innovación y la tormenta de ideas.",
      },
      Ni: {
        nombre: "Intuición Introvertida",
        tipo: "Percepción",
        foco: "Mundo Interior / Futuro",
        descripcion:
          "Sintetiza la complejidad en una sola visión o epifanía interna. Comprende el funcionamiento detrás de las escenas y predice evoluciones a largo plazo.",
      },
      Te: {
        nombre: "Pensamiento Extravertido",
        tipo: "Juicio",
        foco: "Mundo Exterior / Objetividad",
        descripcion:
          "Organiza el entorno, los recursos y a las personas de la manera más eficiente y lógica posible. Busca optimizar procesos, reglas claras y resultados medibles.",
      },
      Ti: {
        nombre: "Pensamiento Introvertido",
        tipo: "Juicio",
        foco: "Mundo Interior / Objetividad",
        descripcion:
          "Desarma sistemas e ideas para entender su lógica interna exacta y sus primeros principios. Busca la precisión conceptual, la verdad absoluta y la autonomía.",
      },
      Fe: {
        nombre: "Sentimiento Extravertido",
        tipo: "Juicio",
        foco: "Mundo Exterior / Subjetividad",
        descripcion:
          "Evalúa las situaciones basándose en los valores culturales, las normas sociales y la armonía del grupo. Busca la conexión, la empatía mutua y el bienestar colectivo.",
      },
      Fi: {
        nombre: "Sentimiento Introvertido",
        tipo: "Juicio",
        foco: "Mundo Interior / Subjetividad",
        descripcion:
          "Evalúa el mundo de acuerdo con un sistema profundamente arraigado de valores morales personales e individuales. Busca la autenticidad inquebrantable y la armonía interna.",
      },
    },
    cuestionario: [
      {
        id: 1,
        bloque: "Consciente_Percepcion",
        afirmacion:
          "Prefiero actuar de inmediato usando la información física de mi entorno en lugar de perder tiempo teorizando sobre lo que podría pasar.",
        evalua: "Se",
      },
      {
        id: 2,
        bloque: "Consciente_Percepcion",
        afirmacion:
          "Tengo una memoria excelente para detalles específicos, datos históricos o sensaciones pasadas que utilizo de guía en mi rutina diaria.",
        evalua: "Si",
      },
      {
        id: 3,
        bloque: "Consciente_Percepcion",
        afirmacion:
          "Me entusiasma ver conexiones ocultas entre cosas totalmente diferentes y generar múltiples opciones o ideas innovadoras sobre la marcha.",
        evalua: "Ne",
      },
      {
        id: 4,
        bloque: "Consciente_Percepcion",
        afirmacion:
          "Suelo experimentar corazonadas muy profundas o visiones claras sobre cómo terminará una situación a largo plazo, sin saber explicar exactamente por qué.",
        evalua: "Ni",
      },
      {
        id: 5,
        bloque: "Consciente_Juicio",
        afirmacion:
          "Mido el éxito de una idea por su utilidad práctica, su rentabilidad o la eficiencia con la que organiza un sistema o equipo.",
        evalua: "Te",
      },
      {
        id: 6,
        bloque: "Consciente_Juicio",
        afirmacion:
          "Necesito comprender con precisión milimétrica cómo funciona un mecanismo o teoría por mí mismo, ignorando los atajos o explicaciones superficiales.",
        evalua: "Ti",
      },
      {
        id: 7,
        bloque: "Consciente_Juicio",
        afirmacion:
          "Me resulta natural leer la energía emocional de una habitación y adapto mis palabras para asegurar que todos se sientan cómodos e integrados.",
        evalua: "Fe",
      },
      {
        id: 8,
        bloque: "Consciente_Juicio",
        afirmacion:
          "Tengo un código ético personal muy estricto y prefiero mantenerme fiel a mis valores internos antes que ceder ante la presión de la sociedad.",
        evalua: "Fi",
      },
      {
        id: 9,
        bloque: "Crisis_Inconsciente",
        afirmacion:
          "Bajo estrés extremo, me vuelvo propenso a los excesos físicos corporales (comer, comprar o beber compulsivamente) o me obsesiono con estímulos visuales ruidosos.",
        delata_inferior: "Se",
        dominante_real: "Ni",
      },
      {
        id: 10,
        bloque: "Crisis_Inconsciente",
        afirmacion:
          "Cuando colapso psicológicamente, caigo en la hipocondría, me obsesiono enfermizamente con pequeños detalles de mi cuerpo o me paraliza el miedo a repetir errores del pasado.",
        delata_inferior: "Si",
        dominante_real: "Ne",
      },
      {
        id: 11,
        bloque: "Crisis_Inconsciente",
        afirmacion:
          "En momentos de crisis extrema, mi mente empieza a imaginar los peores escenarios posibles del futuro de forma conspiranoica y catastrófica.",
        delata_inferior: "Ne",
        dominante_real: "Si",
      },
      {
        id: 12,
        bloque: "Crisis_Inconsciente",
        afirmacion:
          "Cuando mis defensas se agotan, me obsesiono con encontrar un significado oculto, místico o siniestro detrás de las acciones de los demás de forma compulsiva.",
        delata_inferior: "Ni",
        dominante_real: "Se",
      },
      {
        id: 13,
        bloque: "Crisis_Inconsciente",
        afirmacion:
          "Bajo presión insoportable, me transformo en alguien frío, hiriente y agresivo, utilizando la lógica de manera despiadada para destrozar los argumentos de los demás.",
        delata_inferior: "Te",
        dominante_real: "Fi",
      },
      {
        id: 14,
        bloque: "Crisis_Inconsciente",
        afirmacion:
          "Cuando llego a mi límite, me vuelvo hipercrítico conmigo mismo y con el resto, obsesionándome de manera infantil con organizar cosas irrelevantes a nivel micro.",
        delata_inferior: "Ti",
        dominante_real: "Fe",
      },
      {
        id: 15,
        bloque: "Crisis_Inconsciente",
        afirmacion:
          "En situaciones de alto estrés, sufro un colapso emocional dramático, lloro con desesperación y siento un pánico infantil a que nadie me quiera o me valide.",
        delata_inferior: "Fe",
        dominante_real: "Ti",
      },
      {
        id: 16,
        bloque: "Crisis_Inconsciente",
        afirmacion:
          "Bajo crisis severa, me convierto en un mártir incomprendido. Me asaltan profundos sentimientos de ineptitud personal y una desconexión total de mi valía.",
        delata_inferior: "Fi",
        dominante_real: "Te",
      },
    ],
    algoritmo_matematico_puntuacion: {
      reglas: [
        "1. Sumar los puntajes de las preguntas 1 a la 8 para establecer la línea base consciente de cada función.",
        "2. Sumar los puntajes de las preguntas 9 a la 16. Si una pregunta de este bloque tiene un puntaje de 4 o 5, actúa como multiplicador/validador crítico de la función DOMINANTE REAL.",
        "3. Identificar la Función Dominante (puntuación combinada más alta).",
        "4. Aplicar la matriz de polaridad estricta de Jung para renderizar el perfil psíquico completo.",
      ],
      matriz_polaridad_estricta: {
        Si_Dominante: {
          auxiliar: "Te o Fe",
          terciaria: "Fi o Ti",
          inferior_sombra: "Ne",
        },
        Se_Dominante: {
          auxiliar: "Ti o Fi",
          terciaria: "Fe o Te",
          inferior_sombra: "Ni",
        },
        Ni_Dominante: {
          auxiliar: "Te o Fe",
          terciaria: "Fi o Ti",
          inferior_sombra: "Se",
        },
        Ne_Dominante: {
          auxiliar: "Ti o Fi",
          terciaria: "Fe o Te",
          inferior_sombra: "Si",
        },
        Ti_Dominante: {
          auxiliar: "Se o Ne",
          terciaria: "Si o Ni",
          inferior_sombra: "Fe",
        },
        Te_Dominante: {
          auxiliar: "Si o Ni",
          terciaria: "Se o Ne",
          inferior_sombra: "Fi",
        },
        Fi_Dominante: {
          auxiliar: "Se o Ne",
          terciaria: "Si o Ni",
          inferior_sombra: "Te",
        },
        Fe_Dominante: {
          auxiliar: "Si o Ni",
          terciaria: "Se o Ne",
          inferior_sombra: "Ti",
        },
      },
    },
    diagnosticos_renderizado: {
      estructura_de_entrega: {
        puesto_1_dominante:
          "Es tu Capitán Consciente. Tu zona de genialidad natural, el filtro a través del cual procesas el 80% de tu vida.",
        puesto_2_auxiliar:
          "Es tu Copiloto. Su función es equilibrar tu energía. Si tu dominante mira hacia adentro (i), tu auxiliar te empuja hacia afuera (e) para interactuar con el entorno.",
        puesto_3_terciaria:
          "Es tu Adolescente Interno. Una función semi-consciente en la que buscas confort cuando estás cansado, pero que manejas con cierta inmadurez.",
        puesto_4_inferior:
          "Es tu Puerta a la Sombra. Tu mayor debilidad psíquica. Alberga tus peores miedos, complejos y es la responsable de tus conductas compulsivas cuando colapsas.",
      },
      dinamica_de_sombra_por_inferior: {
        Se_Inferior_en_Agarre: {
          desencadenante:
            "Fatiga intelectual prolongada, sobreanálisis o desconexión del cuerpo.",
          sintomas_colapso:
            "El individuo (ej. un Ni dominante como un INFJ/INTJ) cae en conductas hedonistas repentinas, atracones de comida, adicción a pantallas o gastos desmedidos. Se vuelve peligrosamente impulsivo.",
          cura_integracion:
            "Hacer ejercicio físico regular sin objetivos métricos, masajes o actividades que fuercen la atención al presente físico (Mindfulness).",
        },
        Si_Inferior_en_Agarre: {
          desencadenante:
            "Caos organizativo masivo, exceso de planes abstractos futuristas sin estructura.",
          sintomas_colapso:
            "El individuo (ej. un Ne dominante como un ENFP/ENTP) se obsesiona con una pequeña molestia física creyendo que tiene una enfermedad terminal. Se vuelve rígidamente rutinario y desconfiado.",
          cura_integracion:
            "Establecer micro-rutinas diarias inalterables y llevar un registro o diario de datos estables.",
        },
        Ne_Inferior_en_Agarre: {
          desencadenante:
            "Cambios drásticos imprevistos que rompen su preciada estabilidad.",
          sintomas_colapso:
            "El individuo (ej. un Si dominante como un ISTJ/ISFJ) experimenta un pánico paralizante hacia el futuro. Su mente genera teorías paranoicas sobre cómo todo va a salir mal.",
          cura_integracion:
            "Participar de manera controlada en tormentas de ideas de baja presión o juegos de rol creativos.",
        },
        Ni_Inferior_en_Agarre: {
          desencadenante:
            "Sentimiento de estancamiento, aburrimiento físico o falta de un propósito elevado.",
          sintomas_colapso:
            "El individuo (ej. un Se dominante como un ESTP/ESFP) se obsesiona con encontrar conspiraciones o significados oscuros en comentarios casuales. Se vuelve extrañamente supersticioso.",
          cura_integracion:
            "Escribir sueños, leer filosofía abstracta o meditar en la simbología profunda de la vida.",
        },
        Te_Inferior_en_Agarre: {
          desencadenante:
            "Sentirse ignorado emocionalmente o ver que sus valores éticos son pisoteados.",
          sintomas_colapso:
            "El individuo (ej. un Fi dominante como un INFP/ISFP) se transforma en un dictador tiránico. Empieza a emitir órdenes lógicas frías y destructivas para controlar a los demás mediante la intimidación intelectual.",
          cura_integracion:
            "Aprender a delegar tareas logísticas sencillas y organizar espacios físicos pequeños (armarios, escritorios).",
        },
        Ti_Inferior_en_Agarre: {
          desencadenante:
            "Sentir un rechazo social masivo o incapacidad para mediar en un conflicto grupal.",
          sintomas_colapso:
            "El individuo (ej. un Fe dominante como un ENFJ/ESFJ) se aísla por completo. Empieza a sobreanalizar de manera infantil e hipercrítica sus propios errores, cayendo en un laberinto mental de lógica defectuosa.",
          cura_integracion:
            "Resolver acertijos, programar, aprender matemáticas o rompecabezas lógicos de forma solitaria.",
        },
        Fe_Inferior_en_Agarre: {
          desencadenante:
            "Incompetencia a su alrededor, ineficiencia extrema o pérdida de control logístico.",
          sintomas_colapso:
            "El individuo (ej. un Ti dominante como un INTP/ISTP) sufre estallidos emocionales incontrolables. Acusa a todo el mundo de no quererlo y busca validación afectiva con una desesperación casi infantil.",
          cura_integracion:
            "Hacer voluntariado comunitario, mentorías o expresar verbalmente afecto en entornos de total confianza.",
        },
        Fi_Inferior_en_Agarre: {
          desencadenante:
            "Fracaso en la consecución de objetivos prácticos, incompetencia o verse expuesto a la vulnerabilidad.",
          sintomas_colapso:
            "El individuo (ej. un Te dominante como un ENTJ/ESTJ) colapsa internamente sintiéndose un fraude total. Se convence de que es un monstruo despiadado que a nadie le importa y se sumerge en una profunda autocompasión melodramática.",
          cura_integracion:
            "Dedicar tiempo a solas al arte, la música instrumental o escribir poesía honesta para procesar su mundo afectivo sin juzgarlo.",
        },
      },
    },
  },
];
