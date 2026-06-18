export const archetypeTest = {
  name: 'Cuestionario Completo de Arquetipos de Carl Jung',
  description:
    'Este test consta de 36 afirmaciones que evalúan la intensidad de los 12 arquetipos de la personalidad en el inconsciente del individuo.',
  instructions:
    'Responde cada afirmación asignando una puntuación del 1 al 5 según tu grado de identificación actual.',
  scale: [
    { value: 1, label: 'Totalmente en desacuerdo' },
    { value: 2, label: 'En desacuerdo' },
    { value: 3, label: 'Neutral' },
    { value: 4, label: 'De acuerdo' },
    { value: 5, label: 'Totalmente de acuerdo' },
  ],
  questions: [
    {
      id: 1,
      text: 'Siempre busco el lado positivo de las cosas y confío en que todo saldrá bien.',
      archetype: 'Inocente',
    },
    {
      id: 2,
      text: 'Siento una necesidad profunda de explorar el mundo y descubrir nuevos horizontes.',
      archetype: 'Explorador',
    },
    {
      id: 3,
      text: 'Para mí es fundamental encontrar la verdad lógica y comprender cómo funciona el universo.',
      archetype: 'Sabio',
    },
    {
      id: 4,
      text: 'Me esfuerzo al máximo y supero cualquier obstáculo para alcanzar mis metas y ganar.',
      archetype: 'Heroe',
    },
    {
      id: 5,
      text: 'Me gusta desafiar las normas establecidas y romper las reglas si limitan la libertad.',
      archetype: 'Forajido',
    },
    {
      id: 6,
      text: 'Creo firmemente que podemos transformar nuestra realidad si cambiamos nuestra mente.',
      archetype: 'Mago',
    },
    {
      id: 7,
      text: 'Me esfuerzo por encajar, ser una persona común y corriente y no destacar por encima del resto.',
      archetype: 'Hombre Corriente',
    },
    {
      id: 8,
      text: 'Valoro la pasión, el romance y el cultivar relaciones profundamente íntimas.',
      archetype: 'Amante',
    },
    {
      id: 9,
      text: 'Me encanta hacer reír a los demás, tomarme la vida con humor y disfrutar del momento presente.',
      archetype: 'Bufon',
    },
    {
      id: 10,
      text: 'Disfruto protegiendo a los demás y sacrificando mis propias necesidades para cuidarlos.',
      archetype: 'Cuidador',
    },
    {
      id: 11,
      text: 'Necesito dar vida a cosas nuevas, constantes proyectos creativos o expresiones artísticas.',
      archetype: 'Creador',
    },
    {
      id: 12,
      text: 'Me siento cómodo asumiendo el liderazgo, organizando grupos e imponiendo el orden en el caos.',
      archetype: 'Gobernante',
    },
    {
      id: 13,
      text: 'Busco la pureza, la simplicidad y un entorno libre de cinismo.',
      archetype: 'Inocente',
    },
    {
      id: 14,
      text: 'Prefiero mantener mi total independencia antes que adaptarme a las expectativas ajenas.',
      archetype: 'Explorador',
    },
    {
      id: 15,
      text: 'Me considero un pensador analítico que pasa mucho tiempo investigando datos e ideas.',
      archetype: 'Sabio',
    },
    {
      id: 16,
      text: 'La debilidad y la vulnerabilidad son defectos que evito mostrar a toda costa.',
      archetype: 'Heroe',
    },
    {
      id: 17,
      text: 'Me atrae la idea de la revolución o de un cambio radical en los sistemas tradicionales.',
      archetype: 'Forajido',
    },
    {
      id: 18,
      text: 'Suelo experimentar sincronismos o momentos donde mis deseos influyen en los acontecimientos.',
      archetype: 'Mago',
    },
    {
      id: 19,
      text: 'Creo que todas las personas son iguales por naturaleza y merecen el mismo trato.',
      archetype: 'Hombre Corriente',
    },
    {
      id: 20,
      text: 'Me rodeo de cosas bellas y busco activamente el placer estético y sensorial.',
      archetype: 'Amante',
    },
    {
      id: 21,
      text: 'Si una actividad no es divertida, prefiero evitarla o buscar la forma de hacerla entretenida.',
      archetype: 'Bufon',
    },
    {
      id: 22,
      text: "Me cuesta mucho decir 'no' cuando alguien me pide ayuda o soporte emocional.",
      archetype: 'Cuidador',
    },
    {
      id: 23,
      text: 'Tengo miedo de ser mediocre o de no dejar una obra o legado duradero en este mundo.',
      archetype: 'Creador',
    },
    {
      id: 24,
      text: 'La estabilidad financiera, legal y organizativa es mi prioridad número uno.',
      archetype: 'Gobernante',
    },
    {
      id: 25,
      text: 'Deseo recuperar la inocencia perdida y vivir en un mundo donde reinen los buenos valores.',
      archetype: 'Inocente',
    },
    {
      id: 26,
      text: 'Me aburre la rutina diaria rápidamente; necesito movimiento continuo y viajes.',
      archetype: 'Explorador',
    },
    {
      id: 27,
      text: 'Mi mayor temor es equivocarme por falta de información o ser engañado.',
      archetype: 'Sabio',
    },
    {
      id: 28,
      text: 'Defiendo mis convicciones con valentía, incluso cuando todo el mundo está en mi contra.',
      archetype: 'Heroe',
    },
    {
      id: 29,
      text: 'No me importa que me tilden de rebelde o inadaptado si actúo bajo mis propios principios.',
      archetype: 'Forajido',
    },
    {
      id: 30,
      text: 'Busco comprender las leyes místicas, la intuición o los mecanismos invisibles de la vida.',
      archetype: 'Mago',
    },
    {
      id: 31,
      text: 'Me siento muy cómodo formando parte de una comunidad unida y sin jerarquías.',
      archetype: 'Hombre Corriente',
    },
    {
      id: 32,
      text: 'El rechazo o la pérdida del afecto de las personas que amo es mi peor pesadilla.',
      archetype: 'Amante',
    },
    {
      id: 33,
      text: 'Utilizo el ingenio y las bromas como un método efectivo para romper el hielo y derribar máscaras.',
      archetype: 'Bufon',
    },
    {
      id: 34,
      text: 'La generosidad sin esperar nada a cambio es la cualidad humana que más valoro.',
      archetype: 'Cuidador',
    },
    {
      id: 35,
      text: 'Constantemente imagino soluciones creativas que a nadie más se le habrían ocurrido.',
      archetype: 'Creador',
    },
    {
      id: 36,
      text: 'Asumo la responsabilidad del orden y considero que las jerarquías son necesarias.',
      archetype: 'Gobernante',
    },
  ],
}
