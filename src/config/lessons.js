export const LESSONS_DATA = [
  {
    id: 1,
    unit: 1,
    title: "Definición e Interpretación Geométrica de la Derivada",
    description: "Aprende el concepto fundamental de la derivada y su significado geométrico como la pendiente de la recta tangente.",
    videoUrl: "https://www.youtube.com/embed/S0_qX4VJhMQ",
    questions: [
      {
        id: 1,
        type: "theory",
        question: "¿Qué representa geométricamente la derivada de una función en un punto?",
        options: [
          "La pendiente de la recta tangente",
          "El área bajo la curva",
          "El valor máximo de la función",
          "La distancia al origen"
        ],
        correct: 0
      },
      {
        id: 2,
        type: "theory",
        question: "La derivada de una función f(x) en un punto x=a se define como:",
        options: [
          "lim(h→0) [f(a+h) - f(a)] / h",
          "f(a+h) - f(a)",
          "f(a) / h",
          "lim(h→0) f(a+h)"
        ],
        correct: 0
      },
      {
        id: 3,
        type: "theory",
        question: "Si la derivada de una función en un punto es positiva, ¿qué indica?",
        options: [
          "La función es creciente en ese punto",
          "La función es decreciente en ese punto",
          "La función tiene un máximo",
          "La función es constante"
        ],
        correct: 0
      },
      {
        id: 4,
        type: "theory",
        question: "¿Cuál es la notación de Leibniz para la derivada?",
        options: [
          "dy/dx",
          "f'(x)",
          "Df(x)",
          "∂f/∂x"
        ],
        correct: 0
      },
      {
        id: 5,
        type: "theory",
        question: "Una función es derivable en un punto si:",
        options: [
          "Existe el límite de la razón incremental",
          "Es continua en ese punto",
          "Tiene un máximo o mínimo",
          "Es positiva en ese punto"
        ],
        correct: 0
      },
      {
        id: 6,
        type: "practice",
        question: "Calcula la derivada de f(x) = 3x² usando la definición",
        options: ["6x", "3x", "x²", "6x²"],
        correct: 0
      },
      {
        id: 7,
        type: "practice",
        question: "Si f(x) = 5x, ¿cuál es f'(x)?",
        options: ["5", "5x", "x", "0"],
        correct: 0
      },
      {
        id: 8,
        type: "practice",
        question: "La derivada de f(x) = x³ es:",
        options: ["3x²", "x²", "3x", "x³"],
        correct: 0
      },
      {
        id: 9,
        type: "practice",
        question: "Calcula f'(2) si f(x) = x² + 3x",
        options: ["7", "4", "10", "5"],
        correct: 0
      },
      {
        id: 10,
        type: "practice",
        question: "La derivada de una constante es:",
        options: ["0", "1", "La misma constante", "Infinito"],
        correct: 0
      },
      {
        id: 11,
        type: "practice",
        question: "Si f(x) = 4x³ - 2x, entonces f'(x) =",
        options: ["12x² - 2", "4x² - 2", "12x³", "4x² - 2x"],
        correct: 0
      },
      {
        id: 12,
        type: "practice",
        question: "La pendiente de la tangente a f(x) = x² en x=3 es:",
        options: ["6", "9", "3", "12"],
        correct: 0
      },
      {
        id: 13,
        type: "practice",
        question: "Deriva f(x) = 7x⁴",
        options: ["28x³", "7x³", "28x⁴", "7x⁵"],
        correct: 0
      },
      {
        id: 14,
        type: "practice",
        question: "Si f(x) = x² + 5x + 6, entonces f'(x) =",
        options: ["2x + 5", "x + 5", "2x + 6", "2x"],
        correct: 0
      },
      {
        id: 15,
        type: "practice",
        question: "La derivada de f(x) = 10 es:",
        options: ["0", "10", "1", "10x"],
        correct: 0
      },
      {
        id: 16,
        type: "practice",
        question: "Calcula la derivada de f(x) = 2x⁵ - 3x²",
        options: ["10x⁴ - 6x", "2x⁴ - 3x", "10x⁵ - 6x²", "5x⁴ - 2x"],
        correct: 0
      },
      {
        id: 17,
        type: "practice",
        question: "Si f(x) = x⁴ + x³, entonces f'(1) =",
        options: ["7", "4", "3", "5"],
        correct: 0
      },
      {
        id: 18,
        type: "practice",
        question: "La derivada de f(x) = -3x² + 4x es:",
        options: ["-6x + 4", "-3x + 4", "-6x²", "-3x² + 4"],
        correct: 0
      },
      {
        id: 19,
        type: "practice",
        question: "Deriva f(x) = x⁶",
        options: ["6x⁵", "x⁵", "6x⁶", "5x⁵"],
        correct: 0
      },
      {
        id: 20,
        type: "practice",
        question: "Si f(x) = 8x - 12, entonces f'(x) =",
        options: ["8", "8x", "-12", "0"],
        correct: 0
      }
    ]
  },
  {
    id: 2,
    unit: 1,
    title: "Reglas de Derivación",
    description: "Domina las reglas fundamentales para derivar funciones: suma, resta, producto y cociente.",
    videoUrl: "https://www.youtube.com/embed/rjbRMNAeXAE",
    questions: [
      {
        id: 1,
        type: "theory",
        question: "La regla de la suma establece que:",
        options: [
          "(f + g)' = f' + g'",
          "(f + g)' = f' × g'",
          "(f + g)' = f' - g'",
          "(f + g)' = f/g'"
        ],
        correct: 0
      },
      {
        id: 2,
        type: "theory",
        question: "La regla del producto es:",
        options: [
          "(f × g)' = f'g + fg'",
          "(f × g)' = f' × g'",
          "(f × g)' = f'g - fg'",
          "(f × g)' = (f' + g')/2"
        ],
        correct: 0
      },
      {
        id: 3,
        type: "theory",
        question: "La regla del cociente establece que (f/g)' =",
        options: [
          "(f'g - fg')/g²",
          "(f'g + fg')/g²",
          "f'/g'",
          "(fg' - f'g)/g²"
        ],
        correct: 0
      },
      {
        id: 4,
        type: "theory",
        question: "Si c es una constante, entonces (c·f)' =",
        options: [
          "c·f'",
          "c",
          "f'",
          "c + f'"
        ],
        correct: 0
      },
      {
        id: 5,
        type: "theory",
        question: "La derivada de xⁿ es:",
        options: [
          "n·xⁿ⁻¹",
          "n·xⁿ",
          "xⁿ⁻¹",
          "n·xⁿ⁺¹"
        ],
        correct: 0
      },
      {
        id: 6,
        type: "practice",
        question: "Deriva f(x) = 3x² + 5x - 7",
        options: ["6x + 5", "3x + 5", "6x² + 5x", "6x - 7"],
        correct: 0
      },
      {
        id: 7,
        type: "practice",
        question: "Si f(x) = x³ · x², entonces f'(x) =",
        options: ["5x⁴", "x⁵", "6x⁴", "3x⁵"],
        correct: 0
      },
      {
        id: 8,
        type: "practice",
        question: "Calcula la derivada de f(x) = (2x + 1)(3x - 2)",
        options: ["12x - 1", "6x + 1", "12x + 1", "6x - 1"],
        correct: 0
      },
      {
        id: 9,
        type: "practice",
        question: "Deriva f(x) = x²/x",
        options: ["1", "x", "2x", "x²"],
        correct: 0
      },
      {
        id: 10,
        type: "practice",
        question: "Si f(x) = 5x⁴ - 2x³ + x, entonces f'(x) =",
        options: ["20x³ - 6x² + 1", "5x³ - 2x² + 1", "20x⁴ - 6x³", "5x³ - 6x²"],
        correct: 0
      },
      {
        id: 11,
        type: "practice",
        question: "La derivada de f(x) = (x² + 1)(x - 3) es:",
        options: ["3x² - 6x + 1", "2x² - 6x", "3x² + 1", "x² - 3"],
        correct: 0
      },
      {
        id: 12,
        type: "practice",
        question: "Deriva f(x) = x³/3",
        options: ["x²", "x³/3", "3x²", "x²/3"],
        correct: 0
      },
      {
        id: 13,
        type: "practice",
        question: "Si f(x) = (x + 2)², entonces f'(x) =",
        options: ["2x + 4", "x + 2", "2x + 2", "x² + 4x"],
        correct: 0
      },
      {
        id: 14,
        type: "practice",
        question: "Calcula la derivada de f(x) = 4x⁵ + 3x² - 8",
        options: ["20x⁴ + 6x", "4x⁴ + 3x", "20x⁵ + 6x²", "5x⁴ + 2x"],
        correct: 0
      },
      {
        id: 15,
        type: "practice",
        question: "Deriva f(x) = x(x² + 1)",
        options: ["3x² + 1", "x³ + x", "2x² + 1", "3x²"],
        correct: 0
      },
      {
        id: 16,
        type: "practice",
        question: "Si f(x) = (2x - 1)³, usando la regla de la cadena f'(x) =",
        options: ["6(2x - 1)²", "3(2x - 1)²", "6(2x - 1)", "2(2x - 1)²"],
        correct: 0
      },
      {
        id: 17,
        type: "practice",
        question: "La derivada de f(x) = x⁴ - 4x³ + 6x² es:",
        options: ["4x³ - 12x² + 12x", "x³ - 4x² + 6x", "4x⁴ - 12x³", "4x³ - 3x²"],
        correct: 0
      },
      {
        id: 18,
        type: "practice",
        question: "Deriva f(x) = (x² - 1)/(x + 1)",
        options: ["1", "x - 1", "(x² + 2x - 1)/(x+1)²", "2x/(x+1)"],
        correct: 0
      },
      {
        id: 19,
        type: "practice",
        question: "Si f(x) = 7x⁶ - 3x⁴ + 2x², entonces f'(x) =",
        options: ["42x⁵ - 12x³ + 4x", "7x⁵ - 3x³ + 2x", "42x⁶ - 12x⁴", "6x⁵ - 4x³"],
        correct: 0
      },
      {
        id: 20,
        type: "practice",
        question: "Calcula la derivada de f(x) = x²(3x - 1)",
        options: ["9x² - 2x", "3x³ - x²", "6x² - 2x", "9x² - x"],
        correct: 0
      }
    ]
  },
  {
    id: 3,
    unit: 1,
    title: "Regla de la Cadena",
    description: "Aprende a derivar funciones compuestas usando la poderosa regla de la cadena.",
    videoUrl: "https://www.youtube.com/embed/Hz3hVOjwXmg",
    questions: [
      {
        id: 1,
        type: "theory",
        question: "La regla de la cadena establece que si y = f(g(x)), entonces:",
        options: [
          "dy/dx = f'(g(x)) · g'(x)",
          "dy/dx = f'(x) · g'(x)",
          "dy/dx = f(g'(x))",
          "dy/dx = f'(x) + g'(x)"
        ],
        correct: 0
      },
      {
        id: 2,
        type: "theory",
        question: "¿Cuándo se aplica la regla de la cadena?",
        options: [
          "Cuando tenemos funciones compuestas",
          "Cuando sumamos funciones",
          "Cuando multiplicamos constantes",
          "Cuando dividimos funciones"
        ],
        correct: 0
      },
      {
        id: 3,
        type: "theory",
        question: "En la composición f(g(x)), ¿cuál es la función externa?",
        options: [
          "f",
          "g",
          "x",
          "f·g"
        ],
        correct: 0
      },
      {
        id: 4,
        type: "theory",
        question: "Para derivar (3x + 1)⁵, primero derivamos:",
        options: [
          "La potencia externa",
          "El binomio interno",
          "Ambas simultáneamente",
          "Ninguna de las anteriores"
        ],
        correct: 0
      },
      {
        id: 5,
        type: "theory",
        question: "La regla de la cadena es útil para:",
        options: [
          "Derivar funciones dentro de funciones",
          "Sumar derivadas",
          "Integrar funciones",
          "Calcular límites"
        ],
        correct: 0
      },
      {
        id: 6,
        type: "practice",
        question: "Deriva f(x) = (2x + 3)⁴",
        options: ["8(2x + 3)³", "4(2x + 3)³", "8(2x + 3)⁴", "2(2x + 3)³"],
        correct: 0
      },
      {
        id: 7,
        type: "practice",
        question: "Si f(x) = (x² + 1)³, entonces f'(x) =",
        options: ["6x(x² + 1)²", "3(x² + 1)²", "6x(x² + 1)", "3x(x² + 1)²"],
        correct: 0
      },
      {
        id: 8,
        type: "practice",
        question: "Calcula la derivada de f(x) = (5x - 2)⁶",
        options: ["30(5x - 2)⁵", "6(5x - 2)⁵", "30(5x - 2)⁶", "5(5x - 2)⁵"],
        correct: 0
      },
      {
        id: 9,
        type: "practice",
        question: "Deriva f(x) = (x³ - 4)²",
        options: ["6x²(x³ - 4)", "2(x³ - 4)", "6x²(x³ - 4)²", "3x²(x³ - 4)"],
        correct: 0
      },
      {
        id: 10,
        type: "practice",
        question: "Si f(x) = (4x² + 3x)⁵, entonces f'(x) =",
        options: ["5(8x + 3)(4x² + 3x)⁴", "5(4x² + 3x)⁴", "(8x + 3)(4x² + 3x)⁴", "5(8x + 3)"],
        correct: 0
      },
      {
        id: 11,
        type: "practice",
        question: "La derivada de f(x) = (x + 1)¹⁰ es:",
        options: ["10(x + 1)⁹", "(x + 1)⁹", "10(x + 1)¹⁰", "9(x + 1)⁹"],
        correct: 0
      },
      {
        id: 12,
        type: "practice",
        question: "Deriva f(x) = (3x² - 2x + 1)⁴",
        options: ["4(6x - 2)(3x² - 2x + 1)³", "4(3x² - 2x + 1)³", "(6x - 2)(3x² - 2x + 1)³", "4(6x - 2)"],
        correct: 0
      },
      {
        id: 13,
        type: "practice",
        question: "Si f(x) = (7x - 5)³, entonces f'(x) =",
        options: ["21(7x - 5)²", "3(7x - 5)²", "21(7x - 5)³", "7(7x - 5)²"],
        correct: 0
      },
      {
        id: 14,
        type: "practice",
        question: "Calcula la derivada de f(x) = (x⁴ + 2)⁵",
        options: ["20x³(x⁴ + 2)⁴", "5(x⁴ + 2)⁴", "20x³(x⁴ + 2)", "4x³(x⁴ + 2)⁴"],
        correct: 0
      },
      {
        id: 15,
        type: "practice",
        question: "Deriva f(x) = (2x³ + x)⁷",
        options: ["7(6x² + 1)(2x³ + x)⁶", "7(2x³ + x)⁶", "(6x² + 1)(2x³ + x)⁶", "7(6x² + 1)"],
        correct: 0
      },
      {
        id: 16,
        type: "practice",
        question: "Si f(x) = (x² - 3x + 2)⁸, entonces f'(x) =",
        options: ["8(2x - 3)(x² - 3x + 2)⁷", "8(x² - 3x + 2)⁷", "(2x - 3)(x² - 3x + 2)⁷", "8(2x - 3)"],
        correct: 0
      },
      {
        id: 17,
        type: "practice",
        question: "La derivada de f(x) = (6x + 1)⁴ es:",
        options: ["24(6x + 1)³", "4(6x + 1)³", "24(6x + 1)⁴", "6(6x + 1)³"],
        correct: 0
      },
      {
        id: 18,
        type: "practice",
        question: "Deriva f(x) = (x⁵ - 1)²",
        options: ["10x⁴(x⁵ - 1)", "2(x⁵ - 1)", "10x⁴(x⁵ - 1)²", "5x⁴(x⁵ - 1)"],
        correct: 0
      },
      {
        id: 19,
        type: "practice",
        question: "Si f(x) = (8x² + 4x - 1)³, entonces f'(x) =",
        options: ["3(16x + 4)(8x² + 4x - 1)²", "3(8x² + 4x - 1)²", "(16x + 4)(8x² + 4x - 1)²", "3(16x + 4)"],
        correct: 0
      },
      {
        id: 20,
        type: "practice",
        question: "Calcula la derivada de f(x) = (x³ + 5x)⁶",
        options: ["6(3x² + 5)(x³ + 5x)⁵", "6(x³ + 5x)⁵", "(3x² + 5)(x³ + 5x)⁵", "6(3x² + 5)"],
        correct: 0
      }
    ]
  },
  {
    id: 4,
    unit: 2,
    title: "Máximos y Mínimos de una Función",
    description: "Descubre cómo encontrar los puntos críticos y determinar máximos y mínimos de funciones.",
    videoUrl: "https://www.youtube.com/embed/1EGp_RNGzPE",
    questions: [
      {
        id: 1,
        type: "theory",
        question: "Un punto crítico ocurre cuando:",
        options: [
          "f'(x) = 0 o f'(x) no existe",
          "f(x) = 0",
          "f''(x) = 0",
          "f(x) es máxima"
        ],
        correct: 0
      },
      {
        id: 2,
        type: "theory",
        question: "Para que un punto sea un máximo local, f''(x) debe ser:",
        options: [
          "Negativa",
          "Positiva",
          "Cero",
          "Infinita"
        ],
        correct: 0
      },
      {
        id: 3,
        type: "theory",
        question: "Un mínimo local ocurre cuando f''(x) es:",
        options: [
          "Positiva",
          "Negativa",
          "Cero",
          "Indefinida"
        ],
        correct: 0
      },
      {
        id: 4,
        type: "theory",
        question: "El criterio de la primera derivada nos ayuda a:",
        options: [
          "Identificar máximos y mínimos",
          "Calcular áreas",
          "Resolver ecuaciones",
          "Integrar funciones"
        ],
        correct: 0
      },
      {
        id: 5,
        type: "theory",
        question: "Si f'(x) cambia de positivo a negativo en x=c, entonces:",
        options: [
          "x=c es un máximo local",
          "x=c es un mínimo local",
          "x=c es un punto de inflexión",
          "No hay extremo en x=c"
        ],
        correct: 0
      },
      {
        id: 6,
        type: "practice",
        question: "Encuentra los puntos críticos de f(x) = x² - 4x + 3",
        options: ["x = 2", "x = 4", "x = 3", "x = 1"],
        correct: 0
      },
      {
        id: 7,
        type: "practice",
        question: "Si f(x) = x³ - 3x, los puntos críticos son:",
        options: ["x = ±1", "x = 0", "x = 3", "x = ±3"],
        correct: 0
      },
      {
        id: 8,
        type: "practice",
        question: "Para f(x) = x² + 2x - 1, el punto crítico es:",
        options: ["x = -1", "x = 1", "x = 2", "x = 0"],
        correct: 0
      },
      {
        id: 9,
        type: "practice",
        question: "Si f(x) = -x² + 6x - 5, el máximo ocurre en:",
        options: ["x = 3", "x = 6", "x = 5", "x = 2"],
        correct: 0
      },
      {
        id: 10,
        type: "practice",
        question: "Los puntos críticos de f(x) = x³ - 12x son:",
        options: ["x = ±2", "x = 0", "x = ±4", "x = 12"],
        correct: 0
      },
      {
        id: 11,
        type: "practice",
        question: "Para f(x) = 2x³ - 3x² - 12x, un punto crítico es:",
        options: ["x = 2", "x = 3", "x = -1", "x = 0"],
        correct: 0
      },
      {
        id: 12,
        type: "practice",
        question: "Si f(x) = x⁴ - 4x², los puntos críticos son:",
        options: ["x = 0, ±√2", "x = ±2", "x = 0", "x = ±4"],
        correct: 0
      },
      {
        id: 13,
        type: "practice",
        question: "El mínimo de f(x) = x² - 8x + 15 ocurre en:",
        options: ["x = 4", "x = 8", "x = 15", "x = 2"],
        correct: 0
      },
      {
        id: 14,
        type: "practice",
        question: "Para f(x) = -2x² + 8x - 3, el máximo está en:",
        options: ["x = 2", "x = 4", "x = 8", "x = 3"],
        correct: 0
      },
      {
        id: 15,
        type: "practice",
        question: "Los puntos críticos de f(x) = x³ - 6x² + 9x son:",
        options: ["x = 1, x = 3", "x = 0, x = 6", "x = 2, x = 3", "x = 1, x = 9"],
        correct: 0
      },
      {
        id: 16,
        type: "practice",
        question: "Si f(x) = 3x² - 12x + 7, el mínimo ocurre en:",
        options: ["x = 2", "x = 4", "x = 3", "x = 7"],
        correct: 0
      },
      {
        id: 17,
        type: "practice",
        question: "Para f(x) = x⁴ - 8x², un punto crítico es:",
        options: ["x = 2", "x = 4", "x = 8", "x = 1"],
        correct: 0
      },
      {
        id: 18,
        type: "practice",
        question: "El máximo de f(x) = -x² + 10x - 16 está en:",
        options: ["x = 5", "x = 10", "x = 16", "x = 2"],
        correct: 0
      },
      {
        id: 19,
        type: "practice",
        question: "Los puntos críticos de f(x) = x³ - 9x son:",
        options: ["x = ±√3", "x = ±3", "x = 0", "x = ±9"],
        correct: 0
      },
      {
        id: 20,
        type: "practice",
        question: "Si f(x) = 4x² - 16x + 10, el mínimo ocurre en:",
        options: ["x = 2", "x = 4", "x = 16", "x = 10"],
        correct: 0
      }
    ]
  },
  {
    id: 5,
    unit: 3,
    title: "Integral Indefinida y Primitivas",
    description: "Aprende el concepto de antiderivada y las técnicas básicas de integración indefinida.",
    videoUrl: "https://www.youtube.com/embed/oUZXwALTIz4",
    questions: [
      {
        id: 1,
        type: "theory",
        question: "La integral indefinida de una función f(x) es:",
        options: [
          "Una familia de funciones cuya derivada es f(x)",
          "El área bajo la curva",
          "La derivada de f(x)",
          "Un número específico"
        ],
        correct: 0
      },
      {
        id: 2,
        type: "theory",
        question: "La constante de integración C aparece porque:",
        options: [
          "La derivada de una constante es cero",
          "Es un error de cálculo",
          "Siempre es igual a 1",
          "No es necesaria"
        ],
        correct: 0
      },
      {
        id: 3,
        type: "theory",
        question: "∫xⁿ dx es igual a:",
        options: [
          "xⁿ⁺¹/(n+1) + C, si n ≠ -1",
          "xⁿ + C",
          "nxⁿ⁻¹ + C",
          "xⁿ⁻¹ + C"
        ],
        correct: 0
      },
      {
        id: 4,
        type: "theory",
        question: "La integral de una constante k es:",
        options: [
          "kx + C",
          "k + C",
          "x + C",
          "0"
        ],
        correct: 0
      },
      {
        id: 5,
        type: "theory",
        question: "∫(f(x) + g(x))dx es igual a:",
        options: [
          "∫f(x)dx + ∫g(x)dx",
          "∫f(x)dx × ∫g(x)dx",
          "∫f(x)dx - ∫g(x)dx",
          "∫f(x)g(x)dx"
        ],
        correct: 0
      },
      {
        id: 6,
        type: "practice",
        question: "Calcula ∫3x² dx",
        options: ["x³ + C", "3x³ + C", "6x + C", "x²/2 + C"],
        correct: 0
      },
      {
        id: 7,
        type: "practice",
        question: "∫5 dx es igual a:",
        options: ["5x + C", "5 + C", "x + C", "0"],
        correct: 0
      },
      {
        id: 8,
        type: "practice",
        question: "Calcula ∫x⁴ dx",
        options: ["x⁵/5 + C", "x⁴ + C", "4x³ + C", "x³/3 + C"],
        correct: 0
      },
      {
        id: 9,
        type: "practice",
        question: "∫(2x + 3) dx es:",
        options: ["x² + 3x + C", "2x² + 3x + C", "x² + C", "2x + C"],
        correct: 0
      },
      {
        id: 10,
        type: "practice",
        question: "Calcula ∫6x⁵ dx",
        options: ["x⁶ + C", "6x⁶ + C", "30x⁴ + C", "x⁵/5 + C"],
        correct: 0
      },
      {
        id: 11,
        type: "practice",
        question: "∫(x² + 2x) dx es igual a:",
        options: ["x³/3 + x² + C", "x³ + 2x² + C", "2x + 2 + C", "x²/2 + x + C"],
        correct: 0
      },
      {
        id: 12,
        type: "practice",
        question: "Calcula ∫4x³ dx",
        options: ["x⁴ + C", "4x⁴ + C", "12x² + C", "x³/3 + C"],
        correct: 0
      },
      {
        id: 13,
        type: "practice",
        question: "∫(3x² - 2x + 1) dx es:",
        options: ["x³ - x² + x + C", "3x³ - 2x² + x + C", "6x - 2 + C", "x² - x + C"],
        correct: 0
      },
      {
        id: 14,
        type: "practice",
        question: "Calcula ∫8x dx",
        options: ["4x² + C", "8x² + C", "8x + C", "x²/2 + C"],
        correct: 0
      },
      {
        id: 15,
        type: "practice",
        question: "∫x⁶ dx es igual a:",
        options: ["x⁷/7 + C", "x⁶ + C", "6x⁵ + C", "x⁵/5 + C"],
        correct: 0
      },
      {
        id: 16,
        type: "practice",
        question: "Calcula ∫(5x⁴ + 3x²) dx",
        options: ["x⁵ + x³ + C", "5x⁵ + 3x³ + C", "20x³ + 6x + C", "x⁴ + x² + C"],
        correct: 0
      },
      {
        id: 17,
        type: "practice",
        question: "∫7x⁶ dx es:",
        options: ["x⁷ + C", "7x⁷ + C", "42x⁵ + C", "x⁶/6 + C"],
        correct: 0
      },
      {
        id: 18,
        type: "practice",
        question: "Calcula ∫(x³ - 4x) dx",
        options: ["x⁴/4 - 2x² + C", "x⁴ - 4x² + C", "3x² - 4 + C", "x³/3 - 2x + C"],
        correct: 0
      },
      {
        id: 19,
        type: "practice",
        question: "∫10x⁹ dx es igual a:",
        options: ["x¹⁰ + C", "10x¹⁰ + C", "90x⁸ + C", "x⁹/9 + C"],
        correct: 0
      },
      {
        id: 20,
        type: "practice",
        question: "Calcula ∫(2x⁵ - x³ + 4) dx",
        options: ["x⁶/3 - x⁴/4 + 4x + C", "2x⁶ - x⁴ + 4x + C", "10x⁴ - 3x² + C", "x⁵ - x³ + 4x + C"],
        correct: 0
      }
    ]
  },
  {
    id: 6,
    unit: 4,
    title: "Cálculo de Áreas",
    description: "Aplica las integrales definidas para calcular áreas bajo curvas y entre funciones.",
    videoUrl: "https://www.youtube.com/embed/rfG8ce4nNh0",
    questions: [
      {
        id: 1,
        type: "theory",
        question: "El área bajo una curva f(x) de a hasta b se calcula con:",
        options: [
          "∫ₐᵇ f(x) dx",
          "f(b) - f(a)",
          "∫f(x) dx",
          "f'(x)"
        ],
        correct: 0
      },
      {
        id: 2,
        type: "theory",
        question: "Si f(x) ≥ 0 en [a,b], entonces ∫ₐᵇ f(x) dx representa:",
        options: [
          "El área bajo la curva",
          "La pendiente de la curva",
          "El volumen del sólido",
          "La longitud de la curva"
        ],
        correct: 0
      },
      {
        id: 3,
        type: "theory",
        question: "El área entre dos curvas f(x) y g(x) donde f(x) ≥ g(x) es:",
        options: [
          "∫ₐᵇ [f(x) - g(x)] dx",
          "∫ₐᵇ [f(x) + g(x)] dx",
          "∫ₐᵇ f(x) dx - ∫ₐᵇ g(x) dx",
          "f(b) - g(a)"
        ],
        correct: 0
      },
      {
        id: 4,
        type: "theory",
        question: "El Teorema Fundamental del Cálculo establece que:",
        options: [
          "∫ₐᵇ f(x) dx = F(b) - F(a), donde F'(x) = f(x)",
          "∫f(x) dx = f'(x)",
          "d/dx ∫f(x) dx = 0",
          "∫ₐᵇ f(x) dx = f(a) + f(b)"
        ],
        correct: 0
      },
      {
        id: 5,
        type: "theory",
        question: "Si ∫ₐᵇ f(x) dx < 0, significa que:",
        options: [
          "El área está bajo el eje x",
          "La función es negativa",
          "Hay un error en el cálculo",
          "El área es positiva"
        ],
        correct: 0
      },
      {
        id: 6,
        type: "practice",
        question: "Calcula el área bajo f(x) = x de 0 a 2",
        options: ["2", "4", "1", "8"],
        correct: 0
      },
      {
        id: 7,
        type: "practice",
        question: "El área bajo f(x) = x² de 0 a 3 es:",
        options: ["9", "27", "6", "3"],
        correct: 0
      },
      {
        id: 8,
        type: "practice",
        question: "Calcula ∫₀² 4 dx",
        options: ["8", "4", "2", "16"],
        correct: 0
      },
      {
        id: 9,
        type: "practice",
        question: "El área bajo f(x) = 2x de 1 a 3 es:",
        options: ["8", "6", "4", "12"],
        correct: 0
      },
      {
        id: 10,
        type: "practice",
        question: "Calcula ∫₁³ x² dx",
        options: ["26/3", "9", "8", "27"],
        correct: 0
      },
      {
        id: 11,
        type: "practice",
        question: "El área bajo f(x) = 3x² de 0 a 2 es:",
        options: ["8", "12", "6", "24"],
        correct: 0
      },
      {
        id: 12,
        type: "practice",
        question: "Calcula ∫₀¹ (x + 1) dx",
        options: ["3/2", "1", "2", "1/2"],
        correct: 0
      },
      {
        id: 13,
        type: "practice",
        question: "El área bajo f(x) = x³ de 0 a 2 es:",
        options: ["4", "8", "16", "2"],
        correct: 0
      },
      {
        id: 14,
        type: "practice",
        question: "Calcula ∫₁² 2x dx",
        options: ["3", "4", "2", "6"],
        correct: 0
      },
      {
        id: 15,
        type: "practice",
        question: "El área bajo f(x) = 5 de 0 a 4 es:",
        options: ["20", "5", "4", "25"],
        correct: 0
      },
      {
        id: 16,
        type: "practice",
        question: "Calcula ∫₀³ x dx",
        options: ["9/2", "3", "9", "6"],
        correct: 0
      },
      {
        id: 17,
        type: "practice",
        question: "El área bajo f(x) = x² + 1 de 0 a 1 es:",
        options: ["4/3", "1", "2", "3/2"],
        correct: 0
      },
      {
        id: 18,
        type: "practice",
        question: "Calcula ∫₁⁴ 3 dx",
        options: ["9", "12", "3", "4"],
        correct: 0
      },
      {
        id: 19,
        type: "practice",
        question: "El área bajo f(x) = 4x de 0 a 2 es:",
        options: ["8", "16", "4", "12"],
        correct: 0
      },
      {
        id: 20,
        type: "practice",
        question: "Calcula ∫₀² (2x + 1) dx",
        options: ["6", "4", "8", "5"],
        correct: 0
      }
    ]
  }
];