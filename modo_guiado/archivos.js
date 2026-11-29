export const ESTADO_ARCHIVO = Object.freeze({
  NUEVO: "nuevo",
  MODIFICADO: "modificado",
  BORRADO: "borrado",
});

// Compara los archivos con los que arrancó un bloque y los que dejó al terminar.
// escritos: archivos que el bloque escribió. Cuentan como modificados aunque hayan quedado iguales,
// por ejemplo al volver a escribir con 'w' el mismo contenido.
export function cambiosDeArchivos(iniciales, finales, escritos = []) {
  const nombres = [...new Set([...Object.keys(iniciales), ...Object.keys(finales)])].sort();
  return nombres.flatMap((nombre) => {
    if (!(nombre in finales)) return [{ nombre, estado: ESTADO_ARCHIVO.BORRADO, contenido: null }];
    const contenido = finales[nombre];
    if (!(nombre in iniciales)) return [{ nombre, estado: ESTADO_ARCHIVO.NUEVO, contenido }];
    if (iniciales[nombre] !== contenido || escritos.includes(nombre)) return [{ nombre, estado: ESTADO_ARCHIVO.MODIFICADO, contenido }];
    return [];
  });
}
