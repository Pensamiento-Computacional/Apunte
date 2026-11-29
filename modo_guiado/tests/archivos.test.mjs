import { test } from "node:test";
import assert from "node:assert/strict";
import { ESTADO_ARCHIVO, cambiosDeArchivos } from "../archivos.js";

test("cambiosDeArchivos no informa los archivos que no cambiaron", () => {
  assert.deepEqual(cambiosDeArchivos({ "a.txt": "hola\n" }, { "a.txt": "hola\n" }), []);
  assert.deepEqual(cambiosDeArchivos({}, {}), []);
});

test("cambiosDeArchivos informa archivos nuevos, modificados y borrados, ordenados por nombre", () => {
  const iniciales = { "b.txt": "uno\n", "c.txt": "chau\n", "d.txt": "igual\n" };
  const finales = { "a.txt": "", "b.txt": "uno\ndos\n", "d.txt": "igual\n" };
  assert.deepEqual(cambiosDeArchivos(iniciales, finales), [
    { nombre: "a.txt", estado: ESTADO_ARCHIVO.NUEVO, contenido: "" },
    { nombre: "b.txt", estado: ESTADO_ARCHIVO.MODIFICADO, contenido: "uno\ndos\n" },
    { nombre: "c.txt", estado: ESTADO_ARCHIVO.BORRADO, contenido: null },
  ]);
});

test("cambiosDeArchivos cuenta como modificado un archivo que quedó vacío", () => {
  assert.deepEqual(cambiosDeArchivos({ "notas.txt": "hola\n" }, { "notas.txt": "" }), [
    { nombre: "notas.txt", estado: ESTADO_ARCHIVO.MODIFICADO, contenido: "" },
  ]);
});

test("cambiosDeArchivos cuenta como modificado un archivo reescrito con el mismo contenido", () => {
  assert.deepEqual(cambiosDeArchivos({ "a.txt": "uno\n" }, { "a.txt": "uno\n" }, ["a.txt"]), [
    { nombre: "a.txt", estado: ESTADO_ARCHIVO.MODIFICADO, contenido: "uno\n" },
  ]);
  assert.deepEqual(cambiosDeArchivos({}, { "b.txt": "" }, ["b.txt"]), [
    { nombre: "b.txt", estado: ESTADO_ARCHIVO.NUEVO, contenido: "" },
  ]);
});
