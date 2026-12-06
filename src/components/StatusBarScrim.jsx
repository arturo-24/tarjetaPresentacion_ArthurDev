/**
 * Velo fijo sobre el área de la barra de estado en iOS.
 *
 * En reposo, iOS pinta esa franja con el color que <body> propaga al lienzo
 * raíz. Pero al desplazar, Safari deja de usarlo y muestra el contenido que
 * pasa por debajo, que allí es obsidiana puro: la franja se vuelve negra y la
 * barra de utilidades se cruza con el reloj.
 *
 * Este velo ocupa exactamente env(safe-area-inset-top) —0 px donde no existe,
 * así que no afecta a escritorio ni a Android— y mantiene el mismo tono que el
 * lienzo, de modo que la costura es invisible en reposo y la franja nunca se
 * apaga al desplazar.
 */
export function StatusBarScrim() {
  return <div className="status-scrim" aria-hidden="true" />;
}
