import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { encabezados, extraerSeccion } from "../apunte.js";
import { PLAN, archivosDelPaso, codigoInicial, pasoDeSeccion, textoUnidades } from "../plan.js";
import { TIPO_PASO } from "../progreso.js";

const raizRepo = fileURLToPath(new URL("../../", import.meta.url));

test("los ids de unidades y pasos son únicos", () => {
  const idsUnidades = PLAN.unidades.map((u) => u.id);
  assert.equal(new Set(idsUnidades).size, idsUnidades.length);
  for (const unidad of PLAN.unidades) {
    const idsPasos = unidad.pasos.map((p) => p.id);
    assert.equal(new Set(idsPasos).size, idsPasos.length, unidad.id);
  }
});

const leer = (ruta) => readFileSync(`${raizRepo}${ruta}`, "utf8");

// Contenido de cada bloque de código como lo ve el navegador: sin la sangría del fence.
function bloquesDeCodigo(markdown) {
  const bloques = [];
  const patron = /^( *)```[^\n]*\n([\s\S]*?)^ *```/gm;
  for (const [, sangria, cuerpo] of markdown.matchAll(patron)) {
    const lineas = cuerpo.replace(/\n$/, "").split("\n");
    bloques.push(lineas.map((linea) => linea.replace(new RegExp(`^ {0,${sangria.length}}`), "")).join("\n"));
  }
  return bloques;
}

test("bloquesDeCodigo saca la sangría del fence", () => {
  const markdown = "texto\n\n  ```python\n  for x in y:\n      pass\n  ```\n\n```\nplano\n```";
  assert.deepEqual(bloquesDeCodigo(markdown), ["for x in y:\n    pass", "plano"]);
});

test("cada paso tiene un tipo conocido y datos válidos", () => {
  for (const unidad of PLAN.unidades) {
    for (const paso of unidad.pasos) {
      const contexto = `${unidad.id}/${paso.id}`;
      assert.ok(Object.values(TIPO_PASO).includes(paso.tipo), contexto);
      if (paso.tipo === TIPO_PASO.LECTURA) {
        assert.ok(paso.secciones.length > 0, contexto);
        const markdown = paso.secciones.map((s) => extraerSeccion(leer(unidad.fuente), s.id, s)).join("\n");
        const bloques = bloquesDeCodigo(markdown);
        for (const bloque of paso.bloquesFijos ?? []) {
          assert.ok(bloques.includes(bloque), `${contexto}: no existe el bloque ${bloque}`);
        }
        for (const bloque of Object.keys(paso.bloquesReemplazados ?? {})) {
          assert.ok(bloques.some((b) => b.trimEnd() === bloque.trimEnd()), `${contexto}: no existe el bloque a reemplazar ${bloque}`);
        }
        for (const imagen of Object.keys(paso.imagenesComoCodigo ?? {})) {
          assert.ok(markdown.includes(imagen), `${contexto}: no existe la imagen ${imagen}`);
        }
      }
      if (paso.tipo === TIPO_PASO.CHEQUEO) {
        assert.equal(paso.preguntas.length, 3, contexto);
        for (const pregunta of paso.preguntas) {
          assert.equal(pregunta.opciones.length, 3, contexto);
          assert.equal(new Set(pregunta.opciones).size, 3, contexto);
          assert.ok(pregunta.correcta >= 0 && pregunta.correcta < pregunta.opciones.length, contexto);
          assert.ok(pregunta.pregunta && pregunta.explicacion, contexto);
        }
      }
      if (paso.tipo === TIPO_PASO.EJERCICIOS) assert.ok(paso.consigna && paso.guia && paso.seccion, contexto);
    }
  }
});

