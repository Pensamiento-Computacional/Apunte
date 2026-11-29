import { TIPO_PASO } from "./progreso.js";

// extra admite:
// bloquesFijos: bloques que son notación o no corren; se muestran fijos.
// imagenesComoCodigo: imágenes del apunte que se reemplazan por código ejecutable.
// bloquesReemplazados: bloques del apunte que en el modo guiado empiezan con otro código.
// archivos: nombres de los archivos de ejemplo de la unidad con los que arrancan los bloques del paso.
const MATERIAS = [
  "materias = {}",
  'materias["lunes"] = [6103, 7540]',
  'materias["martes"] = [6201]',
  'materias["miércoles"] = [6103, 7540]',
  'materias["jueves"] = []',
  'materias["viernes"] = [6201]',
].join("\n");

const DOMINIOS = 'dominios = {"ar": "Argentina", "es": "España", "tv": "Tuvalu"}';

// Cada celda arranca con el diccionario completo: si lo cambiaron en otra celda, el resultado no cambia.
const conMaterias = (bloques) =>
  Object.fromEntries(
    bloques.map((bloque) => [
      bloque,
      `materias = {'lunes': [6103, 7540], 'martes': [6201], 'miércoles': [6103, 7540], 'jueves': [], 'viernes': [6201]}\n${bloque}`,
    ])
  );

// Cada bloque de la Unidad 5 arranca con los archivos que usa su paso (archivos del paso), siempre
// iguales: así el resultado no depende de qué bloques se corrieron antes.
const ARCHIVOS_U5 = {
  "alumnos.txt": "línea número 0 \nlínea número 1 \nlínea número 2 \nlínea número 3 \nlínea número 4 \n",
  "poema.txt":
    "En un lugar de la Mancha,\nde cuyo nombre no quiero acordarme,\nno ha mucho tiempo que vivía un hidalgo\nde los de lanza en astillero.\n",
  "alumnos_nuevo.txt": "línea número 0 \nlínea número 1 \nlínea número 2 \nlínea número 3 \nlínea número 4 \n",
  "registro.txt":
    "inicio del sistema\nerror: no se encontró la impresora\nusuario conectado\nerror: sin conexión a internet\nfin del día\n",
  "resultado.txt": "Total de palabras: 13",
  "texto.txt": "Hola mundo\nEste es un archivo de prueba\ncon varias líneas de texto\n",
};

// Los ejemplos del apunte usan ruta_archivo o ruta_archivo_nuevo sin definirlas en el mismo bloque.
const conVariable = (definicion, bloques) =>
  Object.fromEntries(bloques.map((bloque) => [bloque, `${definicion}\n${bloque}`]));
const conRuta = (bloques) => conVariable('ruta_archivo = "alumnos.txt"', bloques);
const conRutaNueva = (bloques) => conVariable('ruta_archivo_nuevo = "alumnos_nuevo.txt"', bloques);

// Los ejemplos de contar_palabras sólo definen la función; en el modo guiado también la llaman,
// para que se vea el archivo que escribe.
const CONTAR_PALABRAS_1 =
  "# Abrimos el archivo de texto\ndef contar_palabras(ruta_texto): # La función puede recibir \"texto.txt\"\n  archivo = open(ruta_texto, 'r')\n  lineas = archivo.readlines()\n  archivo.close()\n\n  # Contamos las palabras de cada línea\n  total_palabras = 0\n  for linea in lineas:\n    palabras = linea.strip('\\n').split(\" \")\n    total_palabras += len(palabras)\n\n  # Guardamos el resultado en un nuevo archivo\n  ruta_archivo_resultado = \"resultado.txt\"\n  archivo = open(ruta_archivo_resultado, 'w')\n  archivo.write(f\"Total de palabras: {total_palabras}\")\n  archivo.close()";
const CONTAR_PALABRAS_2 =
  "# Abrimos el archivo de texto\ndef contar_palabras(ruta_texto): # La función puede recibir \"texto.txt\"\n  with open(ruta_texto, 'r') as archivo: # usamos with open\n    contenido = archivo.read()\n\n  # Contamos las palabras del contenido completo\n  palabras = contenido.split()\n  total_palabras = len(palabras)\n\n  # Guardamos el resultado en un nuevo archivo\n  ruta_archivo_resultado = \"resultado.txt\"\n  with open(ruta_archivo_resultado, 'w') as archivo_destino:\n    archivo_destino.write(f\"Total de palabras: {total_palabras}\")";
const conLlamadaAContarPalabras = (bloques) =>
  Object.fromEntries(bloques.map((bloque) => [bloque, `${bloque}\n\ncontar_palabras("texto.txt")`]));

const LEER_LINEA_POR_LINEA =
  "archivo = open(ruta_archivo)\nlinea = archivo.readline()\n\nwhile linea != '':\n  # hacer algo con la línea\n  linea = archivo.readline()\n\narchivo.close()";

// Los archivos con los que arrancan los bloques de un paso. null si la unidad no trabaja con archivos.
export function archivosDelPaso(unidad, paso) {
  if (!unidad.archivos) return null;
  return Object.fromEntries((paso.archivos ?? []).map((nombre) => [nombre, unidad.archivos[nombre]]));
}

// Las líneas vacías al final de un bloque no cuentan: el parser de markdown las descarta.
export function codigoInicial(paso, fuente) {
  const reemplazo = Object.entries(paso.bloquesReemplazados ?? {}).find(
    ([original]) => original.trimEnd() === fuente.trimEnd()
  );
  return reemplazo?.[1] ?? fuente;
}

