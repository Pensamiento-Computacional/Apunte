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

// Unidad 6: cada bloque arranca con los import y los datos que usa, como pide el apunte en
// "Adaptaciones para Colab". Así el resultado no depende de qué bloques se corrieron antes.
const NUMPY = "import numpy as np";
const PANDAS = "import pandas as pd";
const PLT = "import matplotlib.pyplot as plt";
const conLineas = (...lineas) => lineas.join("\n");
// final: una línea que se agrega al final, para ver el resultado del bloque.
const conPrefijo = (prefijo, bloques, final = null) =>
  Object.fromEntries(bloques.map((bloque) => [bloque, [prefijo, bloque, final].filter(Boolean).join("\n\n")]));

const MATRIZ = "matriz = np.array([[1, 2, 3], [4, 5, 6]])";
const MATRIZ_EJEMPLO = "matriz_ejemplo = np.array([[2, 1, 5, 3], [7, 4, 6, 8]])";
const A_MODIFICADA = "a_modificada = np.append(matriz_ejemplo, [[1, 2, 3, 4]], axis=0)";
const CONCATENADOS = "a = np.array([2, 1, 5, 3])\nb = np.array([7, 4, 6, 8])\nc = np.concatenate((a, b))";
const LISTAS_A_B = "a = [2, 1, 5, 3]\nb = [7, 4, 6, 8]";
const ARRAY_A = "a = np.array([1, 3, 5, 7])";
const ARRAYS_A_B = `${ARRAY_A}\nb = np.array([1, 1, 2, 2])`;
const ARREGLOS = "arreglo_1 = np.array([1, 2])\narreglo_2 = np.array([3, 4])";
const MATRIZ_1 = "matriz_1 = np.array([[1, 3], [5, 7]])";
const MATRICES = `${MATRIZ_1}\nmatriz_2 = np.array([[2, 6], [4, 8]])`;
const DATA = "data = np.array([[1, 2], [5, 3], [4, 6]])";
const LISTA = 'lista = [1, "a", 3.5]';
const SERIE_A = 'diccionario = {"x": 1, "y": "a", "z": 3.5}\na = pd.Series(diccionario)';

// El DataFrame de las 14 personas se lee de un archivo para no repetir sus datos en cada bloque.
const LEER_PERSONAS = 'df = pd.read_csv("personas.csv")  # el df de las 14 personas, guardado en un archivo';
// Los cambios de "Modificar un DataFrame", en orden: cada bloque arranca con los de los bloques anteriores.
const RENOMBRAR = 'df = df.rename(columns={"nombre": "nombre y apellido"})';
const DIRECCION = `direccion = ["CABA", "Bs As", "Bs As", "Bs As", "CABA", "Bs As", "CABA", "CABA", "CABA", "CABA", "CABA", "Bs As", "CABA", "CABA"]\ndf.insert(3, "direccion", direccion)`;
const IMC = 'df["IMC"] = df["peso"] / df["altura"]**2';
const VALORES_NUEVA_FILA = "nueva_fila = ['Carlos Rivas', 30, 'H', \"CABA\", 70.0, 1.75, 203.0, 22.86]";
const NUEVA_FILA = `${VALORES_NUEVA_FILA}\ndf.loc[len(df)] = nueva_fila`;
const COPIA = "df_copy = df.copy()";
const PESO = "df.loc[2, 'peso'] = 92";
const GENERO = "df['genero'] = df['genero'].map({'H': 'M', 'M': 'F', 'X': 'X'})";
const LEER_PERSONAS_MODIFICADO = 'df = pd.read_csv("personas_modificado.csv")  # df con todos los cambios de «Modificar un DataFrame»';
const LEER_DATOS = "df = pd.read_csv('datos.csv', sep=';')";
const PUNTOS = "x = [0,2,10,11,18,25]\ny = [0,1,2,3,4,5]";
const MASCOTAS = "data = { 'nombre': ['Bola de Nieve', 'Jerry', 'Hueso'],\n        'especie': ['gato','chinchilla', 'perro'],\n        'edad': [2.5, 3, 7],\n        'visitas': [1, 3, 2],\n        'prioridad': ['si', 'si', 'no']}\n\ndf = pd.DataFrame(data)";