// guia.html junta todas las guías: los títulos repetidos ("Evaluación de Código")
// reciben ids con sufijo, así que el enlace depende de la guía completa.
function seccionesDeLaGuia() {
  const archivos = [...leer("guia.qmd").matchAll(/\{\{< include (\S+) >\}\}/g)].map((m) => m[1]);
  const lineas = [];
  const archivoDeLinea = [];
  for (const archivo of archivos) {
    for (const linea of leer(archivo).split("\n")) {
      lineas.push(linea);
      archivoDeLinea.push(archivo);
    }
  }
  return encabezados(lineas).map((e) => ({ id: e.id, archivo: archivoDeLinea[e.linea] }));
}

test("seccionesDeLaGuia numera los títulos repetidos como el sitio", () => {
  const ids = seccionesDeLaGuia().map((s) => s.id);
  assert.ok(ids.includes("evaluación-de-código"));
  assert.ok(ids.includes("evaluación-de-código-1"));
});

test("cada sección del plan existe en los .qmd", () => {
  for (const unidad of PLAN.unidades) {
    const apunte = leer(unidad.fuente);
    for (const paso of unidad.pasos) {
      for (const seccion of paso.secciones ?? []) {
        assert.doesNotThrow(() => extraerSeccion(apunte, seccion.id, seccion), `${unidad.fuente}#${seccion.id}`);
      }
      if (paso.tipo === TIPO_PASO.EJERCICIOS) {
        const destino = seccionesDeLaGuia().find((s) => s.id === paso.seccion);
        assert.equal(destino?.archivo, paso.guia, `guia.html#${paso.seccion} no es de ${paso.guia}`);
      }
    }
  }
});

test("el texto de cierre de cada paso de ejercicios existe en el apunte", () => {
  for (const unidad of PLAN.unidades) {
    for (const paso of unidad.pasos.filter((p) => p.cierre)) {
      assert.doesNotThrow(() => extraerSeccion(leer(unidad.fuente), paso.cierre.id, paso.cierre), `${unidad.id}/${paso.id}`);
    }
  }
});

test("textoUnidades nombra el rango de unidades", () => {
  const u = (numero) => ({ numero });
  assert.equal(textoUnidades([u(1)]), "Unidad 1");
  assert.equal(textoUnidades([u(1), u(2)]), "Unidades 1 y 2");
  assert.equal(textoUnidades([u(1), u(2), u(3)]), "Unidades 1 a 3");
});

test("pasoDeSeccion encuentra el paso que muestra una sección", () => {
  const destino = pasoDeSeccion(PLAN, "variables");
  assert.equal(destino.unidad.id, "u2");
  assert.equal(destino.paso.id, "variables");
  assert.equal(pasoDeSeccion(PLAN, "no-existe"), null);
});