const lectura = (id, titulo, secciones, extra = {}) => ({
  id,
  tipo: TIPO_PASO.LECTURA,
  titulo,
  secciones,
  ...extra,
});

// correcta: índice de la opción correcta.
const pregunta = (texto, opciones, correcta, explicacion) => ({ pregunta: texto, opciones, correcta, explicacion });

// Un chequeo se completa cuando se respondieron bien todas sus preguntas.
const chequeo = (id, titulo, preguntas) => ({
  id,
  tipo: TIPO_PASO.CHEQUEO,
  titulo,
  preguntas,
});

// Los ejemplos de slicing del apunte son capturas de pantalla; acá se muestran como código ejecutable.
const slice = (lineas) => `#     [start : end : step]\n\npalabra = "pensamiento"\n\n${lineas}`;

const PLANTILLA_IF = "if <expresion>:\n    <cuerpo>";

export const SITIO = "https://pensamientocomputacional.dev.ar/";

// Los ejercicios se resuelven fuera de esta página: el paso sólo indica cuáles
// y enlaza a la sección de la guía en el sitio.
// cierre: texto del apunte que se muestra debajo de la consigna ({ id, desde }).
const ejercicios = (id, titulo, consigna, guia, seccion, cierre = null) => ({
  id,
  tipo: TIPO_PASO.EJERCICIOS,
  titulo,
  consigna,
  guia,
  seccion,
  ...(cierre && { cierre }),
});

// Los enlaces internos del apunte (#ciclo-for) nombran una sección; acá se busca el paso que la muestra.
export function pasoDeSeccion(plan, idSeccion) {
  for (const unidad of plan.unidades) {
    const paso = unidad.pasos.find((p) => p.secciones?.some((s) => s.id === idSeccion));
    if (paso) return { unidad, paso };
  }
  return null;
}

export function textoUnidades(unidades) {
  const numeros = unidades.map((u) => u.numero);
  if (numeros.length === 1) return `Unidad ${numeros[0]}`;
  if (numeros.length === 2) return `Unidades ${numeros[0]} y ${numeros[1]}`;
  return `Unidades ${numeros[0]} a ${numeros.at(-1)}`;
}