// datos.csv separa con punto y coma: así se ve qué pasa al leerlo sin sep=';'.
const ARCHIVOS_U6 = {
  "alumnos.csv": "nombre;dni;materia;nota\nJuan Pérez;12345678;Matemática;8\nMaría García;23456789;Física;9\nJuan Pérez;12345678;Física;7\nAna López;34567890;Matemática;10\nJuan Pérez;12345678;Química;6\n",
  "datos.csv": "nombre;edad;carrera\nAna;20;Informática\nJuan;22;Mecánica\nSol;19;Civil\n",
  "estudiantes.csv": "nombre;edad;carrera\nAna;20;Informática\nJuan;22;Mecánica\n",
  "personas.csv": "nombre,edad,genero,peso,altura,colesterol\nJosé Martínez,18,H,85.0,1.79,182.0\nRosa Díaz,32,M,65.0,1.73,232.0\nJavier García,24,H,,1.81,191.0\nCarmen López,35,M,65.0,1.7,200.0\nMarisa Collado,46,X,51.0,1.58,148.0\nAntonio Ruiz,68,H,66.0,1.74,249.0\nAntonio Fernández,51,H,62.0,1.72,276.0\nPilar González,22,M,60.0,1.66,\nPedro Tenorio,35,H,90.0,1.94,241.0\nSantiago Manzano,46,X,75.0,1.85,280.0\nMacarena Álvarez,53,M,55.0,1.62,262.0\nJosé Sanz,58,H,78.0,1.87,198.0\nMiguel Gutiérrez,27,H,109.0,1.98,210.0\nCarolina Moreno,20,M,61.0,1.77,194.0\n",
  "personas_modificado.csv": "nombre y apellido,edad,genero,direccion,peso,altura,colesterol,IMC\nJosé Martínez,18,M,CABA,85.0,1.79,182.0,26.528510346119035\nRosa Díaz,32,F,Buenos Aires,65.0,1.73,232.0,21.71806608974573\nJavier García,24,M,Buenos Aires,92.0,1.81,191.0,\nCarmen López,35,F,Buenos Aires,65.0,1.7,200.0,22.49134948096886\nMarisa Collado,46,X,CABA,51.0,1.58,148.0,20.429418362441915\nAntonio Ruiz,68,M,Buenos Aires,66.0,1.74,249.0,21.79944510503369\nAntonio Fernández,51,M,CABA,62.0,1.72,276.0,20.9572742022715\nPilar González,22,F,CABA,60.0,1.66,,21.773842357381334\nPedro Tenorio,35,M,CABA,90.0,1.94,241.0,23.91327452439154\nSantiago Manzano,46,X,CABA,75.0,1.85,280.0,21.913805697589478\nMacarena Álvarez,53,F,CABA,55.0,1.62,262.0,20.957171162932475\nJosé Sanz,58,M,Buenos Aires,78.0,1.87,198.0,22.305470559638533\nMiguel Gutiérrez,27,M,CABA,109.0,1.98,210.0,27.803285379042954\nCarolina Moreno,20,F,CABA,61.0,1.77,194.0,19.4707778735357\nCarlos Rivas,30,M,CABA,70.0,1.75,203.0,22.86\n",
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
    {
      id: "u6",
      numero: 6,
      yaVieronVariables: true,
      titulo: "Bibliotecas de Python",
      fuente: "unidad_6.qmd",
      video: "https://www.youtube.com/watch?v=kvljFoKc5ew&list=PLREanPs7CWgjUz9aF4O4T7KWvCznlsKUy",
      archivos: ARCHIVOS_U6,
      pasos: [
        lectura("bibliotecas", "Bibliotecas", [{ id: "introducción" }, { id: "adaptaciones-para-colab" }]),
        lectura(
          "arrays",
          "NumPy: arrays",
          [{ id: "numpy", soloIntro: true }, { id: "arrays", soloIntro: true }, { id: "creación-de-un-array" }, { id: "atributos-de-un-array" }, { id: "dimensión" }, { id: "forma" }, { id: "tamaño" }, { id: "posiciones" }, { id: "ordenar-arrays" }],
          {
            bloquesReemplazados: {
              ...conPrefijo(NUMPY, [
                "a = np.array([1, 2, 3])\nprint(a)",
                "# Creo un array de ceros con dos elementos\na_ceros = np.zeros(2)\nprint(a_ceros)",
                "# Creo un array de unos con dos elementos\na_unos = np.ones(2)\nprint(a_unos)",
                "# Creo un array con un rango que empieza en 2 hasta 9 y va de 2 en 2.\na_rango = np.arange(2, 9, 2)\nprint(a_rango)",
                "# Creo un array con un rango formado por 4 números\n# que empieza en 2 hasta 10 (incluidos).\na_rango_2 = np.linspace(2, 10, num=4)\nprint(a_rango_2)",
                "matriz = np.array([[1, 2, 3], [4, 5, 6]])\n\nprint(matriz)",
                "a = np.array([2, 1, 5, 3, 7, 4, 6, 8])\n\nprint(np.sort(a))\nprint(a) # a no cambió",
              ]),
              ...conPrefijo(conLineas(NUMPY, MATRIZ), [
                "# Número de ejes o dimensiones de la matriz\nmatriz.ndim",
                "# (n = filas, m = columnas)\nmatriz.shape",
                "# Número total de elementos de la matriz: 2 filas x 3 columnas = 6 elementos\nmatriz.size",
                "print('Elemento de la primera fila y segunda columna: ', matriz[0, 1])",
                "print('Los elementos de la primera fila, columnas 0 y 1: ', matriz[0, 0:2])",
                "print('Los elementos de la segunda columna, filas 0 y 1: ', matriz[0:2, 1])",
              ]),
            },
          }
        ),
        chequeo("chequeo-arrays", "Chequeo rápido", [
          pregunta(
            "matriz = np.array([[1, 2, 3], [4, 5, 6]])\nprint(matriz[1, 2])\n\n¿Qué se imprime?",
            ["2", "6", "Da un error: hay que escribir matriz[1][2]"],
            1,
            "Primero va la fila (1, la segunda) y después la columna (2, la tercera)."
          ),
          pregunta(
            "print(np.linspace(0, 10, num=3))\n\n¿Qué se imprime?",
            ["[0 3 6 9]", "[ 0.  5. 10.]", "[0.         3.33333333 6.66666667]"],
            1,
            "linspace reparte num valores entre el inicio y el final, y el final sí se incluye."
          ),
          pregunta(
            "m = np.array([[1, 2], [3, 4], [5, 6]])\nprint(m.shape)\n\n¿Qué se imprime?",
            ["(2, 3)", "6", "(3, 2)"],
            2,
            "shape devuelve (filas, columnas): 3 filas de 2 elementos. 6 es size, la cantidad total de elementos."
          ),
        ]),
        lectura(
          "operaciones-arrays",
          "Operaciones con arrays",
          [{ id: "operaciones-aritméticas-utilizando-array" }],
          {
            bloquesReemplazados: {
              ...conPrefijo(conLineas(NUMPY, LISTAS_A_B), [
                "# add() para sumar elemento a elemento de a y b\nc = np.add(a, b)\nprint(c)",
              ]),
              ...conPrefijo(NUMPY, [
                "x = np.array([0,  1, 2, 3, 4, 5, 6, 7, 8, 9, 10])\ny = 3 * x + 2\nprint(y)",
                "a = np.array([1, 3, 5, 7])\nb = np.array([1, 1, 2, 2])",
                "# Ejemplo de seno\nprint(\"Seno de π / 2:\", np.sin(np.pi / 2))\n\n# Ejemplo de arcoseno\nprint(np.arcsin(1))",
                "# Ejemplo de coseno\nprint(\"Coseno de π:\", np.cos(np.pi))\n\n# Ejemplo de arcocoseno\nprint(\"Arcocoseno de -1:\", np.arccos(-1))",
                "# Ejemplo de tangente:\nprint(\"Tangente de 0:\", np.tan(0))\n\n# Ejemplo de arcotangente:\nprint(\"Arcotangente de 0:\", np.arctan(0))",
                "np.pi",
                "print(\"De grados [90, 180, 270, 360] a radianes:\",\n      np.deg2rad([90, 180, 270, 360]))\n\nprint(\"De radianes [π/2, π, 1.5*π, 2*π] a grados:\",\n      np.rad2deg([np.pi/2, np.pi, 1.5*np.pi, 2*np.pi]))",
                "# Crear arreglos\narreglo_1 = np.array([1, 2])\narreglo_2 = np.array([3, 4])\n\n# Crear matrices\nmatriz_1 = np.array([[1, 3], [5, 7]])\nmatriz_2 = np.array([[2, 6], [4, 8]])",
                "print(\"Matriz de identidad de 3x3: \\n\", np.eye(3))",
                "data = np.array([[1, 2], [5, 3], [4, 6]])",
              ]),
              ...conPrefijo(conLineas(NUMPY, ARRAYS_A_B), [
                "resultado_1 = a + b\nprint(\"Suma usando +:\", resultado_1)\n\nresultado_2 = np.add(a, b)\nprint(\"Suma usando add():\", resultado_2)",
                "resultado_1 = a - b\nprint(\"Resta usando -:\", resultado_1)\n\nresultado_2 = np.subtract(a, b)\nprint(\"Resta usando subtract():\", resultado_2)",
                "resultado_1 = a * b\nprint(\"Multiplicación usando *:\", resultado_1)\n\nresultado_2 = np.multiply(a, b)\nprint(\"Multiplicación usando multiply():\", resultado_2)",
                "resultado_1 = a / b\nprint(\"División usando /:\", resultado_1)\n\nresultado_2 = np.divide(a, b)\nprint(\"División usando divide():\", resultado_2)",
                "resultado_1 = a ** b\nprint(\"Potencia usando **:\", resultado_1)\n\nresultado_2 = np.power(a, b)\nprint(\"Potencia usando power():\", resultado_2)",
              ]),
              ...conPrefijo(conLineas(NUMPY, ARRAY_A), [
                "b = np.array([2, 2, 2, 2])\n\nresultado_1 = a * b\nprint(\"Usando un vector b = [2, 2, 2, 2]:\", resultado_1)\n\nresultado_2 = a * 2\nprint(\"Usando un escalar b = 2:\", resultado_2)",
              ]),
              ...conPrefijo(conLineas(NUMPY, ARREGLOS), [
                "print(\"Producto escalar entre el array 1 y 2: \\n\", np.dot(arreglo_1, arreglo_2))",
              ]),
              ...conPrefijo(conLineas(NUMPY, MATRICES), [
                "print(\"Producto vectorial entre la matriz 1 y 2: \\n\", np.dot(matriz_1, matriz_2))",
              ]),
              ...conPrefijo(conLineas(NUMPY, MATRIZ_1), [
                "print(\"Traspuesta de la matriz 1: \\n\", np.transpose(matriz_1))",
                "print(\"Inversa de la matriz 1: \\n\", np.linalg.inv(matriz_1))",
                "print(\"Determinante de la matriz 1: \\n\", np.linalg.det(matriz_1))",
              ]),
              ...conPrefijo(conLineas(NUMPY, DATA), [
                "print(\"Valor máximo de todo el array: \", data.max())\nprint(\"Valores máximos de cada columna: \", data.max(axis=0))",
                "print(\"Valor mínimo de todo el array: \", data.min())\nprint(\"Valores mínimos de cada fila: \", data.min(axis=1))",
                "print(\"Suma de todos los elementos del array: \", data.sum())\nprint(\"Suma de los elementos de cada fila: \", data.sum(axis=1))",
                "print(\"Promedio de todos los elementos del array: \", data.mean())\nprint(\"Promedio de los elementos de cada columna: \", data.mean(axis=0))",
              ]),
            },
          }
        ),
        chequeo("chequeo-operaciones", "Chequeo rápido", [
          pregunta(
            "a = np.array([1, 2, 3])\nprint(a * 2)\n\n¿Qué se imprime?",
            ["[1, 2, 3, 1, 2, 3]", "[2 4 6]", "Da un error"],
            1,
            "Con un array, la operación se aplica a cada elemento. Con la lista [1, 2, 3], en cambio, * 2 la repite."
          ),
          pregunta(
            "data = np.array([[1, 2], [5, 3]])\nprint(data.max(axis=0))\n\n¿Qué se imprime?",
            ["[2 5]", "[5 3]", "5"],
            1,
            "axis=0 es el eje de las filas: compara las filas entre sí, posición por posición, y deja un máximo por columna. Con axis=1 se comparan las columnas y queda uno por fila: [2 5]. Sin axis, da el máximo de todo el array: 5."
          ),
          pregunta(
            "a = np.array([3, 1, 2])\nb = np.sort(a)\nprint(a)\n\n¿Qué se imprime?",
            ["[1 2 3]", "None", "[3 1 2]"],
            2,
            "np.sort no modifica a: devuelve un array nuevo, ordenado, que quedó guardado en b. Para ver [1 2 3] hay que imprimir b."
          ),
        ]),
        ejercicios(
          "guia-6-numpy",
          "NumPy",
          "Antes de ver Pandas, resolvé los ejercicios 1 al 11 de Numpy (6.1) de la Guía 6. El 12 es un desafío opcional.",
          "guias/_guia_6.qmd",
          "numpy"
        ),
        lectura(
          "series",
          "Pandas: Series",
          [{ id: "pandas", soloIntro: true }, { id: "serie" }],
          {
            bloquesReemplazados: {
              ...conPrefijo(PANDAS, [
                "# Crear serie partiendo de una lista:\nlista = [1, \"a\", 3.5]\n\npd.Series(lista)",
                "# Crear serie partiendo de un diccionario:\ndiccionario = {\"x\": 1, \"y\": \"a\", \"z\": 3.5}\n\na = pd.Series(diccionario)\na",
              ]),
              ...conPrefijo(conLineas(PANDAS, LISTA), [
                "# Crear serie partiendo de una lista, indicando el índice\npd.Series(lista, index = [\"x\", \"y\", \"z\"])",
              ]),
              ...conPrefijo(conLineas(PANDAS, SERIE_A), [
                "# Acceder al elemento de índice y:\na[\"y\"]",
                "a + a",
                "a * 3",
              ]),
            },
          }
        ),
        lectura(
          "dataframes",
          "DataFrames",
          [{ id: "dataframe", soloIntro: true }, { id: "de-csv-a-dataframe" }, { id: "creando-dataframes" }, { id: "atributos-y-descripción-de-un-dataframe" }],
          {
            archivos: ["estudiantes.csv", "personas.csv"],
            bloquesReemplazados: {
              ...conPrefijo(PANDAS, [
                "data = {'columna_1': ['a', 'b', 'c', 'd', 'e', 'f'],\n        'columna_2': [2.5, 3, 0.5, None, 5, None],\n        'columna_3': [1, 3, 2, 3, 2, 3]}\n\ndf = pd.DataFrame(data)\ndf",
                "data = {'nombre': ['José Martínez', 'Rosa Díaz', 'Javier García', 'Carmen López', 'Marisa Collado', 'Antonio Ruiz', 'Antonio Fernández',\n                   'Pilar González', 'Pedro Tenorio', 'Santiago Manzano', 'Macarena Álvarez', 'José Sanz', 'Miguel Gutiérrez', 'Carolina Moreno'],\n        'edad': [18, 32, 24, 35, 46, 68, 51, 22, 35, 46, 53, 58, 27, 20],\n        'genero': ['H', 'M', 'H', 'M', 'X', 'H', 'H', 'M', 'H', 'X', 'M', 'H', 'H', 'M'],\n        'peso': [85.0, 65.0, None, 65.0, 51.0, 66.0, 62.0, 60.0, 90.0, 75.0, 55.0, 78.0, 109.0, 61.0],\n        'altura': [1.79, 1.73, 1.81, 1.7, 1.58, 1.74, 1.72, 1.66, 1.94, 1.85, 1.62, 1.87, 1.98, 1.77],\n        'colesterol': [182.0, 232.0, 191.0, 200.0, 148.0, 249.0, 276.0, None, 241.0, 280.0, 262.0, 198.0, 210.0, 194.0]}\n\ndf = pd.DataFrame(data)\ndf",
              ]),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS), [
                "df.info()",
                "# Nombre de cada columna\ndf.columns",
                "# Forma del DataFrame (filas, columnas)\ndf.shape",
                "# Número de elementos del DataFrame\ndf.size",
                "# Número de filas del DataFrame\nlen(df)",
                "# Mostrar las primeras 3 filas.\ndf.head(3)",
                "# Mostrar las últimas 5 filas.\ndf.tail()",
                "df.describe()",
                "df.count()",
                "df['edad'].mean()",
                "df['peso'].min()",
                "df['peso'].max()",
              ]),
              ["# Si tenemos un archivo \"estudiantes.csv\" con este contenido:\n# nombre;edad;carrera\n# Ana;20;Informática\n# Juan;22;Mecánica\n\ndf = pd.read_csv('estudiantes.csv', sep=';')\n\n# Ahora df tiene:\n# - 2 filas (Ana y Juan)\n# - 3 columnas (nombre, edad, carrera)\n# - Cada columna es una Serie"]: `${PANDAS}\n\n${"# Si tenemos un archivo \"estudiantes.csv\" con este contenido:\n# nombre;edad;carrera\n# Ana;20;Informática\n# Juan;22;Mecánica\n\ndf = pd.read_csv('estudiantes.csv', sep=';')\n\n# Ahora df tiene:\n# - 2 filas (Ana y Juan)\n# - 3 columnas (nombre, edad, carrera)\n# - Cada columna es una Serie"}\n\ndf`,
            },
          }
        ),
        chequeo("chequeo-dataframes", "Chequeo rápido", [
          pregunta(
            "df = pd.DataFrame({'nota': [8, None, 6]})\nprint(df['nota'].count())\n\n¿Qué se imprime?",
            ["3", "Da un error por el None", "2"],
            2,
            "Pandas guarda el None como NaN, un dato faltante, y count() cuenta sólo los valores que no faltan."
          ),
          pregunta(
            "Si no le pasamos un número, ¿cuántas filas muestra df.head()?",
            ["Sólo la primera", "Las primeras 5", "Todas"],
            1,
            "head() muestra 5 filas si no le decimos cuántas, y head(3) muestra 3. tail() hace lo mismo con las últimas."
          ),
          pregunta(
            "s = pd.Series([10, 20, 30], index=['x', 'y', 'z'])\nprint(s['y'])\n\n¿Qué se imprime?",
            ["10", "Da un error: el índice tiene que ser un número", "20"],
            2,
            "Con un índice propio, cada elemento se busca por su índice, como las claves de un diccionario."
          ),
        ]),
        lectura(
          "acceder-dataframe",
          "Acceder a filas y columnas",
          [{ id: "accediendo-a-filas-de-un-dataframe" }, { id: "accediendo-a-columnas-de-un-dataframe" }],
          {
            archivos: ["personas.csv"],
            bloquesReemplazados: {
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS), [
                "# Mostrar la fila de posición 0, usando doble corchete [[]]\n# Recibe una lista de elementos a mostrar (que contiene sólo al 0)\ndf.iloc[[0]]",
                "# Mostrar las filas de posición 0 y 3, usando doble corchete [[]]\n# Recibe una lista de elementos a mostrar\ndf.iloc[[0, 3]]",
                "# Mostrar las filas de posiciones entre 0 hasta 3 (exclusive)\n# Usa slices\ndf.iloc[:3]",
                "# El equivalente a df.iloc[:3] es el uso de head(3)\ndf.head(3)",
                "# Mostrar la columna \"nombre\", como Serie\ndf['nombre']",
                "# Mostrar la columna \"nombre\", como DataFrame\ndf[['nombre']]",
                "# Mostrar más de una columna: \"nombre\" y \"edad\"\ndf[['nombre', 'edad']]",
                "# Promedio de la columna 'edad': un número\ndf['edad'].mean()",
                "# Con doble corchete: una Serie con el promedio de cada columna\ndf[['edad']].mean()",
              ]),
            },
          }
        ),
        lectura(
          "modificar-dataframe",
          "Modificar un DataFrame",
          [{ id: "modificar-un-dataframe" }, { id: "insertar-filas" }, { id: "modificar-un-valor" }],
          {
            archivos: ["personas.csv"],
            bloquesReemplazados: {
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS), [
                "# Reemplazo \"nombre\" por \"nombre y apellido\"\ndf = df.rename(columns={\"nombre\": \"nombre y apellido\"})\ndf.head() # para que veamos el cambio de nombre en la columna",
              ]),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR), [
                "# Valores de la nueva columna\ndireccion = [\"CABA\", \"Bs As\", \"Bs As\", \"Bs As\", \"CABA\", \"Bs As\", \"CABA\", \"CABA\", \"CABA\", \"CABA\", \"CABA\", \"Bs As\", \"CABA\", \"CABA\"]\n\n# Insertar la columna \"direccion\" en la posición 3 de columnas:\ndf.insert(3, \"direccion\", direccion)\ndf.head() # para que veamos que la columna nueva se agregó",
              ]),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR, DIRECCION), [
                "# Crear la columna \"IMC\"\ndf[\"IMC\"] = df[\"peso\"] / df[\"altura\"]**2\ndf.head()",
              ]),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR, DIRECCION, IMC), [
                "df_copy = df.copy() # Hacemos una copia, para que no nos afecte el original\ndni = [12345678, 23456789, 34567890, 45678901, 56789012, 67890123, 78901234, 89012345, 90123456, 13579246, 24681357, 35792468, 46813579, 57924681]\ndf_copy[\"dni\"] = dni\ndf_copy.head()",
                "# Valores de la nueva fila\nnueva_fila = ['Carlos Rivas', 30, 'H', \"CABA\", 70.0, 1.75, 203.0, 22.86]\n\n# Insertamos al final del DataFrame\nlargo = len(df) # la cantidad de filas: 14\ndf.loc[largo] = nueva_fila\ndf.tail() # Para ver que se agregó al final",
              ]),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR, DIRECCION, IMC, COPIA), [
                "# Elimino la columna \"direccion\" de la copia. También podría hacer: `del df_copy[\"direccion\"]`\ndf_copy = df_copy.drop('direccion', axis=1)",
              ], "df_copy.head()"),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR, DIRECCION, IMC, COPIA), [
                "# Elimino la fila 13 (la última) de la copia\ndf_copy = df_copy.drop(13, axis=0)",
              ], "df_copy.tail()"),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR, DIRECCION, IMC, VALORES_NUEVA_FILA), [
                "fila = pd.DataFrame([nueva_fila], columns=df.columns)\ndf = pd.concat([df, fila], ignore_index=True)",
              ], "df.tail()"),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR, DIRECCION, IMC, NUEVA_FILA), [
                "df.loc[2, 'peso'] = 92\ndf.head()",
              ]),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR, DIRECCION, IMC, NUEVA_FILA, PESO), [
                "df['genero'] = df['genero'].map({'H': 'M', 'M': 'F', 'X': 'X'})\ndf.head()",
              ]),
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS, RENOMBRAR, DIRECCION, IMC, NUEVA_FILA, PESO, GENERO), [
                "df['direccion'] = df['direccion'].replace('Bs As', 'Buenos Aires')\ndf.head()",
              ]),
            },
          }
        ),
        chequeo("chequeo-modificar", "Chequeo rápido", [
          pregunta(
            "df = pd.DataFrame({'precio': [10, 20]})\ndf['doble'] = df['precio'] * 2\n\n¿Qué hace la segunda línea?",
            ["Multiplica por 2 la columna precio, sin agregar nada", "Agrega la columna doble, con cada precio multiplicado por 2", "Da un error: para agregar una columna hay que usar insert"],
            1,
            "Como en un diccionario, asignar a una columna que no existe la crea. La cuenta se hace en cada fila, sin un for."
          ),
          pregunta(
            "¿Qué permite df.insert() que no permite df['nueva'] = valores?",
            ["Agregar una columna con valores calculados", "Agregar una fila", "Elegir en qué posición queda la columna nueva"],
            2,
            "Las dos formas agregan una columna, pero df['nueva'] = valores siempre la deja al final."
          ),
          pregunta(
            "df.loc[2, 'peso'] = 92\n\n¿Qué hace?",
            ["Cambia por 92 el peso de la fila con índice 2", "Agrega una fila nueva en la posición 2", "Cambia por 92 todos los pesos hasta la fila 2"],
            0,
            "loc[fila, columna] apunta a un solo valor. Con loc[fila] y una lista de valores, en cambio, se agrega o reemplaza una fila entera."
          ),
        ]),
        lectura(
          "filtrar",
          "Filtrar, ordenar y contar",
          [{ id: "filtrar-un-dataframe" }, { id: "ordenando-y-contando" }],
          {
            archivos: ["personas_modificado.csv"],
            bloquesReemplazados: {
              ...conPrefijo(conLineas(PANDAS, LEER_PERSONAS_MODIFICADO), [
                "# Seleccionar aquellas personas menores de 40 años\n# La condición es que la columna 'edad' del dataframe tenga valor menor a 40\ndf[ df['edad'] < 40 ]",
                "# Seleccionar aquellas personas de genero femenino y menores de 40 años:\ndf[ (df['edad'] < 40) & (df['genero'] == 'F') ]",
                "# Seleccionar aquellas personas cuyo peso es 60kg o 90kg:\ndf[(df['peso'] == 60.0) | (df['peso'] == 90.0)]",
                "df['IMC'].isnull()",
                "df[df['IMC'].isnull()]",
                "df[df['IMC'].notnull()]",
                "df.sort_values(by=['nombre y apellido'], ascending=[True])",
                "df.sort_values(by=['genero', 'nombre y apellido'], ascending=[True, True])",
                "df['direccion'].value_counts()",
              ]),
            },
          }
        ),
        chequeo("chequeo-filtrar", "Chequeo rápido", [
          pregunta(
            "df = pd.DataFrame({'nombre': ['Ana', 'Luis', 'Sol'], 'edad': [20, 35, 28]})\ndf[df['edad'] > 25]\n\n¿Qué filas muestra?",
            ["Sólo la de Luis", "Sólo la de Ana", "Las de Luis y Sol"],
            2,
            "df['edad'] > 25 da True o False para cada fila, y df[...] se queda con las filas que dieron True."
          ),
          pregunta(
            "Para filtrar con dos condiciones que se tienen que cumplir a la vez, ¿qué se usa?",
            ["and, como en un if", "&, con cada condición entre paréntesis", "+, para sumar las condiciones"],
            1,
            "En los filtros de Pandas, & significa «y» y | significa «o». Con and, Python da un error."
          ),
          pregunta(
            "s = pd.Series(['CABA', 'Bs As', 'CABA'])\nprint(s.value_counts()['CABA'])\n\n¿Qué se imprime?",
            ["1", "2", "['CABA', 'CABA']"],
            1,
            "value_counts() cuenta cuántas veces aparece cada valor de la columna."
          ),
        ]),
        ejercicios(
          "guia-6-pandas",
          "Operaciones con DataFrames",
          "Antes de ver archivos CSV con Pandas, resolvé los ejercicios 1 al 24 de Operaciones Básicas con DataFrames (6.2.1) de la Guía 6.",
          "guias/_guia_6.qmd",
          "operaciones-básicas-con-dataframes"
        ),
        lectura(
          "csv",
          "Archivos CSV con Pandas",
          [{ id: "trabajando-con-archivos-csv" }, { id: "manejo-de-errores-en-pandas" }, { id: "conclusiones" }],
          {
            archivos: ["datos.csv"],
            bloquesReemplazados: {
              ...conPrefijo(conLineas(PANDAS, LEER_DATOS), [
                "# Guardar el DataFrame en un archivo CSV\ndf.to_csv('nuevo_archivo.csv', index=False)",
                "try:\n    valores = df['columna_inexistente']\nexcept KeyError:\n    print(\"La columna no existe en el DataFrame\")",
                "# Si intentamos sumar una columna de texto con un número\ntry:\n    resultado = df['nombre'] + 5\nexcept TypeError:\n    print(\"No se puede realizar esta operación con estos tipos de datos\")",
              ]),
              ["import pandas as pd\n\n# Leer un archivo CSV\ndf = pd.read_csv('datos.csv')"]: `${"import pandas as pd\n\n# Leer un archivo CSV\ndf = pd.read_csv('datos.csv')"}\n\ndf`,
              ["df = pd.read_csv('datos.csv', sep=';')"]: `${PANDAS}\n\n${"df = pd.read_csv('datos.csv', sep=';')"}\n\ndf`,
            },
          }
        ),
        lectura(
          "integrador",
          "Ejemplo integrador",
          [{ id: "ejemplo-integrador-filtrar-notas-de-un-alumno" }],
          {
            archivos: ["alumnos.csv"],
            bloquesFijos: ["copiar_notas_alumno('alumnos.csv', 12345678)", "df = pd.read_csv(archivo_entrada, sep=';')", "df_filtrado = df[df['dni'] == dni_buscado]", "ruta_salida = f\"{dni_buscado}.csv\"\ndf_filtrado.to_csv(ruta_salida, sep=';', index=False)"],
            bloquesReemplazados: {
              ["import pandas as pd\n\ndef copiar_notas_alumno(archivo_entrada, dni_buscado):\n    # Paso 1: Leer el archivo CSV con Pandas\n    # Usamos sep=';' porque el separador es punto y coma\n    df = pd.read_csv(archivo_entrada, sep=';')\n\n    # Paso 2: Filtrar las filas donde el DNI coincide\n    # Esto nos devuelve un nuevo DataFrame solo con las filas del alumno buscado\n    df_filtrado = df[df['dni'] == dni_buscado]\n\n    # Paso 3: Guardar el resultado en un nuevo archivo CSV\n    # El nombre del archivo será el DNI con extensión .csv\n    ruta_salida = f\"{dni_buscado}.csv\"\n    df_filtrado.to_csv(ruta_salida, sep=';', index=False) # Esto es lo mismo que usar open(ruta_salida, \"w\") + writelines."]: `${"import pandas as pd\n\ndef copiar_notas_alumno(archivo_entrada, dni_buscado):\n    # Paso 1: Leer el archivo CSV con Pandas\n    # Usamos sep=';' porque el separador es punto y coma\n    df = pd.read_csv(archivo_entrada, sep=';')\n\n    # Paso 2: Filtrar las filas donde el DNI coincide\n    # Esto nos devuelve un nuevo DataFrame solo con las filas del alumno buscado\n    df_filtrado = df[df['dni'] == dni_buscado]\n\n    # Paso 3: Guardar el resultado en un nuevo archivo CSV\n    # El nombre del archivo será el DNI con extensión .csv\n    ruta_salida = f\"{dni_buscado}.csv\"\n    df_filtrado.to_csv(ruta_salida, sep=';', index=False) # Esto es lo mismo que usar open(ruta_salida, \"w\") + writelines."}\n\ncopiar_notas_alumno('alumnos.csv', 12345678)`,
            },
          }
        ),
        chequeo("chequeo-csv", "Chequeo rápido", [
          pregunta(
            "datos.csv separa las columnas con punto y coma (;). ¿Cómo se lee con Pandas?",
            ["pd.read_csv('datos.csv', sep=';')", "pd.read_csv('datos.csv')", "open('datos.csv', sep=';')"],
            0,
            "read_csv separa por comas si no le decimos otra cosa. Con sep=';' separa por punto y coma."
          ),
          pregunta(
            "¿Para qué sirve index=False en df.to_csv('nuevo.csv', index=False)?",
            ["Para que el índice no se guarde como una columna más", "Para que no se guarden los nombres de las columnas", "Para agregar al final del archivo, como el modo 'a'"],
            0,
            "Sin index=False, el archivo tendría una primera columna con el índice del DataFrame (0, 1, 2…)."
          ),
          pregunta(
            "Después de df = pd.read_csv('datos.csv'), ¿hay que cerrar el archivo?",
            ["Sí, con df.close()", "Sí, salvo que se use with", "No: read_csv lee todo el archivo y lo cierra solo"],
            2,
            "El DataFrame queda en memoria y el archivo ya está cerrado. Con open(), en cambio, sí hay que cerrarlo o usar with."
          ),
        ]),
        ejercicios(
          "guia-6-csv",
          "Archivos CSV",
          "Antes de ver Matplotlib, resolvé los ejercicios de Lectura y Escritura de Archivos CSV (6.2.2) de la Guía 6.",
          "guias/_guia_6.qmd",
          "lectura-y-escritura-de-archivos-csv"
        ),
        lectura(
          "graficos",
          "Matplotlib: primeros gráficos",
          [{ id: "matplotlib", soloIntro: true }, { id: "introducción-1" }, { id: "creando-una-figura" }],
          {
            bloquesFijos: ["plt.show()"],
            bloquesReemplazados: {
              ...conPrefijo(PLT, [
                "# Grafico elemental\nx = [0,2,10,11,18,25]\ny = [0,1,2,3,4,5]\n\nfig, ax = plt.subplots()\n\n# Gráfico de línea\nax.plot(x, y)\nplt.show()",
                "peso = [340, 115, 200, 200, 270]\ningredientes = ['chocolate', 'manteca', 'azúcar', 'huevo', 'harina']\n\nfig, ax = plt.subplots()\n\nax.bar(ingredientes, peso) # Acá podría usarse también barh\n\nax.set_xlabel('Ingredientes')\nax.set_ylabel('Masa (g)')\n\nax.set_title(\"Receta\")\n\nplt.show()",
                "peso = [340, 115, 200, 200, 270]\ningredientes = ['chocolate', 'manteca', 'azúcar', 'huevo', 'harina']\n\nfig, ax = plt.subplots()\n\nax.pie(peso, labels= ingredientes, autopct='%1.1f%%')\n\nax.set_title(\"Receta\")\n\nplt.show()",
              ]),
              ...conPrefijo(conLineas(PLT, PUNTOS), [
                "# Gráfico de puntos\nfig2, ax2 = plt.subplots()\nax2.scatter(x, y)\nplt.show()",
                "# Gráfico de puntos\nfig, ax = plt.subplots()\nax.scatter(x, y)\nax.grid()\nplt.show()",
              ]),
            },
          }
        ),
        chequeo("chequeo-graficos", "Chequeo rápido", [
          pregunta(
            "¿Qué función se usa para hacer un gráfico de barras?",
            ["ax.bar()", "ax.plot()", "ax.pie()"],
            0,
            "plot() hace un gráfico de línea, scatter() uno de puntos, bar() uno de barras y pie() uno de torta."
          ),
          pregunta(
            "¿En qué orden van los pasos para hacer un gráfico?",
            ["Mostrar, crear la figura y graficar los datos", "Graficar los datos, mostrar y recién después crear la figura", "Crear la figura, graficar los datos, personalizar y mostrar"],
            2,
            "plt.subplots() crea la figura; después se grafica y se agregan títulos o grilla, y al final plt.show() lo muestra."
          ),
          pregunta(
            "fig, ax = plt.subplots()\nax.plot([0, 1, 2], [0, 1, 4])\nplt.show()\n\n¿Qué se ve?",
            ["Tres puntos sueltos, sin línea", "Una línea que une los puntos (0, 0), (1, 1) y (2, 4)", "Dos líneas, una por cada lista"],
            1,
            "plot() recibe primero los valores de x y después los de y, y une los puntos con una línea. Para puntos sueltos se usa scatter()."
          ),
        ]),
        lectura(
          "titulos",
          "Títulos, referencias y varias curvas",
          [{ id: "títulos" }, { id: "referencias" }, { id: "gráficos-múltiples" }],
          {
            bloquesReemplazados: {
              ...conPrefijo(PLT, [
                "x = [0,2,10,11,18,25]   # Tiempo (min)\ny = [0,1,2,3,4,5]       # Distancia (m)\n\nfig, ax = plt.subplots()\n\nax.plot(x, y)\n\n# Mostrar el título del gráfico\nax.set_title(\"Gráfico de posición\")\n\n# Mostrar el título de los ejes\nax.set_xlabel('Tiempo (min)')\nax.set_ylabel('Distancia (m)')\n\n\nax.grid()\nplt.show()",
                "x = [0,2,10,11,18,25]   # Tiempo (min)\ny = [0,1,2,3,4,5]       # Distancia (m)\n\nfig, ax = plt.subplots()\n\nax.plot(x, y, label='Objeto 1') # Agregar el label\n\nax.set_title(\"Gráfico de posición\")\nax.set_xlabel('Tiempo (min)')\nax.set_ylabel('Distancia (m)')\n\n# Agregar la refencia\nax.legend()\n\nax.grid()\nplt.show()",
                "# Valores que se desean graficar\nx = [0, 1, 2, 3, 4, 5]\ny_linear = [0, 1, 2, 3, 4, 5]\ny_quadratic = [0, 1, 4, 9, 16, 25]\ny_cubic = [0, 1, 8, 27, 64, 125]\n\nfig, ax = plt.subplots()\n\n# Usamos distintos tipos de y, con distintas labels\nax.plot(x, y_linear, label='Lineal')\nax.plot(x, y_quadratic, label='Cuadrático')\nax.plot(x, y_cubic, label='Cúbico')\n\nax.set_title(\"Gráfico de múltiples curvas\")\nax.set_xlabel('x')\nax.set_ylabel('y')\nax.legend()\n\nplt.show()",
              ]),
            },
          }
        ),
        lectura(
          "uniendo",
          "Uniendo bibliotecas",
          [{ id: "uniendo-bibliotecas" }],
          {
            bloquesReemplazados: {
              ...conPrefijo(PLT, [
                "import numpy as np\n\nx = np.linspace(0, 5, 100) # Creamos un array de 100 valores entre 0 y 5\ny_linear = x # usamos x\ny_quadratic = x**2 # usamos x al cuadrado\ny_cubic = x**3 # usamos x al cubo\n\nfig, ax = plt.subplots()\n\n# Usamos distintos tipos de y\nax.plot(x, y_linear, label='Lineal')\nax.plot(x, y_quadratic, label='Cuadrático')\nax.plot(x, y_cubic, label='Cúbico')\n\nax.set_title(\"Gráfico de múltiples curvas\")\nax.set_xlabel('x')\nax.set_ylabel('y')\nax.legend()\n\nplt.show()",
              ]),
              ...conPrefijo(PANDAS, [
                "data = { 'nombre': ['Bola de Nieve', 'Jerry', 'Hueso'],\n        'especie': ['gato','chinchilla', 'perro'],\n        'edad': [2.5, 3, 7],\n        'visitas': [1, 3, 2],\n        'prioridad': ['si', 'si', 'no']}\n\ndf = pd.DataFrame(data)\ndf",
              ]),
              ...conPrefijo(conLineas(PANDAS, PLT, MASCOTAS), [
                "# Determino las columnas del DataFrame que queremos graficar\nx_values = df['nombre']\ny_values = df['visitas']\n\nfig, ax = plt.subplots()\n\nax.bar(x_values, y_values)\n\nax.set_xlabel('Paciente')\nax.set_ylabel('Visitas')\n\nax.set_title(\"Mascotas\")\n\nplt.show()",
              ]),
            },
          }
        ),
        chequeo("chequeo-matplotlib", "Chequeo rápido", [
          pregunta(
            "Si tenemos un gráfico con varias curvas, y cada curva tiene su label, ¿qué hay que llamar para que se vean las referencias?",
            ["ax.set_title()", "ax.legend()", "ax.grid()"],
            1,
            "label le pone nombre a cada curva, pero las referencias aparecen recién al llamar a legend()."
          ),
          pregunta(
            "¿Qué hace ax.set_xlabel('Tiempo (min)')?",
            ["Le pone título al gráfico", "Le pone nombre al eje x", "Cambia los valores del eje x"],
            1,
            "set_xlabel y set_ylabel nombran los ejes; set_title le pone título al gráfico."
          ),
          pregunta(
            "¿Cómo se dibujan tres curvas en el mismo gráfico?",
            ["Creando tres figuras con plt.subplots()", "Llamando tres veces a plt.show()", "Llamando tres veces a ax.plot() sobre el mismo ax"],
            2,
            "Cada plot() sobre el mismo ax agrega una curva, con otro color. Con tres figuras quedarían tres gráficos separados."
          ),
        ]),
        ejercicios(
          "guia-6-cierre",
          "Cierre de la materia",
          "Para terminar la unidad y la materia, resolvé los ejercicios de Matplotlib (6.3) y los 4 de Evaluación de Código de la Guía 6.",
          "guias/_guia_6.qmd",
          "matplotlib",
          { id: "bonus-track-personalización-opcional", desde: "Con esto finalizamos" }
        ),
        lectura(
          "bonus",
          "Bonus: personalización",
          [{ id: "bonus-track-personalización-opcional", hasta: "Con esto finalizamos" }],
          {
            bloquesReemplazados: {
              ...conPrefijo(PLT, [
                "nombres = ['Bola de Nieve', 'Jerry', 'Hueso', 'Señor Bigotes', 'Pelusa Dorada']\nedades = [2.5, 3, 7, 4, 1]\n\nfig, ax = plt.subplots()\nax.bar(nombres, edades)\nax.tick_params(axis='x', labelrotation=90) # rotamos 90 grados los labels del eje x\nplt.show()",
                "x = [0,2,10,11,18,25]   # Tiempo (min)\ny = [0,1,2,3,4,5]       # Distancia (m)\n\nfig, ax = plt.subplots()\n\nax.plot(x, y, color='green', marker='^', linestyle='--', markersize=8, linewidth=1.2)\nplt.show()",
                "x = [0,2,10,11,18,25]   # Tiempo (min)\ny = [0,1,2,3,4,5]       # Distancia (m)\n\nfig, ax = plt.subplots()\n\nax.plot(x, y, color='green', marker='^', linestyle='--', markersize=8, linewidth=1.2)\n\n#Grilla modificada\nax.grid(axis = 'y', color = 'gray', linestyle = 'dashed')\nplt.show()",
              ]),
            },
            opcional: true,
          }
        ),
      ],
    },
  ],
};