test("cada enlace interno del apunte lleva a un paso del plan", () => {
  for (const unidad of PLAN.unidades) {
    for (const [, id] of leer(unidad.fuente).matchAll(/\]\(#([^)]+)\)/g)) {
      assert.ok(pasoDeSeccion(PLAN, id), `${unidad.fuente}: el enlace #${id} no lleva a ningún paso`);
    }
  }
});

test("codigoInicial reemplaza sólo los bloques marcados en el paso", () => {
  const paso = { bloquesReemplazados: { "x = 1": "x = 1\nprint(x)" } };
  assert.equal(codigoInicial(paso, "x = 1"), "x = 1\nprint(x)");
  assert.equal(codigoInicial(paso, "y = 2"), "y = 2");
  assert.equal(codigoInicial({}, "y = 2"), "y = 2");
});

test("codigoInicial ignora las líneas vacías al final del bloque", () => {
  assert.equal(codigoInicial({ bloquesReemplazados: { "print(x)\n": "x = 1\nprint(x)" } }, "print(x)"), "x = 1\nprint(x)");
});

test("el bloque de materias del modo guiado termina con un print", () => {
  const paso = PLAN.unidades.find((u) => u.id === "u4").pasos.find((p) => p.id === "diccionarios");
  const [original, reemplazo] = Object.entries(paso.bloquesReemplazados)[0];
  assert.ok(original.startsWith("materias = {}"));
  assert.equal(reemplazo, `${original}\n\nprint(materias)`);
});

test("los archivos de ejemplo de cada unidad son texto con nombres simples", () => {
  for (const unidad of PLAN.unidades.filter((u) => u.archivos)) {
    for (const [nombre, contenido] of Object.entries(unidad.archivos)) {
      assert.match(nombre, /^[\w.-]+$/, `${unidad.id}: ${nombre}`);
      assert.equal(typeof contenido, "string", `${unidad.id}: ${nombre}`);
    }
  }
});

test("la Unidad 5 no trae los archivos que sus ejemplos usan para mostrar FileNotFoundError", () => {
  const archivos = PLAN.unidades.find((u) => u.id === "u5").archivos;
  assert.ok(!("notas.txt" in archivos));
  assert.ok(!("archivo_falso.txt" in archivos));
});

test("la Unidad 6 no trae el archivo que su ejemplo usa para mostrar FileNotFoundError", () => {
  assert.ok(!("archivo_que_no_existe.csv" in PLAN.unidades.find((u) => u.id === "u6").archivos));
});

test("cada bloque ejecutable de la Unidad 6 importa las bibliotecas que usa", () => {
  const unidad = PLAN.unidades.find((u) => u.id === "u6");
  const apunte = leer(unidad.fuente);
  const bibliotecas = [
    [/\bnp\./, "import numpy as np"],
    [/\bpd\./, "import pandas as pd"],
    [/\bplt\./, "import matplotlib.pyplot as plt"],
  ];
  for (const paso of unidad.pasos.filter((p) => p.tipo === TIPO_PASO.LECTURA)) {
    const bloques = bloquesDeCodigo(paso.secciones.map((s) => extraerSeccion(apunte, s.id, s)).join("\n"));
    for (const bloque of bloques.filter((b) => !paso.bloquesFijos?.includes(b))) {
      const codigo = codigoInicial(paso, bloque);
      for (const [uso, importacion] of bibliotecas) {
        if (uso.test(codigo)) assert.ok(codigo.includes(importacion), `${paso.id}: falta ${importacion} en\n${codigo}`);
      }
    }
  }
});

test("archivosDelPaso arma los archivos del paso con el contenido de la unidad", () => {
  const unidad = { archivos: { "a.txt": "uno\n", "b.txt": "dos\n" } };
  assert.deepEqual(archivosDelPaso(unidad, { archivos: ["b.txt"] }), { "b.txt": "dos\n" });
  assert.deepEqual(archivosDelPaso(unidad, {}), {});
  assert.equal(archivosDelPaso({}, { archivos: ["b.txt"] }), null);
});

test("cada paso arranca con los archivos de ejemplo que usan sus bloques, y sólo con esos", () => {
  for (const unidad of PLAN.unidades.filter((u) => u.archivos)) {
    const apunte = leer(unidad.fuente);
    for (const paso of unidad.pasos.filter((p) => p.tipo === TIPO_PASO.LECTURA)) {
      const contexto = `${unidad.id}/${paso.id}`;
      const codigos = bloquesDeCodigo(paso.secciones.map((s) => extraerSeccion(apunte, s.id, s)).join("\n")).map(
        (bloque) => codigoInicial(paso, bloque)
      );
      const usados = Object.keys(unidad.archivos).filter((nombre) =>
        codigos.some((c) => c.includes(`"${nombre}"`) || c.includes(`'${nombre}'`))
      );
      assert.deepEqual([...(paso.archivos ?? [])].sort(), usados.sort(), contexto);
    }
  }
});

test("la respuesta correcta de los chequeos no está siempre en la misma posición", () => {
  const posiciones = PLAN.unidades.flatMap((u) => u.pasos.flatMap((p) => (p.preguntas ?? []).map((q) => q.correcta)));
  assert.deepEqual([...new Set(posiciones)].sort(), [0, 1, 2]);
});