export const PLAN = {
  version: 1,
  unidades: [
    {
      id: "u1",
      numero: 1,
      titulo: "Introducción a la Algoritmia y a la Programación",
      fuente: "unidad_1.qmd",
      video: "https://www.youtube.com/watch?v=94kWDFmxUak&list=PLREanPs7CWghISlGW_nXf-pTbtnBpveow",
      pasos: [
        lectura("computadora", "La computadora", [
          { id: "introducción", soloIntro: true },
          { id: "la-computadora" },
          { id: "software-y-hardware" },
          { id: "sistema-operativo" },
        ]),
        lectura("algoritmo", "Algoritmos", [{ id: "algoritmo" }]),
        chequeo("chequeo-algoritmo", "Chequeo rápido", [
          pregunta(
            "¿Cuál de estas frases describe a un algoritmo?",
            ["Una serie finita de pasos precisos para alcanzar un objetivo.", "Un programa que sólo puede ejecutar una computadora.", "Una lista de pasos que puede ser ambigua si el objetivo queda claro."],
            0,
            "Un algoritmo no necesita una computadora, y sus pasos tienen que ser precisos: nada de ambigüedades."
          ),
          pregunta(
            "¿Qué quiere decir que los pasos de un algoritmo sean «finitos»?",
            ["Que el algoritmo tiene pocos pasos.", "Que en algún momento el algoritmo tiene que terminar.", "Que el algoritmo sólo sirve para un problema puntual."],
            1,
            "Los pasos no pueden ser infinitos: en algún momento el algoritmo termina."
          ),
          pregunta(
            "Al crear un algoritmo, ¿cuál es el primer paso?",
            ["Dividir el problema en partes.", "Escribir la versión final y probarla.", "Analizar el problema: entender el objetivo y sus casos puntuales."],
            2,
            "Primero hay que entender qué se pide. Después vienen el borrador, la división en partes y el ensamble."
          ),
        ]),
        ejercicios(
          "guia-1-descomposicion",
          "Ejercicios de descomposición",
          "Antes de pasar a programas y lenguajes, resolvé los ejercicios 1 al 10 de la Guía 1. Son sin código: alcanza con escribir los pasos.",
          "guias/_guia_1.qmd",
          "ejercicios-de-descomposición"
        ),
        lectura("programas", "Programas y lenguajes", [
          { id: "programa" },
          { id: "lenguaje-de-programación" },
          { id: "entorno-de-desarrollo" },
        ]),
        lectura("python", "Python y el primer programa", [
          { id: "lenguaje-python", soloIntro: true },
          { id: "hola-mundo" },
        ]),
        chequeo("chequeo-print", "Chequeo rápido", [
          pregunta(
            "Si ejecutás print(\"Hola, Mundo!\"), ¿qué aparece en pantalla?",
            ["\"Hola, Mundo!\" (con las comillas)", "Nada: hace falta un return", "Hola, Mundo!"],
            2,
            "Las comillas indican que es un texto literal, pero no se imprimen."
          ),
          pregunta(
            "¿Qué es un programa?",
            ["Cualquier serie de pasos, aunque nadie la pueda ejecutar.", "Un algoritmo escrito en un lenguaje de programación.", "El componente físico de una computadora."],
            1,
            "Un programa es un algoritmo escrito en un lenguaje de programación, para que una computadora lo pueda ejecutar."
          ),
          pregunta(
            "¿Por qué un lenguaje de programación no admite ambigüedades?",
            ["Porque sólo lo usan personas expertas.", "Porque la computadora interpreta las instrucciones al pie de la letra, sin sentido común.", "Porque Python corrige solo lo que está mal escrito."],
            1,
            "La computadora no adivina lo que quisimos decir: hace exactamente lo que dice cada instrucción."
          ),
        ]),
        lectura("colab", "Google Colab", [{ id: "anexo-google-colab" }]),
        ejercicios(
          "guia-1-primer-programa",
          "Tu primer programa",
          "Para cerrar la unidad, resolvé el ejercicio 11 de la Guía 1: tu primer programa en Colab.",
          "guias/_guia_1.qmd",
          "primer-programa"
        ),
      ],
    },
    {
      id: "u2",
      numero: 2,
      // En la Unidad 1 todavía no vieron Colab ni variables: el aviso de los bloques no las nombra.
      yaVieronVariables: true,
      titulo: "Tipos de Datos, Expresiones y Funciones",
      fuente: "unidad_2.qmd",
      video: "https://www.youtube.com/watch?v=prcbKZAof0I&list=PLREanPs7CWghIQVmvKHdMOW1sAtdbuHDs",
      pasos: [
        lectura("flujo", "Flujo de control", [
          { id: "sentencias-básicas", soloIntro: true },
          { id: "flujo-de-control-de-un-programa" },
        ]),
        lectura("valores", "Valores y tipos", [{ id: "valores-y-tipos" }]),
        lectura("variables", "Variables", [{ id: "variables" }]),
        chequeo("chequeo-variables", "Chequeo rápido", [
          pregunta(
            "x = 5\ny = x + 2\nprint(y * 2)\n\n¿Qué se imprime?",
            ["7", "14", "x + 2 * 2"],
            1,
            "y guarda 7 (5 + 2), y después se imprime 7 * 2 = 14."
          ),
          pregunta(
            "¿De qué tipo es el valor 3.5?",
            ["int", "float", "str"],
            1,
            "Los números con parte decimal son float; los enteros, int."
          ),
          pregunta(
            "print(\"primero\")\nprint(\"segundo\")\n\n¿En qué orden se imprimen los textos?",
            ["segundo y después primero", "primero y después segundo", "Los dos a la vez, en el mismo renglón"],
            1,
            "Python ejecuta las líneas de arriba hacia abajo, una después de la otra."
          ),
        ]),
        ejercicios(
          "guia-2-primeros",
          "Primeros programas",
          "Antes de ver funciones, resolvé los ejercicios 1 al 7 de la Guía 2.",
          "guias/_guia_2.qmd",
          "ejercicios-de-programación"
        ),
        lectura("funciones", "Funciones", [{ id: "funciones" }]),
        chequeo("chequeo-return", "Chequeo rápido", [
          pregunta(
            "¿Qué diferencia hay entre return y print dentro de una función?",
            ["Ninguna: las dos muestran el resultado.", "print devuelve el valor y return lo muestra en pantalla.", "return devuelve el valor a quien llamó la función; print sólo lo muestra en pantalla."],
            2,
            "Las funciones de la guía devuelven con return, salvo que el enunciado diga \"imprimir\"."
          ),
          pregunta(
            "def Saludar():\n    return \"Hola\"\n\nprint(saludar())\n\n¿Qué pasa al ejecutarlo?",
            ["Da un error: saludar no está definida", "Imprime Hola", "Imprime saludar"],
            0,
            "Python distingue mayúsculas de minúsculas: Saludar y saludar son nombres distintos."
          ),
          pregunta(
            "def doble(x):\nreturn x * 2\n\n¿Qué pasa al ejecutarlo?",
            ["Funciona igual: la sangría es opcional", "Define la función, pero devuelve None", "Da un error: el cuerpo de la función tiene que tener sangría"],
            2,
            "La sangría indica qué líneas forman parte de la función. Sin ella, Python no sabe dónde empieza el cuerpo."
          ),
        ]),
        lectura("input", "Ingreso de datos", [{ id: "ingreso-de-datos-por-consola" }]),
        lectura("buenas-practicas", "Buenas prácticas", [
          { id: "sobre-comentarios" },
          { id: "sobre-convención-de-nombres" },
          { id: "sobre-ordenamiento-de-código" },
          { id: "sobre-uso-de-parámetros-en-funciones" },
        ]),
        ejercicios(
          "guia-2-funciones",
          "Funciones",
          "Antes de seguir con tipos de datos, resolvé los ejercicios 8 al 15 de la Guía 2. Desde acá, todo va dentro de funciones.",
          "guias/_guia_2.qmd",
          "ejercicios-de-programación"
        ),
        lectura(
          "tipos",
          "Tipos de datos y operadores",
          [{ id: "datos-simples" }, { id: "operadores-numéricos" }, { id: "operadores-de-texto" }],
          {
            bloquesFijos: ["[start : end : step]"],
            imagenesComoCodigo: {
              "./imgs/unidad_2/slice1.png": slice("print(palabra[1:3])"),
              "./imgs/unidad_2/slice2.png": slice("print(palabra[3:7])"),
              "./imgs/unidad_2/slice3.png": slice("print(palabra[:3])\nprint(palabra[3:])"),
              "./imgs/unidad_2/slice4.png": slice("print(palabra[0:10:2])"),
            },
          }
        ),
        chequeo("chequeo-slices", "Chequeo rápido", [
          pregunta(
            "¿Qué devuelve \"Hola\"[1:3]?",
            ["\"Ho\"", "\"ol\"", "\"ola\""],
            1,
            "Arranca en el índice 1 (incluido) y termina en el 3 (excluido): las posiciones 1 y 2."
          ),
          pregunta(
            "print(7 // 2, 7 % 2)\n\n¿Qué se imprime?",
            ["3 1", "3.5 1", "3 0.5"],
            0,
            "// es la división entera (7 // 2 = 3) y % es el resto (7 % 2 = 1)."
          ),
          pregunta(
            "¿Cuál de estos nombres de variable sigue la convención de la materia?",
            ["PrecioTotal", "preciototal", "precio_total"],
            2,
            "En Python se usa snake_case: todas las palabras en minúscula, unidas con guiones bajos."
          ),
        ]),
        lectura("casteo", "Input y casteo", [{ id: "input-y-casteo" }], {
          // Errata del apunte: usa edad_nueva sin definirla, y el texto dice que este código funciona.
          bloquesFijos: ['edad = input("Indique su edad: ")\nprint("Su edad es:", edad_nueva)'],
        }),
        chequeo("chequeo-casteo", "Chequeo rápido", [
          pregunta(
            "edad = input(\"Edad: \")\nprint(edad + 1)\n\nSi el usuario escribe 20, ¿qué pasa?",
            ["Imprime 21", "Imprime 201", "Da un error: input devuelve un string"],
            2,
            "input siempre devuelve un str. Para sumar hay que castear: int(input(...))."
          ),
          pregunta(
            "nombre = \"Ana\"\nedad = 20\nprint(f\"{nombre} tiene {edad} años\")\n\n¿Qué se imprime?",
            ["{nombre} tiene {edad} años", "nombre tiene edad años", "Ana tiene 20 años"],
            2,
            "En un fstring, lo que va entre llaves se reemplaza por el valor de la variable."
          ),
          pregunta(
            "print(float(\"2.5\") + 1)\n\n¿Qué se imprime?",
            ["3.5", "2.51", "Da un error"],
            0,
            "float(\"2.5\") convierte el texto en el número 2.5, y se le puede sumar 1."
          ),
        ]),
        ejercicios(
          "guia-2-cierre",
          "Cierre de la unidad",
          "Para terminar la unidad, resolvé los ejercicios 16 al 19 y los 3 de Evaluación de Código de la Guía 2.",
          "guias/_guia_2.qmd",
          "ejercicios-de-programación"
        ),
        lectura(
          "bonus",
          "Bonus: funciones predefinidas",
          [{ id: "bonus-track-algunas-funciones-predefinidas-de-python" }],
          { opcional: true }
        ),
      ],
    },
    {
      id: "u3",
      numero: 3,
      yaVieronVariables: true,
      titulo: "Estructuras de Control",
      fuente: "unidad_3.qmd",
      video: "https://www.youtube.com/watch?v=PVMbwW373pM&list=PLREanPs7CWggJ7WeWBg2mnI4U7jvzaPhT",
      pasos: [
        lectura(
          "booleanos",
          "Expresiones booleanas",
          [{ id: "decisiones", soloIntro: true }, { id: "expresiones-booleanas" }, { id: "operadores-de-comparación" }],
          { bloquesFijos: [PLANTILLA_IF] }
        ),
        lectura("logicos", "Operadores lógicos", [{ id: "operadores-lógicos" }]),
        chequeo("chequeo-logicos", "Chequeo rápido", [
          pregunta(
            "x = 15\nprint(x > 10 and x % 2 == 0)\n\n¿Qué se imprime?",
            ["True", "15", "False"],
            2,
            "x > 10 es True, pero x % 2 == 0 es False porque 15 es impar. Con and, alcanza un False para que todo sea False."
          ),
          pregunta(
            "x = 15\nprint(x < 0 or x > 10)\n\n¿Qué se imprime?",
            ["True", "False", "15"],
            0,
            "x < 0 es False, pero x > 10 es True. Con or, alcanza un True para que todo sea True."
          ),
          pregunta(
            "print(10 >= 10)\n\n¿Qué se imprime?",
            ["False", "Da un error", "True"],
            2,
            ">= significa «mayor o igual»: 10 es igual a 10, así que la comparación es True."
          ),
        ]),
        lectura(
          "if",
          "If, else y elif",
          [{ id: "comparaciones-simples" }, { id: "múltiples-decisiones-consecutivas." }],
          {
            bloquesFijos: [
              PLANTILLA_IF,
              "if <expresion>:\n    <cuerpo>\nelse:\n    <cuerpo>",
              "if x == 0:",
              "if not x:",
              "if x is None:",
            ],
          }
        ),
        chequeo("chequeo-elif", "Chequeo rápido", [
          pregunta(
            "def clasificar(x):\n    if x > 10:\n        return \"grande\"\n    elif x > 5:\n        return \"mediano\"\n    else:\n        return \"chico\"\n\n¿Qué devuelve clasificar(20)?",
            ["\"mediano\"", "\"grande\"", "\"grande\" y después \"mediano\""],
            1,
            "20 > 10 es True, así que se ejecuta el cuerpo del if y no se evalúa nada más. De un if-elif-else se ejecuta una sola rama."
          ),
          pregunta(
            "x = 3\nif x > 5:\n    print(\"grande\")\nprint(\"fin\")\n\n¿Qué se imprime?",
            ["grande y después fin", "Nada", "fin"],
            2,
            "La condición es False, así que no se ejecuta el cuerpo del if. print(\"fin\") está fuera del if y se ejecuta siempre."
          ),
          pregunta(
            "x = 7\nif x > 5:\n    print(\"A\")\nif x > 3:\n    print(\"B\")\n\n¿Qué se imprime?",
            ["A y después B", "Sólo A", "Sólo B"],
            0,
            "Son dos if separados, no un if-elif: Python evalúa los dos, y las dos condiciones son True."
          ),
        ]),
        ejercicios(
          "guia-3-decisiones",
          "Decisiones",
          "Antes de ver ciclos, resolvé los ejercicios 1 al 7 de Decisiones (3.1) de la Guía 3.",
          "guias/_guia_3.qmd",
          "decisiones"
        ),
        lectura(
          "for",
          "Ciclo for",
          [{ id: "ciclos-y-rangos", soloIntro: true }, { id: "ciclo-for" }],
          { bloquesFijos: ["for <nombre> in <expresion>:\n    <cuerpo>"] }
        ),
        chequeo("chequeo-range", "Chequeo rápido", [
          pregunta(
            "for i in range(2, 10, 3):\n    print(i)\n\n¿Qué números se imprimen?",
            ["2, 5, 8, 11", "3, 6, 9", "2, 5, 8"],
            2,
            "Arranca en 2 y suma de a 3 mientras no llegue a 10: 2, 5 y 8. El 10 nunca se incluye."
          ),
          pregunta(
            "¿Qué números genera range(4)?",
            ["1, 2, 3, 4", "0, 1, 2, 3, 4", "0, 1, 2, 3"],
            2,
            "Si no se indica el inicio, range arranca en 0. El final (4) no se incluye."
          ),
          pregunta(
            "for letra in \"sol\":\n    print(letra)\n\n¿Qué se imprime?",
            ["s, o y l, cada una en un renglón", "sol", "Da un error: un string no se puede recorrer"],
            0,
            "Una palabra es iterable: el for la recorre caracter por caracter."
          ),
        ]),
        lectura("while", "Ciclo while", [{ id: "ciclo-while" }], {
          // Ciclos infinitos a propósito: se muestran, no se corren.
          bloquesFijos: [
            "while <expresion>:\n    <cuerpo>",
            'while True: # más adelante sobre el uso de `while True`\n    print("Hola")',
            "i = 0\nwhile i < 10:\n    print(i) # el valor de i nunca cambia",
          ],
        }),
        chequeo("chequeo-while", "Chequeo rápido", [
          pregunta(
            "i = 0\nwhile i < 3:\n    print(i)\n\n¿Qué pasa al ejecutarlo?",
            ["Imprime 0, 1 y 2", "No imprime nada", "Imprime 0 para siempre"],
            2,
            "Falta el paso: i nunca cambia, la condición siempre es True y el ciclo no termina."
          ),
          pregunta(
            "i = 0\nwhile i < 3:\n    i = i + 1\nprint(i)\n\n¿Qué se imprime?",
            ["2", "0, 1 y 2", "3"],
            2,
            "El ciclo sigue mientras i < 3. Cuando i llega a 3, la condición es False y recién ahí se ejecuta el print."
          ),
          pregunta(
            "n = 10\nwhile n > 0:\n    n = n - 4\nprint(n)\n\n¿Qué se imprime?",
            ["-2", "2", "0"],
            0,
            "n pasa por 10, 6 y 2. Como 2 > 0, se resta otra vez y queda -2. Ahí la condición es False y el ciclo termina."
          ),
        ]),
        ejercicios(
          "guia-3-ciclos-primeros",
          "Primeros ciclos",
          "Antes de ver break y continue, resolvé los ejercicios 1 al 5 de Ciclos (3.2) de la Guía 3.",
          "guias/_guia_3.qmd",
          "ciclos"
        ),
        lectura("break-continue", "Break, continue y return", [{ id: "break-continue-y-return" }]),
        lectura("consideraciones", "Buenas prácticas con while", [{ id: "consideraciones-del-while" }], {
          bloquesFijos: [
            "while <condicion>:\n  <cuerpo>\n\n<codigo cuando ya no se cumple la condición>",
            'if numero == 3:\n  print("El número es 3")',
            'else:\n  print("El número no es 3")',
            "while <condicion>:\n  <cuerpo>",
            "<setear condición>\n\nwhile <condición>:\n  <hacer algo>\n  <actualizar condición/es>",
          ],
        }),
        ejercicios(
          "guia-3-cierre",
          "Cierre de la unidad",
          "Para terminar la unidad, resolvé los ejercicios 6 al 12 de Ciclos (3.2) y los 3 de Evaluación de Código (3.3) de la Guía 3.",
          "guias/_guia_3.qmd",
          "ciclos"
        ),
      ],
    },
    {
      id: "u4",
      numero: 4,
      yaVieronVariables: true,
      titulo: "Tipos de Estructuras de Datos",
      fuente: "unidad_4.qmd",
      video: "https://www.youtube.com/watch?v=PreFwGCD5xM&list=PLREanPs7CWggmxukv8izOFXpvlM2NLT43",
      pasos: [
        lectura("secuencias", "Secuencias y cadenas", [
          { id: "introducción-secuencias" },
          { id: "rangos" },
          { id: "cadenas-de-caracteres", soloIntro: true },
        ]),
        lectura("metodos-cadenas", "Métodos de cadenas", [{ id: "métodos-de-cadenas-de-caracteres" }]),
        chequeo("chequeo-cadenas", "Chequeo rápido", [
          pregunta(
            "s = \"Python\"\nprint(s[-1] + s[:2])\n\n¿Qué se imprime?",
            ["nPy", "nPyt", "Pyn"],
            0,
            "s[-1] es el último caracter (\"n\") y s[:2] son los dos primeros (\"Py\")."
          ),
          pregunta(
            "print(\"Hola mundo\".find(\"z\"))\n\n¿Qué se imprime?",
            ["0", "-1", "Da un error"],
            1,
            "find devuelve -1 cuando no encuentra la subcadena. index, en cambio, da un error."
          ),
          pregunta(
            "s = \"hola\"\ns[0] = \"H\"\n\n¿Qué pasa al ejecutarlo?",
            ["s pasa a ser \"Hola\"", "s sigue siendo \"hola\", sin error", "Da un error: los strings no se pueden modificar"],
            2,
            "Los strings son inmutables. Para cambiar un caracter hay que crear una cadena nueva."
          ),
        ]),
        ejercicios(
          "guia-4-cadenas",
          "Cadenas de caracteres",
          "Antes de ver tuplas y listas, resolvé los ejercicios 1 al 4 de Cadenas de caracteres (4.1) de la Guía 4.",
          "guias/_guia_4.qmd",
          "cadenas-de-caracteres"
        ),
        lectura("tuplas", "Tuplas", [{ id: "tuplas" }]),
        chequeo("chequeo-tuplas", "Chequeo rápido", [
          pregunta(
            "¿Cuál de estas es una tupla de un solo elemento?",
            ["(5)", "(5,)", "[5]"],
            1,
            "Sin la coma, (5) es el número 5 entre paréntesis. [5] es una lista."
          ),
          pregunta(
            "a, b = (1, 2, 3)\n\n¿Qué pasa al ejecutarlo?",
            ["a vale 1 y b vale 2", "a vale 1 y b vale (2, 3)", "Da un error: hay más valores que variables"],
            2,
            "Para desempaquetar, la cantidad de variables tiene que ser igual a la cantidad de elementos de la tupla."
          ),
          pregunta(
            "print(len(((1, 2), (3, 4), 5)))\n\n¿Qué se imprime?",
            ["5", "2", "3"],
            2,
            "La tupla de afuera tiene 3 elementos: (1, 2), (3, 4) y 5. len no cuenta lo que hay dentro de las tuplas anidadas."
          ),
        ]),
        lectura("listas", "Listas", [
          { id: "listas", soloIntro: true },
          { id: "longitud-de-una-lista" },
          { id: "listas-como-secuencias" },
          { id: "listas-como-mutables" },
          { id: "referencias-de-listas" },
        ]),
        chequeo("chequeo-referencias", "Chequeo rápido", [
          pregunta(
            "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)\n\n¿Qué se imprime?",
            ["[1, 2, 3]", "[1, 2, 3, 4]", "Da un error"],
            1,
            "b = a no copia la lista: a y b son la misma lista. Para tener una copia hay que usar a.copy()."
          ),
          pregunta(
            "lista = [1, 2, 3]\nlista.append([4, 5])\nprint(len(lista))\n\n¿Qué se imprime?",
            ["4", "5", "3"],
            0,
            "append agrega un solo elemento al final. Acá ese elemento es la lista [4, 5]."
          ),
          pregunta(
            "lista = [10, 20, 30]\nx = lista.pop()\nprint(x, lista)\n\n¿Qué se imprime?",
            ["30 [10, 20]", "10 [20, 30]", "30 [10, 20, 30]"],
            0,
            "pop() quita el último elemento de la lista y lo devuelve."
          ),
        ]),
        lectura("listas-recorrer", "Buscar, recorrer y ordenar listas", [
          { id: "búsqueda-de-elementos-en-una-lista" },
          { id: "iterando-sobre-listas" },
          { id: "ordenando-listas" },
          { id: "listas-anidadas" },
        ]),
        ejercicios(
          "guia-4-listas",
          "Tuplas y listas",
          "Antes de seguir, resolvé los ejercicios 5 al 9 de Cadenas de caracteres (4.1) y los ejercicios 1 al 11 de Rangos, Tuplas y Listas (4.2) de la Guía 4.",
          "guias/_guia_4.qmd",
          "rangos-tuplas-y-listas"
        ),
        lectura(
          "operaciones",
          "Listas, cadenas y operaciones",
          [{ id: "listas-y-cadenas" }, { id: "operaciones-de-las-secuencias", soloIntro: true }],
          { bloquesFijos: ["<separador>.join(<lista>)"] }
        ),
        lectura("map-filter", "Map y filter", [{ id: "map" }, { id: "filter" }], {
          bloquesFijos: ["map(<funcion>, <secuencia>)", "filter(<funcion>, <secuencia>)"],
        }),
        chequeo("chequeo-filter", "Chequeo rápido", [
          pregunta(
            "def es_corta(palabra):\n    return len(palabra) <= 3\n\nprint(list(filter(es_corta, [\"sol\", \"luna\", \"mar\"])))\n\n¿Qué se imprime?",
            ["[True, False, True]", "['luna']", "['sol', 'mar']"],
            2,
            "filter se queda con los elementos para los que la función devuelve True. [True, False, True] es lo que daría map."
          ),
          pregunta(
            "def doble(x):\n    return x * 2\n\nprint(list(map(doble, [1, 2, 3])))\n\n¿Qué se imprime?",
            ["[1, 2, 3, 1, 2, 3]", "[2, 4, 6]", "12"],
            1,
            "map aplica la función a cada elemento y junta los resultados."
          ),
          pregunta(
            "print(\"-\".join([\"a\", \"b\", \"c\"]))\n\n¿Qué se imprime?",
            ["-a-b-c-", "abc", "a-b-c"],
            2,
            "join pone el separador sólo entre los elementos, no al principio ni al final."
          ),
        ]),
        ejercicios(
          "guia-4-operaciones",
          "Más listas",
          "Antes de ver diccionarios, resolvé los ejercicios 12 al 20 de Rangos, Tuplas y Listas (4.2) de la Guía 4.",
          "guias/_guia_4.qmd",
          "rangos-tuplas-y-listas"
        ),
        lectura(
          "diccionarios",
          "Diccionarios",
          [
            { id: "diccionarios", soloIntro: true },
            { id: "diccionarios-en-python" },
            { id: "accediendo-a-los-valores-de-un-diccionario" },
            { id: "iterando-elementos-del-diccionario" },
          ],
          {
            bloquesReemplazados: {
              [MATERIAS]: `${MATERIAS}\n\nprint(materias)`,
              "print(type(dominios))": `${DOMINIOS}\nprint(type(dominios))`,
              ...conMaterias([
                'cods_lunes = materias["lunes"]\nprint(cods_lunes)',
                'print(materias["sábado"])',
                'if "sábado" in materias:\n    print(materias["sábado"])\nelse:\n    print("No hay clases el sábado")',
                'print(materias.get("sábado", "Error de clave: sábado"))',
                'print(materias.get("domingo",[]))',
                'for dia in materias:\n    print(f"El {dia} tengo que cursar las materias {materias[dia]}")',
                'for dia in materias.keys():\n    print(f"El {dia} tengo que cursar las materias {materias[dia]}")',
                "for codigos in materias.values():\n    print(codigos)",
                'for tupla in materias.items():\n  dia = tupla[0]\n  codigos = tupla[1]\n  print(f"El {dia} tengo que cursar las materias {codigos}")',
                'for dia, codigos in materias.items():\n  print(f"El {dia} tengo que cursar las materias {codigos}")',
              ]),
            },
          }
        ),
        chequeo("chequeo-get", "Chequeo rápido", [
          pregunta(
            "notas = {\"Ana\": 8, \"Luis\": 6}\nprint(notas.get(\"Sol\", 0))\n\n¿Qué se imprime?",
            ["0", "Da un KeyError", "None"],
            0,
            "get devuelve el valor por omisión (0) cuando la clave no existe. notas[\"Sol\"], en cambio, daría KeyError."
          ),
          pregunta(
            "d = {\"a\": 1}\nd[\"a\"] = 5\nprint(d)\n\n¿Qué se imprime?",
            ["{'a': 5}", "{'a': 1, 'a': 5}", "{'a': 1}"],
            0,
            "Las claves son únicas: asignar a una clave que ya existe reemplaza su valor."
          ),
          pregunta(
            "for k in {\"x\": 1, \"y\": 2}:\n    print(k)\n\n¿Qué se imprime?",
            ["1 y 2, cada uno en un renglón", "('x', 1) y ('y', 2)", "x e y, cada una en un renglón"],
            2,
            "Recorrer un diccionario con for recorre sus claves. Para los valores se usa values(), y para los pares, items()."
          ),
        ]),
        lectura("diccionarios-usos", "Usos y operaciones de diccionarios", [
          { id: "usos-de-un-diccionario" },
          { id: "operaciones-de-los-diccionarios" },
          { id: "diccionarios-y-funciones" },
          { id: "ordenamiento-de-diccionarios" },
        ]),
        ejercicios(
          "guia-4-cierre",
          "Cierre de la unidad",
          "Para terminar la unidad, resolvé los ejercicios 1 al 16 de Diccionarios (4.3) y los 4 de Evaluación de Código (4.4) de la Guía 4.",
          "guias/_guia_4.qmd",
          "diccionarios"
        ),
      ],
    },
    {
      id: "u5",
      numero: 5,
      yaVieronVariables: true,
      titulo: "Entrada y Salida",
      fuente: "unidad_5.qmd",
      video: "https://www.youtube.com/watch?v=N5n6sLInUNw&list=PLREanPs7CWgiFL9S_hgejGLMfZ-6eY95c",
      archivos: ARCHIVOS_U5,
      pasos: [
        lectura(
          "leer",
          "Abrir y leer archivos",
          [{ id: "archivos", soloIntro: true }, { id: "abriendo-un-archivo" }, { id: "leyendo-un-archivo" }],
          {
            archivos: ["alumnos.txt", "poema.txt"],
            bloquesReemplazados: conRuta([LEER_LINEA_POR_LINEA]),
          }
        ),
        chequeo("chequeo-readline", "Chequeo rápido", [
          pregunta(
            "Un archivo tiene 3 líneas. Lo abrimos y llamamos a readline() 4 veces.\n\n¿Qué devuelve la cuarta llamada?",
            ["None", "Da un error", "'' (una cadena vacía)"],
            2,
            "Cuando no quedan líneas, readline() devuelve la cadena vacía. Por eso el ciclo de lectura se repite mientras linea != ''."
          ),
          pregunta(
            "Un archivo tiene millones de líneas y pesa mucho. ¿Qué conviene usar para leerlo?",
            ["readlines(), que lo carga entero en una lista", "read(), que lo carga entero en un string", "readline(), dentro de un ciclo"],
            2,
            "readline() lee de a una línea, así que nunca tiene el archivo completo en memoria."
          ),
          pregunta(
            "¿Qué devuelve readlines()?",
            ["Un único string con todo el archivo", "Una lista con un string por cada línea", "Sólo la primera línea del archivo"],
            1,
            "readlines() lee todo el archivo y devuelve una lista: cada elemento es un renglón. Un único string es lo que devuelve read()."
          ),
        ]),
        lectura("escribir", "Escribir archivos", [
          { id: "escribiendo-en-un-archivo" },
          { id: "tipos-de-acceso" },
          { id: "cómo-conviene-escribir" },
        ],
          {
            archivos: ["alumnos_nuevo.txt", "registro.txt"],
            bloquesReemplazados: conRutaNueva([
              "archivo = open(ruta_archivo_nuevo, 'r')\nlineas = archivo.readlines()\narchivo.close()\n\nfor linea in lineas:\n  # hacer algo con la línea\n  print(linea)\n",
              "archivo = open(ruta_archivo_nuevo, 'a')\narchivo.write(\"línea número 5 \\n\") # agrega una nueva línea al final del archivo\narchivo.close()",
            ]),
          }
        ),
        chequeo("chequeo-w", "Chequeo rápido", [
          pregunta(
            "notas.txt tiene una línea: \"hola\".\n\narchivo = open(\"notas.txt\", \"w\")\narchivo.close()\n\n¿Cómo queda notas.txt?",
            ["Vacío", "Sigue diciendo \"hola\"", "Da un error, porque no se escribió nada"],
            0,
            "El modo 'w' borra el contenido del archivo apenas se abre, aunque después no se escriba nada. Para agregar al final sin borrar se usa 'a'."
          ),
          pregunta(
            "notas.txt tiene una línea: \"hola\".\n\narchivo = open(\"notas.txt\", \"a\")\narchivo.write(\"chau\\n\")\narchivo.close()\n\n¿Cómo queda notas.txt?",
            ["hola y chau, en dos líneas", "Sólo chau", "holachau"],
            0,
            "El modo 'a' agrega al final del archivo, sin borrar lo que ya tenía."
          ),
          pregunta(
            "archivo = open(\"numeros.txt\", \"w\")\narchivo.write(\"uno\")\narchivo.write(\"dos\")\narchivo.close()\n\n¿Cómo queda numeros.txt?",
            ["uno y dos, en dos líneas", "unodos, en una sola línea", "uno dos, separados por un espacio"],
            1,
            "write no agrega saltos de línea: si queremos uno, hay que escribir \\n."
          ),
        ]),
        lectura("cerrar", "Cerrar archivos y ejemplos", [
          { id: "close" },
          { id: "ejemplos" },
          { id: "tipos-de-archivos" },
          { id: "conclusiones" },
        ],
          {
            archivos: ["alumnos.txt", "resultado.txt", "texto.txt"],
            bloquesReemplazados: {
              ...conLlamadaAContarPalabras([CONTAR_PALABRAS_1, CONTAR_PALABRAS_2]),
              ...conRuta([
                "archivo = open(ruta_archivo)\nlineas = archivo.readlines()\narchivo.close()",
                "with open(ruta_archivo) as archivo:\n  lineas = archivo.readlines()\n\n# Acá el archivo ya se cerró solo",
                "with open(ruta_archivo) as archivo:\n  linea = archivo.readline()\n  while linea != '':\n    # hacer algo con la línea\n    linea = archivo.readline()\n\n# Acá el archivo ya se cerró solo",
              ]),
            },
          }
        ),
        lectura("colab", "Archivos en Colab", [{ id: "colab-y-archivos" }]),
        ejercicios(
          "guia-5-archivos",
          "Archivos",
          "Antes de seguir, resolvé los ejercicios 1 al 18 de Archivos (5.1) de la Guía 5.",
          "guias/_guia_5.qmd",
          "archivos"
        ),
        lectura("errores", "Manejo de errores", [{ id: "manejo-de-errores" }]),
        chequeo("chequeo-try", "Chequeo rápido", [
          pregunta(
            "try:\n    n = int(\"cuatro\")\nexcept ValueError:\n    n = 0\nprint(n)\n\n¿Qué se imprime?",
            ["cuatro", "0", "Da un ValueError"],
            1,
            "int(\"cuatro\") lanza un ValueError, que el except atrapa: n queda en 0 y el programa sigue."
          ),
          pregunta(
            "¿Qué conviene poner dentro del bloque try?",
            ["Todo el programa, por las dudas", "Sólo los print", "Sólo la parte del código que puede fallar"],
            2,
            "Si el try tiene sólo lo que puede fallar, cada error se trata por separado y queda claro de dónde viene."
          ),
          pregunta(
            "lista = [1, 2]\nprint(lista[5])\n\n¿Qué error se produce?",
            ["KeyError", "IndexError", "ValueError"],
            1,
            "Acceder a una posición que no existe en una lista da IndexError. KeyError es para claves que no existen en un diccionario."
          ),
        ]),
        ejercicios(
          "guia-5-cierre",
          "Cierre de la unidad",
          "Para terminar la unidad, resolvé los 8 ejercicios de Manejo de Errores (5.2) y los 4 de Evaluación de Código (5.3) de la Guía 5.",
          "guias/_guia_5.qmd",
          "manejo-de-errores"
        ),
      ],
    },
  ],
};
